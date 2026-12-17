/**
 * The spacing between each slide item.
 *
 * @param {Object} sliderm The Sliderm object.
 * @param {Element} slider The DOM element of the slider container.
 * @param {...any} args The arguments
 */
export default function spacing(sliderm, slider, ...args) {
  const [item] = args;
  sliderm.patch.setStyle(item, 'padding', `0px ${sliderm.getOption('spacing') / 2}px`);
}
