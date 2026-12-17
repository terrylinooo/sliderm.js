import type Sliderm from '../../sliderm';

/**
 * The spacing between each slide item.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function spacing(sliderm: Sliderm, slider: HTMLElement, item: HTMLElement) {
  sliderm.patch.setStyle(item, 'padding', `0px ${sliderm.getOption('spacing') / 2}px`);
}
