import type Sliderm from '../../sliderm';

/**
 * For displaying columns in the visible area of the slider.
 * Set the width of each slide item.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function columns(sliderm: Sliderm, slider: HTMLElement, item: HTMLElement) {
  const { patch } = sliderm;

  // The position of the slider is calculated from this width, so neither the content
  // nor another style sheet may change it.
  patch.setStyle(item, 'min-width', '0');
  patch.setStyle(item, 'max-width', 'none');
  patch.setStyle(item, 'box-sizing', 'border-box');
  patch.setStyle(item, 'margin-left', '0');
  patch.setStyle(item, 'margin-right', '0');
  patch.setStyle(item, 'flex', `0 0 ${sliderm.getPage().cellWidth()}%`);
}
