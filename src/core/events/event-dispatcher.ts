import type { Listener } from '../../types';

/**
 * Implement the observer pattern to give abilities for modules
 * for connecting each other.
 */
export default class EventDispatcher {
  events: Record<string, Listener[]>;

  constructor() {
    this.events = {};
  }

  /**
   * Register an event listener.
   *
   * @param name The event name.
   * @param handler The callback function.
   */
  on(name: string, handler: Listener) {
    if (!Object.prototype.hasOwnProperty.call(this.events, name)) {
      this.events[name] = [];
    }
    this.events[name].push(handler);
  }

  /**
   * Remove an event listener.
   *
   * @param name The event name.
   * @param handler Named function used to indicate the memory reference to remove it.
   */
  off(name: string, handler?: Listener) {
    if (handler !== undefined && this.events[name] !== undefined) {
      this.events[name] = this.events[name].filter((item) => item !== handler);
      return;
    }
    delete this.events[name];
  }

  /**
   * Execute the registered closure.
   *
   * @param name The event name.
   * @param args The agruments.
   */
  emit(name: string, ...args: unknown[]) {
    const { events } = this;
    (events[name] || []).forEach((closure) => {
      // One of them could have destroyed everything.
      if (this.events === events) {
        closure(...args);
      }
    });
  }

  /**
   * As you see, destroy everything.
   */
  destroy() {
    this.events = {};
  }

  /**
   * @deprecated Use destroy() instead.
   */
  destory() {
    this.destroy();
  }
}
