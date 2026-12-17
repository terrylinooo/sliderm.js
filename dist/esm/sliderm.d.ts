import type { Direction, Extension, KnownOptions, Listener, ResolvedOptions, SlidermOptions } from './types';
import EventDispatcher from './core/events/event-dispatcher';
import EventAdapter from './core/events/event-adapter';
import Patch from './core/patch';
import Page from './core/modules/page';
/**
 * Main class.
 */
export default class Sliderm {
    #private;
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
    constructor(el: string | Element | null | undefined, options?: SlidermOptions);
    /**
     * Create an Event Adapter on a DOM element.
     * We also collect the references here for destroying them later.
     *
     * @param node DOM element
     */
    adaptEvent(node: EventTarget): EventAdapter;
    /**
     * Get the Page instance.
     */
    getPage(): Page;
    /**
     * The root DOM of the slider.
     */
    getRoot(): HTMLElement;
    /**
     * Get total of slides.
     */
    getItemCount(): number;
    /**
     * Get group count.
     */
    getGroupCount(): number;
    /**
     * Get the slide items.
     */
    getItems(): HTMLElement[];
    /**
     * Get the current position in the visible area of slider.
     */
    getPosition(): number;
    /**
     * Update the current position number.
     *
     * @param position The postition number.
     */
    updatePosition(position: number): void;
    /**
     * Update current items.
     * This method can not be called after initializing.
     */
    updateCurrentItems(): boolean;
    /**
     * Get an option.
     *
     * @param field The name of a field in options.
     * @param defailts The default value as the field doesn't exists.
     */
    getOption<K extends keyof KnownOptions>(field: K): KnownOptions[K];
    getOption(field: string, defaults?: unknown): any;
    /**
     * Update an option.
     *
     * @param field The name of a field in options.
     * @param value The value to update the field.
     */
    updateOption(field: string, value: unknown): void;
    /**
     * Slide to specific pagination.
     *
     * @param pagination
     * Number for the pagination number. It starts from 1. Nothing happens if there is no such page.
     * String for the direction. Expected value: > | <
     */
    slideTo(pagination: Direction): void;
    /**
     * Call the module.
     *
     * @param module The module name.
     * @param args The arguments.
     */
    go(module: string, ...args: unknown[]): void;
    /**
     * Register an event listener.
     *
     * @param name The event name.
     * @param handler The callback function.
     */
    on(name: string, handler: Listener): void;
    /**
     * Remove an event listener.
     *
     * @param name The event name.
     * @param handler The callback function.
     */
    off(name: string, handler?: Listener): void;
    /**
     * Execute the registered function.
     *
     * @param name The event name of each event listener.
     * @param args The agruments.
     */
    emit(name: string, ...args: unknown[]): void;
    /**
     * Register what a module or a component has to clean up. In contrast to a listener of the event
     * "destroy", it can't be removed by off().
     *
     * @param name The name of the module. It replaces the previous one of the same name.
     * @param callback The callback function.
     */
    onCleanup(name: string, callback: (sliderm: Sliderm) => void): void;
    /**
     * Remove everything we have added, and put the original DOM back.
     * The methods do nothing afterwards.
     */
    destroy(): void;
    /**
     * @deprecated Use destroy() instead.
     */
    destory(): void;
}
export type { Extension, SlidermOptions } from './types';
