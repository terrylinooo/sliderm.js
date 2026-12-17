/**
 * A shorthand helper for document methods.
 */

/**
 * Check if an element exists or not.
 *
 * @param {String} selector The CSS selector for an element.
 * @return {Boolean}
 */
export function hasDom(selector) {
  const foundEl = document.querySelector(selector);
  return foundEl !== null;
}

/**
 * Get an DOM element.
 *
 * @param {String|Element} selector The CSS selector for an element, or the element itself.
 * @return {Null|Element}
 */
export function getDom(selector) {
  if (typeof selector !== 'string') {
    return selector && selector.nodeType === 1 ? selector : null;
  }
  if (hasDom(selector)) {
    return document.querySelector(selector);
  }
  return null;
}

/**
 * Get an DOM element.
 *
 * @param {String} tag The HTML tag name.
 * @param {...any} name The name of a CSS selector.
 * @return {Element}
 */
export function setDom(tag, ...name) {
  const node = document.createElement(tag);
  node.classList.add(...name);
  return node;
}

/**
 * Get an DOM element.
 *
 * @param {Element} parentDom The DOM element.
 * @param {String} selector The CSS selector for an element.
 * @return {Element|Null}
 */
export function findDom(parentDom, selector) {
  try {
    return parentDom.querySelector(selector);
  } catch (err) {
    return null;
  }
}

/**
 * Check if the user has asked the system for less motion.
 *
 * @return {Boolean}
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
 * @param {Element} node An element in the same document or shadow DOM.
 * @return {Element|Null}
 */
export function getFocused(node) {
  return node.getRootNode().activeElement || null;
}
