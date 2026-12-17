import type Sliderm from '../../sliderm';
import { repeat, stop } from '../../utilities/await';
import { prefersReducedMotion, getFocused } from '../../utilities/dom';

/**
 * Autoplay the carousel.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function autoplay(sliderm: Sliderm, slider: HTMLElement) {
  if (!sliderm.getOption('autoplay')) {
    return;
  }

  const duration = sliderm.getOption('autoplay.duration');
  const direction = sliderm.getOption('autoplay.direction');
  const arrow = direction === 'left' ? '<' : '>';

  const timerId = repeat(() => {
    // Don't move a slide away while it has the keyboard focus.
    const focused = getFocused(slider);
    if (!prefersReducedMotion() && (focused === slider || !slider.contains(focused))) {
      sliderm.slideTo(arrow);
    }
  }, duration);

  sliderm.onCleanup('autoplay', () => stop(timerId));
}
