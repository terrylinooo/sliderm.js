import type Sliderm from '../../sliderm';

/**
 * Make the slider mobile-friendly. Set the option columns to what fits the current screen.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function breakpoint(sliderm: Sliderm, slider: HTMLElement) {
  if (!sliderm.getOption('breakpoint')) {
    return;
  }

  // What the user has set, regardless of the screen.
  const { columns, options } = sliderm;
  const breakpoints = sliderm.getOption('breakpoint.columns') || {};
  const matched = Object.keys(breakpoints).filter(
    (key) => window.innerWidth < Number(breakpoints[key]),
  );

  sliderm.patch.setAttribute(slider, 'data-columns', String(columns));
  options.columns = Math.min(columns, ...matched.map(Number));
}
