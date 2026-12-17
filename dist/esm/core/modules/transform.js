/**
 * Position the slide items horizontally.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 * @param args The arguments. A number of pixels, or a CSS length.
 */
export default function transform(sliderm, slider, axis) {
    const length = Number.isNaN(Number(axis)) ? axis : `${axis}px`;
    sliderm.patch.setStyle(slider, 'transform', `translateX(${length})`);
}
