import type Sliderm from '../../sliderm';
import { cssCloneItem } from '../selector';
import { focusable } from './accessibility';

/**
 * Clone a slide item.
 *
 * @param item The slide item.
 */
const createClone = (item: HTMLElement) => {
  const node = item.cloneNode(true) as HTMLElement;
  const descendants = [node, ...node.querySelectorAll('*')];
  node.classList.add(cssCloneItem);

  // It's only a picture of the item for the eyes and the mouse. It must not take over
  // the ids, be submitted with a form, or uncheck the original radio buttons.
  node.setAttribute('aria-hidden', 'true');
  descendants.forEach((element) => {
    element.removeAttribute('id');
    element.removeAttribute('name');
    if (element.matches(focusable)) {
      element.setAttribute('tabindex', '-1');
    }
  });
  return node;
};

/**
 * Clone the slide items to the left and right sides. It's called for each item in order.
 *
 * @param sliderm The Sliderm instance.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function clone(
  sliderm: Sliderm,
  slider: HTMLElement,
  item: HTMLElement,
  index: number,
) {
  const items = sliderm.getItems();
  const count = sliderm.getPage().cloneCount();

  if (index < count) {
    slider.appendChild(createClone(item));
  }
  if (index >= items.length - count) {
    // Insert before the first slide item.
    slider.insertBefore(createClone(item), items[0]);
  }
  // As many items as columns, but with the edge of another one: start over on both sides.
  if (index === items.length - 1 && count > items.length) {
    slider.appendChild(createClone(items[0]));
    slider.insertBefore(createClone(item), slider.firstChild);
  }
}
