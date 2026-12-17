import type Sliderm from '../../sliderm';
import { cssEmptyItem } from '../selector';

/**
 * Handle the items when the option loop is enabled.
 * Fill up the last group with empty items.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function loop(sliderm: Sliderm, slider: HTMLElement) {
  if (!sliderm.getPage().isLoop() || !sliderm.getOption('grouping')) {
    return;
  }

  const items = sliderm.getItems();
  const count = sliderm.getGroupCount() * sliderm.getOption('columns') - items.length;

  for (let i = 1; i <= count; i += 1) {
    const node = items[items.length - 1].cloneNode(false) as HTMLElement;
    node.removeAttribute('id');
    node.classList.add(cssEmptyItem);
    slider.appendChild(node);
  }

  sliderm.updateCurrentItems();
}
