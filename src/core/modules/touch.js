/**
 * Check if a movement belongs to an element in a slide, such as a wide table.
 *
 * @param {Element} target The touched element.
 * @param {Element} slider The DOM element of the slider container.
 * @return {Boolean}
 */
const isDraggable = (target, slider) => {
  for (let node = target; node && node !== slider; node = node.parentElement) {
    const isWider = node.scrollWidth > node.clientWidth;
    if (
      node.type === 'range' ||
      (isWider && /auto|scroll/.test(window.getComputedStyle(node).overflowX))
    ) {
      return true;
    }
  }
  return false;
};

/**
 * Add support for mobile devices to touch left and right swipe.
 *
 * @param {Object} sliderm The Sliderm object.
 * @param {Element} slider The DOM element of the slider container.
 */
export default function touch(sliderm, slider) {
  if (!sliderm.getOption('touch')) {
    return;
  }

  const threshold = Math.max(sliderm.getOption('touch.threshold'), 1);
  const duration = sliderm.getOption('touch.duration');
  const event = sliderm.adaptEvent(slider);

  // The current gesture. It's null if it isn't ours: a vertical scroll or a pinch.
  let start = null;

  const cancel = () => {
    start = null;
  };

  /**
   * Leave everything but a horizontal movement to the browser. A movement shorter than the
   * threshold is a tap. Browsers also allow a finger to move about 10 to 15 pixels.
   *
   * @param {Object} e TouchEvent
   * @return {Number} The horizontal distance of the swipe, 0 if it isn't one.
   */
  const track = (e) => {
    const { clientX, clientY } = e.changedTouches[0];
    const x = clientX - start.x;
    const y = clientY - start.y;

    if (!start.isSwipe && Math.max(Math.abs(x), Math.abs(y)) >= threshold) {
      start.isSwipe = Math.abs(x) > Math.abs(y);
      if (!start.isSwipe) {
        cancel();
        return 0;
      }
    }
    return start.isSwipe && Math.abs(x) >= threshold ? x : 0;
  };

  const prevent = (e) => {
    if (e.cancelable) {
      e.preventDefault();
    }
  };

  sliderm.patch.setStyle(slider, 'touch-action', 'pan-y pinch-zoom');

  event.on(
    'touchstart',
    (e) => {
      const { clientX, clientY } = e.changedTouches[0];
      const isOurs = e.touches.length === 1 && !isDraggable(e.target, slider);
      start = isOurs ? { x: clientX, y: clientY, time: Date.now() } : null;
    },
    { passive: true },
  );

  event.on(
    'touchmove',
    (e) => {
      if (e.defaultPrevented) {
        // Something in the slide uses the movement, for example another slider.
        cancel();
      }
      if (start) {
        track(e);
      }
      if (start && start.isSwipe) {
        // No scrolling.
        prevent(e);
      }
    },
    { passive: false },
  );

  event.on('touchend', (e) => {
    if (!start || e.defaultPrevented) {
      return;
    }
    const { time } = start;
    const x = track(e);
    cancel();

    // The condition of swipe not met.
    if (x === 0 || Date.now() - time > duration) {
      return;
    }
    // No click on a link.
    prevent(e);
    const isRtl = window.getComputedStyle(slider).direction === 'rtl';
    sliderm.slideTo(x < 0 !== isRtl ? '>' : '<');
  });

  event.on('touchcancel', cancel);
}
