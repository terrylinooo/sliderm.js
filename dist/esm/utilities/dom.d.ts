/**
 * A shorthand helper for document methods.
 */
/**
 * Check if an element exists or not.
 *
 * @param selector The CSS selector for an element.
 */
export declare function hasDom(selector: string): boolean;
/**
 * Get an DOM element.
 *
 * @param selector The CSS selector for an element, or the element itself.
 */
export declare function getDom(selector: string | Element | null | undefined): HTMLElement | null;
/**
 * Get an DOM element.
 *
 * @param tag The HTML tag name.
 * @param name The name of a CSS selector.
 */
export declare function setDom<K extends keyof HTMLElementTagNameMap>(tag: K, ...name: string[]): HTMLElementTagNameMap[K];
/**
 * Get an DOM element.
 *
 * @param parentDom The DOM element.
 * @param selector The CSS selector for an element.
 */
export declare function findDom(parentDom: Element, selector: string): HTMLElement | null;
/**
 * Check if the user has asked the system for less motion.
 */
export declare function prefersReducedMotion(): boolean;
/**
 * Get the element that has the focus. It also works in a shadow DOM.
 *
 * @param node An element in the same document or shadow DOM.
 */
export declare function getFocused(node: Node): Element | null;
