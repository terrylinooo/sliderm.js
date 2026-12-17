/**
 * A shorthand helper for document methods.
 */

/**
 * Check if an element exists or not.
 *
 * @param selector The CSS selector for an element.
 */
export function hasDom(selector: string) {
  const foundEl = document.querySelector(selector);
  return foundEl !== null;
}

/**
 * Get an DOM element.
 *
 * @param selector The CSS selector for an element, or the element itself.
 */
export function getDom(selector: string | Element | null | undefined): HTMLElement | null {
  if (typeof selector !== 'string') {
    return selector && selector.nodeType === 1 ? (selector as HTMLElement) : null;
  }
  if (hasDom(selector)) {
    return document.querySelector(selector);
  }
  return null;
}

/**
 * Get an DOM element.
 *
 * @param tag The HTML tag name.
 * @param name The name of a CSS selector.
 */
export function setDom<K extends keyof HTMLElementTagNameMap>(tag: K, ...name: string[]) {
  const node = document.createElement(tag);
  node.classList.add(...name);
  return node;
}

/**
 * Get an DOM element.
 *
 * @param parentDom The DOM element.
 * @param selector The CSS selector for an element.
 */
export function findDom(parentDom: Element, selector: string): HTMLElement | null {
  try {
    return parentDom.querySelector(selector);
  } catch (err) {
    return null;
  }
}

/**
 * Check if the user has asked the system for less motion.
 */
export function prefersReducedMotion() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Get the element that has the focus. It also works in a shadow DOM.
 *
 * @param node An element in the same document or shadow DOM.
 */
export function getFocused(node: Node): Element | null {
  return (node.getRootNode() as Document | ShadowRoot).activeElement || null;
}
