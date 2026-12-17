import type {
  Direction,
  Extension,
  KnownOptions,
  Listener,
  ResolvedOptions,
  SlidermOptions,
} from './types';
import { components, modules } from './core/extenstion';
import { cssSliderContainer, cssCloneItem, cssEmptyItem, noItem } from './core/selector';
import { getDom, findDom, getFocused } from './utilities/dom';
import EventDispatcher from './core/events/event-dispatcher';
import EventAdapter from './core/events/event-adapter';
import { error } from './utilities/console';
import createOptions, { toColumns } from './core/options';
import Patch from './core/patch';
import Page from './core/modules/page';

/**
 * The options the arrangement of the slides depends on.
 */
const layoutOptions = [
  'columns',
  'grouping',
  'loop',
  'preview',
  'preview.edge',
  'breakpoint',
  'breakpoint.columns',
  'spacing',
  'align',
];

/**
 * Main class.
 */
export default class Sliderm {
  /**
   * The index of the first visible item. A new arrangement of the slides doesn't change it,
   * even if the item can't be the first one for now.
   */
  #anchor = 0;

  /**
   * The number of columns in the current arrangement.
   */
  #columns: number | null = null;

  #isDestroying = false;

  options: ResolvedOptions;

  /**
   * The number of columns the user has set. The option is changed by the breakpoints.
   */
  columns: number;

  event: EventDispatcher;

  patch: Patch;

  page: Page;

  root: HTMLElement;

  slider: HTMLElement;

  initialized: boolean;

  destroyed: boolean;

  domEvents: EventAdapter[];

  cleanups: Record<string, (sliderm: Sliderm) => void>;

  itemCount: number;

  groupCount: number;

  position: number;

  modules: Record<string, Extension>;

  components: Record<string, Extension>;

  items: HTMLElement[];

  /**
   * Constructor.
   *
   * @param el The CSS selector of the slider, or the element itself.
   * @param options The options.
   */
  constructor(el: string | Element | null | undefined, options?: SlidermOptions) {
    this.options = createOptions(options);
    this.columns = this.options.columns;
    this.event = new EventDispatcher();
    this.patch = new Patch();
    this.page = new Page(this);
    const root = getDom(el);
    const slider = root && findDom(root, `.${cssSliderContainer}`);
    // They are only missing if the slider is destroyed right away, see below.
    this.root = root as HTMLElement;
    this.slider = slider as HTMLElement;
    this.initialized = false;
    this.destroyed = false;
    this.domEvents = [];
    this.cleanups = {};
    this.itemCount = 0;
    this.groupCount = 0;
    this.position = 1;
    // Each instance has its own ones, since extensions are added to them.
    this.modules = { ...modules };
    this.components = { ...components };
    this.items = [];

    if (!slider) {
      error(
        root
          ? `The DOM element ".${cssSliderContainer}" is missing.`
          : `The DOM "${el}" is invalid.`,
      );
      // There is nothing to work on, so the methods do nothing.
      this.destroyed = true;
      return;
    }
    this.#initialize();
  }

  /**
   * Initialize Sliderm HTML structure.
   */
  #initialize() {
    // Event: initialize
    this.emit('initialize');

    this.#updateItems();
    this.#beforeMountExtensions();
    this.#mountExtensions();
    this.go('init');
    this.go('accessibility');
    this.go('touch');
    this.go('autoplay');
    this.#layout();
    this.go('reveal');

    // The positions are relative to the width, so only the number of columns can change.
    this.adaptEvent(window).on('resize', () => {
      this.go('breakpoint');
      if (this.getOption('columns') !== this.#columns) {
        this.#layout();
      }
    });

    this.#waitForDocument();

