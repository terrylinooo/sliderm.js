/**
 * Preview the edge of the previois and next item.
 *
 * @param {Object} sliderm The Sliderm object.
 * @param {Element} slider The DOM element of the slider container.
 */
export default function preview(sliderm, slider) {
  if (!sliderm.getOption('preview')) {
    sliderm.patch.restoreStyle(slider, 'padding');
    return;
  }
  sliderm.patch.setStyle(slider, 'padding', `0 ${sliderm.getOption('preview.edge')}px`);
}
