/**
 * Implement the adapter pattern to the native DOM event methods.
 * So we are able to make references on the events we created,
 * and remove them completely when we don't need them.
 */
type Handler = (event: any) => void;
export default class EventAdapter {
    private target;
    events: Record<string, Handler[]>;
    private destroyed;
    /**
     * Constructor.
     *
     * @param target
     */
    constructor(target: EventTarget);
    /**
     * Add an event to a HTML element.
     *
     * @param event
     * @param handler
     * @param options The options of addEventListener.
     */
    on(event: string, handler: Handler, options?: AddEventListenerOptions): void;
    /**
     * Remove an event from a HTML element.
     *
     * @param event
     * @param handler Every handler of the event is removed if it is omitted.
     */
    off(event: string, handler?: Handler): void;
    /**
     * Dispatch an event on a HTML element.
     *
     * @param event
     */
    emit(event: string): void;
    /**
     * As you see, destroy everything.
     */
    destroy(): void;
    /**
     * @deprecated Use destroy() instead.
     */
    destory(): void;
    /**
     * Mock to dispatch an event for current target.
     *
     * @param event
     * @param dispatchEvent
     */
    mock(event: string, dispatchEvent: unknown): void;
}
export {};
