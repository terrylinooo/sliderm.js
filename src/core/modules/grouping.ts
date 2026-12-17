import type Sliderm from '../../sliderm';

/**
 * Set the grouping number for each slide item.
 *
 * @param sliderm The Sliderm instance.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function grouping(
  sliderm: Sliderm,
  slider: HTMLElement,
  item: HTMLElement,
  index: number,
) {
  const order = Math.ceil((index + 1) / sliderm.getPage().unit());
  sliderm.patch.setAttribute(item, 'data-order', String(order));
}
