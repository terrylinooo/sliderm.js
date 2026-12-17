import type Sliderm from '../../sliderm';
/**
 * Bring a slide item into view if something in it gets the focus, or if it's the target of a link.
 * Browsers scroll the elements around the items to do that, although they can't be scrolled by the
 * user. That would move all of the slides away from their position.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function reveal(sliderm: Sliderm, slider: HTMLElement): void;
