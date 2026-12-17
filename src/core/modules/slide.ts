import type Sliderm from '../../sliderm';
import type { Direction } from '../../types';
import { queue, stop, type Timer } from '../../utilities/await';
import { prefersReducedMotion } from '../../utilities/dom';

interface Movement {
  page: number;
  timer: Timer;
}

/**
 * The running movements. `page` is the page number the slider is moving to. It's out of range
 * when that is a cloned page.
 */
const movements = new WeakMap<Sliderm, Movement>();

/**
 * Read the current horizontal position, even in the middle of a transition. It also makes
 * the browser apply the styles set before.
 *
 * @param slider The DOM element of the slider container.
 * @return In pixels, or NaN if it has no layout.
 */
const readAxis = (slider: HTMLElement) => {
  const matrix = window.getComputedStyle(slider).transform.split(',');
  return Number.parseFloat(matrix[4]);
};

/**
 * Display a cell without a transition.
 */
const jump = (sliderm: Sliderm, slider: HTMLElement, cell: number) => {
  sliderm.go('transition', 'stop');
  sliderm.go('transform', sliderm.getPage().axis(cell));
  return readAxis(slider);
};

/**
 * Stop the running movement. If the slider is on its way to a cloned page, continue from the same
 * place among the original items, so that it never runs out of items.
 *
 * @return Whether there was a running movement.
 */
const interrupt = (sliderm: Sliderm, slider: HTMLElement) => {
  const { page: target, timer } = movements.get(sliderm) || ({} as Partial<Movement>);
  const page = sliderm.getPage();
  const position = sliderm.getPosition();

  stop(timer);
  movements.delete(sliderm);

  if (target === undefined || target === position) {
    return target !== undefined;
  }
  // Compare where it is now with a known cell. It can't be the target, because setting the same
  // value again doesn't stop the transition.
  const known = page.cell(position);
  const progress = readAxis(slider) / jump(sliderm, slider, known);
  const cell = Number.isFinite(progress) ? progress * known : page.cell(target);
  const shifted = cell + known - page.cell(target);
  const minimum = Math.max(page.offset() - Math.ceil(sliderm.getOption('columns')), 0);
  const maximum = page.offset() + sliderm.getItemCount();
  jump(sliderm, slider, Math.min(Math.max(shifted, minimum), maximum));
  return true;
};

/**
 * Position the slide items horizontally.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 * @param args The arguments: the page, and how to go there. "stop" is without
 * a transition. "layout" is the same, but for a new arrangement of the slides, which is
 * not a movement of its own.
 */
export default function slide(
  sliderm: Sliderm,
  slider: HTMLElement,
  direction: Direction,
  command?: 'stop' | 'layout',
) {
  const page = sliderm.getPage();
  const target = page.calculate(direction, false);

  if (!page.isReachable(target)) {
    return;
  }

  // Event: slide.start
  if (command !== 'layout') {
    sliderm.emit('slide.start');
  }
  if (sliderm.destroyed) {
    return;
  }

  const isInstant = command !== undefined || prefersReducedMotion();
  const duration = isInstant ? 0 : Number(sliderm.getOption('duration'));
  const position = page.normalize(target);
  const isInterrupted = interrupt(sliderm, slider);

  if (!(duration > 0)) {
    jump(sliderm, slider, page.cell(position));
    sliderm.updatePosition(position);

    // Event: slide.end
    if (command !== 'layout' || isInterrupted) {
      sliderm.emit('slide.end');
    }
    return;
  }

  // Start sliding.
  sliderm.go('transition');
  sliderm.go('transform', page.axis(page.cell(target)));

  const timer = queue(() => {
    movements.delete(sliderm);
    if (target !== position) {
      jump(sliderm, slider, page.cell(position));
    }

    // Event: slide.end
    sliderm.emit('slide.end');
  }, duration + 10);

  movements.set(sliderm, { page: target, timer });
  sliderm.onCleanup('slide', () => stop(timer));
  sliderm.updatePosition(position);
}