    // Event: initialized
    this.emit('initialized');
  }

  /**
   * An element that isn't in the document yet has no styles, so arrange the slides again when
   * it's displayed for the first time.
   */
  #waitForDocument() {
    if (this.destroyed || this.root.isConnected || typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(() => {
      // Browsers also call it once before that.
      if (this.root.isConnected) {
        observer.disconnect();
        this.#layout();
      }
    });
    observer.observe(this.root);
    this.onCleanup('document', () => observer.disconnect());
  }

  /**
   * Arrange the slides. It's called again when the number of columns has changed.
   */
  #layout() {
    const columns = this.#columns ?? this.columns;

    // Let the modules update the current items.
    this.initialized = false;
    try {
      this.#removeAddedItems();
      this.go('breakpoint');
      this.#updateItems();
      this.go('loop');
      this.go('align');
      this.go('preview');
      this.items.forEach((item, index) => {
        this.go('columns', item);
        this.go('spacing', item);
        this.go('grouping', item, index);
        this.go('clone', item, index);
      });

      this.position = this.page.pageOf(this.#anchor);
      // Rather keep the item someone is using, for example after rotating a phone.
      const focused = getFocused(this.slider);
      const used = this.items.findIndex((item) => item.contains(focused));
      const position =
        used === -1 || this.page.isVisible(used) ? this.position : this.page.pageOf(used);
      this.go('slide', position, this.#columns === null ? 'stop' : 'layout');
    } finally {
      this.#columns = this.getOption('columns');
      this.initialized = true;
    }

    if (this.#columns !== columns) {
      // Event: breakpoint.changed
      this.emit('breakpoint.changed');
    }
  }

  /**
   * Mount core-modules and view-components.
   */
  #mountExtensions() {
    Object.keys(this.components).forEach((name) => {
      if (this.getOption(name) && !this.destroyed) {
        this.components[name](this, this.slider);
      }
    });
  }

  /**
   * Update slide items and group count.
   */
  #updateItems() {
    this.items = (Array.from(this.slider.children) as HTMLElement[]).filter(
      (item) => !item.classList.contains(cssCloneItem) && !item.matches(noItem),
    );
    this.itemCount = this.items.length;
    this.groupCount = Math.ceil(this.itemCount / this.getOption('columns'));
  }

  /**
   * Remove the cloned and the empty items.
   */
  #removeAddedItems() {
    Array.from(this.slider.children)
      .filter(
        ({ classList }) => classList.contains(cssCloneItem) || classList.contains(cssEmptyItem),
      )
      .forEach((item) => item.remove());
  }

  /**
   * Install customized extensions.
   */
  #beforeMountExtensions() {
    this.options.extensions.forEach((extension) => {
      const { name } = extension;
      if (name !== '') {
        const target = this.options[name] === undefined ? this.modules : this.components;
        target[name] = extension;
      }
    });
  }

  /**
   * Create an Event Adapter on a DOM element.
   * We also collect the references here for destroying them later.
   *
   * @param node DOM element
   */
  adaptEvent(node: EventTarget) {
    const event = new EventAdapter(node);
    if (this.destroyed) {
      event.destroy();
    }
    this.domEvents.push(event);
    return event;
  }

  /**
   * Get the Page instance.
   */
  getPage() {
    return this.page;
  }

  /**
   * The root DOM of the slider.
   */
  getRoot() {
    return this.root;
  }

  /**
   * Get total of slides.
   */
  getItemCount() {
    return this.itemCount;
  }

  /**
   * Get group count.
   */
  getGroupCount() {
    return this.groupCount;
  }

  /**
   * Get the slide items.
   */
  getItems() {
    return this.items;
  }

  /**
   * Get the current position in the visible area of slider.
   */
  getPosition() {
    return this.position;
  }

  /**
   * Update the current position number.
   *
   * @param position The postition number.
   */
  updatePosition(position: number) {
    this.position = position;
    if (this.initialized) {
      this.#anchor = this.page.first();
    }

    // Event: position.changed
    this.emit('position.changed');
  }

  /**
   * Update current items.
   * This method can not be called after initializing.
   */
  updateCurrentItems() {
    if (this.initialized || this.destroyed) {
      return false;
    }
    this.#updateItems();
    return true;
  }

  /**
   * Get an option.
   *
   * @param field The name of a field in options.
   * @param defailts The default value as the field doesn't exists.
   */
  getOption<K extends keyof KnownOptions>(field: K): KnownOptions[K];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getOption(field: string, defaults?: unknown): any;

  getOption(field: string, defaults: unknown = null) {
    const option = this.options[field] !== undefined ? this.options[field] : defaults;
    if (field.includes('.')) {
      try {
        const [a, b] = field.split('.');
        return (this.options[`_${a}`] as Record<string, unknown>)[b];
      } catch (err) {
        return defaults;
      }
    }
    return option;
  }

  /**
   * Update an option.
   *
   * @param field The name of a field in options.
   * @param value The value to update the field.
   */
  updateOption(field: string, value: unknown) {
    if (field.includes('.')) {
      try {
        const [a, b] = field.split('.');
        (this.options[`_${a}`] as Record<string, unknown>)[b] = value;
        // eslint-disable-next-line no-empty
      } catch (err) {}
    } else {
      this.options[field] = value;
    }
    if (field === 'columns') {
      this.columns = toColumns(value, this.columns);
      this.options.columns = this.columns;
    }
    if (this.initialized && !this.destroyed && layoutOptions.includes(field)) {
      this.#layout();
    }
  }

  /**
   * Slide to specific pagination.
   *
   * @param pagination
   * Number for the pagination number. It starts from 1. Nothing happens if there is no such page.
   * String for the direction. Expected value: > | <
   */
  slideTo(pagination: Direction) {
    this.go('slide', pagination);
  }

  /**
   * Call the module.
   *
   * @param module The module name.
   * @param args The arguments.
   */
  go(module: string, ...args: unknown[]) {
    if (this.destroyed) {
      return;
    }
    if (this.modules[module] === undefined) {
      error(`Invalid module name: ${module}`);
      return;
    }
    this.modules[module](this, this.slider, ...args);
  }

  /**
   * Register an event listener.
   *
   * @param name The event name.
   * @param handler The callback function.
   */
  on(name: string, handler: Listener) {
    if (!this.destroyed) {
      this.event.on(name, handler);
    }
  }

  /**
   * Remove an event listener.
   *
   * @param name The event name.
   * @param handler The callback function.
   */
  off(name: string, handler?: Listener) {
    this.event.off(name, handler);
  }

  /**
   * Execute the registered function.
   *
   * @param name The event name of each event listener.
   * @param args The agruments.
   */
  emit(name: string, ...args: unknown[]) {
    const thisArgs = [this, ...args];
    this.event.emit(name, ...thisArgs);
  }

  /**
   * Register what a module or a component has to clean up. In contrast to a listener of the event
   * "destroy", it can't be removed by off().
   *
   * @param name The name of the module. It replaces the previous one of the same name.
   * @param callback The callback function.
   */
  onCleanup(name: string, callback: (sliderm: Sliderm) => void) {
    if (this.destroyed) {
      callback(this);
      return;
    }
    this.cleanups[name] = callback;
  }

  /**
   * Remove everything we have added, and put the original DOM back.
   * The methods do nothing afterwards.
   */
  destroy() {
    if (this.destroyed || this.#isDestroying) {
      return;
    }
    this.#isDestroying = true;

    // Event: destroy
    // Event: destory, the name before version 2, for existing extensions.
    const { events } = this.event;
    const handlers = [...(events.destroy || []), ...(events.destory || [])];
    const errors: unknown[] = [];
    // Nothing is skipped because of an error in someone else's function.
    const run = (callback: Listener) => {
      try {
        callback(this);
      } catch (err) {
        errors.push(err);
      }
    };

    handlers.forEach(run);
    this.destroyed = true;
    Object.values(this.cleanups).forEach(run);
    this.domEvents.forEach((event) => event.destroy());
    this.event.destroy();
    this.#removeAddedItems();
    this.#updateItems();
    this.patch.restore();

    if (errors.length > 0) {
      errors.slice(1).forEach((err) => error(err));
      throw errors[0];
    }
  }

  /**
   * @deprecated Use destroy() instead.
   */
  destory() {
    this.destroy();
  }
}

export type { Extension, SlidermOptions } from './types';
