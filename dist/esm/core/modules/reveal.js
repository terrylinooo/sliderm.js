import { noItem } from '../selector';
import { getFocused } from '../../utilities/dom';
/**
 * Bring a slide item into view if something in it gets the focus, or if it's the target of a link.
 * Browsers scroll the elements around the items to do that, although they can't be scrolled by the
 * user. That would move all of the slides away from their position.
 *
 * @param sliderm The Sliderm object.
 * @param slider The DOM element of the slider container.
 */
export default function reveal(sliderm, slider) {
    const page = sliderm.getPage();
    let pressed = -Infinity;
    const show = (index) => {
        if (index !== -1 && !page.isVisible(index)) {
            sliderm.slideTo(page.pageOf(index));
        }
    };
    const indexOf = (node) => sliderm.getItems().findIndex((item) => item.contains(node));
    /**
     * The indexes of the items that are displayed now, at least one half of them. The cloned items
     * count as the original ones.
     */
    const displayed = () => {
        const view = slider.parentElement.getBoundingClientRect();
        const count = sliderm.getItemCount();
        const offset = page.offset();
        return (Array.from(slider.children)
            .filter((node) => !node.matches(noItem))
            // There can be one more clone than items, so add twice the count to stay above zero.
            .map((node, cell) => {
            const { left, right } = node.getBoundingClientRect();
            return { center: left + right, index: (cell - offset + 2 * count) % count };
        })
            .filter(({ center }) => center > view.left * 2 && center < view.right * 2)
            .map(({ index }) => index));
    };
    const undo = (node) => {
        if (node.scrollLeft === 0) {
            return;
        }
        const items = displayed();
        Object.assign(node, { scrollLeft: 0 });
        // The slides may still be on their way to it, so it doesn't have to be displayed already.
        const focused = indexOf(getFocused(slider));
        if (focused !== -1) {
            show(focused);
            return;
        }
        const target = indexOf(slider.querySelector(':target'));
        if (items.includes(target)) {
            show(target);
        }
        else if (items.length > 0) {
            // It could be any of them, for example because of scrollIntoView() or a text search.
            const isGrouping = sliderm.getOption('grouping');
            const index = items[isGrouping ? Math.floor((items.length - 1) / 2) : 0];
            if (page.pageOf(index) !== sliderm.getPosition()) {
                sliderm.slideTo(page.pageOf(index));
            }
        }
    };
    const root = sliderm.getRoot();
    for (let node = slider; node && node !== root.parentElement; node = node.parentElement) {
        const current = node;
        current.scrollLeft = 0;
        // A smooth scrolling would only be at its start when it's noticed.
        sliderm.patch.setStyle(current, 'scroll-behavior', 'auto');
        sliderm.adaptEvent(current).on('scroll', () => undo(current));
    }
    const event = sliderm.adaptEvent(slider);
    event.on('mousedown', (e) => {
        pressed = e.timeStamp;
    });
    event.on('focusin', (e) => {
        // Don't move a slide away while it's being clicked.
        if (e.timeStamp - pressed > 50) {
            show(indexOf(e.target));
        }
    });
    show(indexOf(slider.querySelector(':target')));
}
