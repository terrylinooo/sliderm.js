import { prefersReducedMotion } from '../../utilities/dom';
/**
 * The control of transition effect for each slide item.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM elemet of the slider container.
 * @param args The arguments
 */
export default function transition(sliderm, slider, action) {
    const isStop = action === 'stop' || prefersReducedMotion();
    const duration = isStop ? 0 : sliderm.getOption('duration');
    // Nothing else, because the padding has to be known right away to calculate the position.
    sliderm.patch.setStyle(slider, 'transition-property', 'transform');
    sliderm.patch.setStyle(slider, 'transition-duration', `${duration}ms`);
}
