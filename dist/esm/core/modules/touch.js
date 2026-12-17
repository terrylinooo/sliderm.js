/**
 * Check if a movement belongs to an element in a slide, such as a wide table.
 *
 * @param target The touched element.
 * @param slider The DOM element of the slider container.
 */
const isDraggable = (target, slider) => {
    for (let node = target; node && node !== slider; node = node.parentElement) {
        const isWider = node.scrollWidth > node.clientWidth;
        if (node.type === 'range' ||
            (isWider && /auto|scroll/.test(window.getComputedStyle(node).overflowX))) {
            return true;
        }
    }
    return false;
};
/**
 * Add support for mobile devices to touch left and right swipe.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function touch(sliderm, slider) {
    if (!sliderm.getOption('touch')) {
        return;
    }
    const threshold = Math.max(sliderm.getOption('touch.threshold'), 1);
    const duration = sliderm.getOption('touch.duration');
    const event = sliderm.adaptEvent(slider);
    // The current gesture. It's null if it isn't ours: a vertical scroll or a pinch.
    let current = null;
    const cancel = () => {
        current = null;
    };
    /**
     * Leave everything but a horizontal movement to the browser. A movement shorter than the
     * threshold is a tap. Browsers also allow a finger to move about 10 to 15 pixels.
     *
     * @param e TouchEvent
     * @return The horizontal distance of the swipe, 0 if it isn't one.
     */
    const track = (gesture, e) => {
        const { clientX, clientY } = e.changedTouches[0];
        const x = clientX - gesture.x;
        const y = clientY - gesture.y;
        if (!gesture.isSwipe && Math.max(Math.abs(x), Math.abs(y)) >= threshold) {
            if (Math.abs(x) <= Math.abs(y)) {
                cancel();
                return 0;
            }
            Object.assign(gesture, { isSwipe: true });
        }
        return gesture.isSwipe && Math.abs(x) >= threshold ? x : 0;
    };
    const prevent = (e) => {
        if (e.cancelable) {
            e.preventDefault();
        }
    };
    sliderm.patch.setStyle(slider, 'touch-action', 'pan-y pinch-zoom');
    event.on('touchstart', (e) => {
        const { clientX, clientY } = e.changedTouches[0];
        const isOurs = e.touches.length === 1 && !isDraggable(e.target, slider);
        current = isOurs ? { x: clientX, y: clientY, time: Date.now(), isSwipe: false } : null;
    }, { passive: true });
    event.on('touchmove', (e) => {
        if (e.defaultPrevented) {
            // Something in the slide uses the movement, for example another slider.
            cancel();
        }
        if (current) {
            track(current, e);
        }
        if (current && current.isSwipe) {
            // No scrolling.
            prevent(e);
        }
    }, { passive: false });
    event.on('touchend', (e) => {
        const start = current;
        if (!start || e.defaultPrevented) {
            return;
        }
        const { time } = start;
        const x = track(start, e);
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
