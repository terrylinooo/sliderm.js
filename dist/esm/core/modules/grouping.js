/**
 * Set the grouping number for each slide item.
 *
 * @param sliderm The Sliderm instance.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function grouping(sliderm, slider, item, index) {
    const order = Math.ceil((index + 1) / sliderm.getPage().unit());
    sliderm.patch.setAttribute(item, 'data-order', String(order));
}
