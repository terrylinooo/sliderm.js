export default class EventAdapter {
    /**
     * Constructor.
     *
     * @param target
     */
    constructor(target) {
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
    on(event, handler, options) {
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
    off(event, handler) {
        const handlers = this.events[event] || [];
        const isRemoved = (item) => handler === undefined || item === handler;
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
    emit(event) {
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
    mock(event, dispatchEvent) {
        (this.events[event] || []).forEach((handler) => handler(dispatchEvent));
    }
}
