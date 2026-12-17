import type Sliderm from '../../sliderm';
/**
 * Clone the slide items to the left and right sides. It's called for each item in order.
 *
 * @param sliderm The Sliderm instance.
 * @param slider The DOM element of the slider container.
 * @param args The arguments
 */
export default function clone(sliderm: Sliderm, slider: HTMLElement, item: HTMLElement, index: number): void;
