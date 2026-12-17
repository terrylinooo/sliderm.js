/**
 * Make the slider mobile-friendly. Set the option columns to what fits the current screen.
 *
 * @param {Object} sliderm The Sliderm object.
 * @param {Element} slider The DOM element of the slider container.
 */
export default function breakpoint(sliderm, slider) {
  if (!sliderm.getOption('breakpoint')) {
    return;
  }

  // What the user has set, regardless of the screen.
  const { columns, options } = sliderm;
  const breakpoints = sliderm.getOption('breakpoint.columns') || {};
  const matched = Object.keys(breakpoints).filter((key) => window.innerWidth < breakpoints[key]);

  sliderm.patch.setAttribute(slider, 'data-columns', columns);
  options.columns = Math.min(columns, ...matched);
}
