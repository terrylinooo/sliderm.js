/**
 * Implement the adapter pattern to the native DOM event methods.
 * So we are able to make references on the events we created,
 * and remove them completely when we don't need them.
 */
// The type of the event depends on its name, which can be any.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Handler = (event: any) => void;

export default class EventAdapter {
  private target: EventTarget;

  events: Record<string, Handler[]>;

  private destroyed: boolean;

  /**
   * Constructor.
   *
   * @param target
   */
  constructor(target: EventTarget) {
    this.target = target;
    this.events = {};
    this.destroyed = false;
  }

  /**
   * Add an event to a HTML element.
   *
   * @param event
   * @param handler
   * @param options The options of addEventListener.
   */
  on(event: string, handler: Handler, options?: AddEventListenerOptions) {
    if (this.destroyed) {
      return;
    }
    this.events[event] = [...(this.events[event] || []), handler];
    this.target.addEventListener(event, handler, options);
  }

  /**
   * Remove an event from a HTML element.
   *
   * @param event
   * @param handler Every handler of the event is removed if it is omitted.
   */
  off(event: string, handler?: Handler) {
    const handlers = this.events[event] || [];
    const isRemoved = (item: Handler) => handler === undefined || item === handler;
    handlers.filter(isRemoved).forEach((item) => this.target.removeEventListener(event, item));
    this.events[event] = handlers.filter((item) => !isRemoved(item));
    if (this.events[event].length === 0) {
      delete this.events[event];
    }
  }

  /**
   * Dispatch an event on a HTML element.
   *
   * @param event
   */
  emit(event: string) {
    if (this.events[event] !== undefined) {
      this.target.dispatchEvent(new Event(event));
    }
  }

  /**
   * As you see, destroy everything.
   */
  destroy() {
    Object.keys(this.events).forEach((event) => this.off(event));
    this.destroyed = true;
  }

  /**
   * @deprecated Use destroy() instead.
   */
  destory() {
    this.destroy();
  }

  /**
   * Mock to dispatch an event for current target.
   *
   * @param event
   * @param dispatchEvent
   */
  mock(event: string, dispatchEvent: unknown) {
    (this.events[event] || []).forEach((handler) => handler(dispatchEvent));
  }
}
