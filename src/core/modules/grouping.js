/**
 * Set the grouping number for each slide item.
 *
 * @param {Object} sliderm The Sliderm instance.
 * @param {Element} slider The DOM element of the slider container.
 * @param {...any} args The arguments
 */
export default function grouping(sliderm, slider, ...args) {
  const [item, index] = args;
  const order = Math.ceil((index + 1) / sliderm.getPage().unit());
  sliderm.patch.setAttribute(item, 'data-order', order);
}
