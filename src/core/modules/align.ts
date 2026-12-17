import type Sliderm from '../../sliderm';
import { cssWrapper } from '../selector';

/**
 * Align the slide items vartically.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function align(sliderm: Sliderm, slider: HTMLElement) {
  const option = sliderm.getOption('align');

  if (window.getComputedStyle(slider).direction === 'rtl') {
    sliderm.getRoot().classList.add(`${cssWrapper}--rtl`);
  }

  // Horizontally, the items have to be next to each other from the start. If there are too few
  // of them to slide, it's up to the style sheet.
  if (sliderm.getPage().isStatic()) {
    sliderm.patch.restoreStyle(slider, 'justify-content');
    sliderm.patch.restoreStyle(slider, 'column-gap');
  } else {
    sliderm.patch.setStyle(slider, 'justify-content', 'flex-start');
    sliderm.patch.setStyle(slider, 'column-gap', '0');
  }

  if (option === 'center') {
    sliderm.patch.setStyle(slider, 'align-items', 'center');
  } else if (option === 'bottom') {
    sliderm.patch.setStyle(slider, 'align-items', 'flex-end');
  } else {
    sliderm.patch.restoreStyle(slider, 'align-items');
  }
}
