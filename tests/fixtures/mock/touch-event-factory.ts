import TouchEvent from './touch-event';
import Touch from './touch';

/**
 * Create a mocked TouchEvent object.
 *
 * @param type The name of the event.
 * @param direction The direction of the movement.
 * @param distance In pixels.
 */
export default function touchEventFactory(type: string, direction?: string, distance = 0) {
  const moved = direction === 'right' ? distance : -distance;
  const touch = new Touch(type === 'touchstart' ? 300 : 300 + moved);
  return new TouchEvent(type, { changedTouches: [touch] });
}
