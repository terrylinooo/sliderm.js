/**
 * Position the slide items horizontally.
 *
 * @param {Object} sliderm The Sliderm object.
 * @param {Element} slider The DOM element of the slider container.
 * @param {...any} args The arguments. A number of pixels, or a CSS length.
 */
export default function transform(sliderm, slider, ...args) {
  const [axis] = args;
  const length = Number.isNaN(Number(axis)) ? axis : `${axis}px`;
  sliderm.patch.setStyle(slider, 'transform', `translateX(${length})`);
}
