import type { Listener } from '../../types';
/**
 * Implement the observer pattern to give abilities for modules
 * for connecting each other.
 */
export default class EventDispatcher {
    events: Record<string, Listener[]>;
    constructor();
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
     * @param handler Named function used to indicate the memory reference to remove it.
     */
    off(name: string, handler?: Listener): void;
    /**
     * Execute the registered closure.
     *
     * @param name The event name.
     * @param args The agruments.
     */
    emit(name: string, ...args: unknown[]): void;
    /**
     * As you see, destroy everything.
     */
    destroy(): void;
    /**
     * @deprecated Use destroy() instead.
     */
    destory(): void;
}
