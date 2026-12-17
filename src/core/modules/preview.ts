import type Sliderm from '../../sliderm';

/**
 * Preview the edge of the previois and next item.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function preview(sliderm: Sliderm, slider: HTMLElement) {
  if (!sliderm.getOption('preview')) {
    sliderm.patch.restoreStyle(slider, 'padding');
    return;
  }
  sliderm.patch.setStyle(slider, 'padding', `0 ${sliderm.getOption('preview.edge')}px`);
}
