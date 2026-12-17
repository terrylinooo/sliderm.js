import { setDom } from '../utilities/dom';
import { cssPaginations, cssPaginationItem } from '../core/selector';
import { getLabel } from '../core/modules/accessibility';
/**
 * The view-component of Sliderm.
 * Create a pagination on the bottom side of the slider.
 *
 * @param sliderm The Sliderm instance.
 */
export default function pagination(sliderm) {
    const node = setDom('div', cssPaginations);
    /**
     * The event handler for clicking the pagination button.
     *
     * @param e PointerEvent
     */
    const click = (e) => {
        const index = Array.from(node.children).indexOf(e.target);
        if (index !== -1) {
            sliderm.slideTo(index + 1);
        }
    };
    /**
     * Add or remove buttons, because the number of pages depends on the number of columns.
     */
    const render = () => {
        const max = sliderm.getPage().maximum();
        while (node.children.length > max) {
            node.lastElementChild?.remove();
        }
        while (node.children.length < max) {
            const dot = setDom('button', cssPaginationItem);
            dot.type = 'button';
            node.append(dot);
        }
        Array.from(node.children).forEach((dot, i) => {
            dot.setAttribute('aria-label', getLabel(sliderm, 'page', { index: i + 1, total: max }));
        });
    };
    /**
     * The event handler for marking up the active pagination button.
     */
    const mark = () => {
        render();
        Array.from(node.children).forEach((dot, index) => {
            if (index + 1 === sliderm.getPosition()) {
                dot.setAttribute('data-active', 'true');
                dot.setAttribute('aria-current', 'true');
            }
            else {
                dot.removeAttribute('data-active');
                dot.removeAttribute('aria-current');
            }
        });
    };
    const { color, activeColor } = sliderm.getOption('_pagination');
    node.style.setProperty('--sliderm-pagination-color', color);
    node.style.setProperty('--sliderm-pagination-active-color', activeColor);
    node.setAttribute('role', 'group');
    node.setAttribute('aria-label', getLabel(sliderm, 'pagination'));
    sliderm.getRoot().append(node);
    sliderm.adaptEvent(node).on('click', click);
    sliderm.on('position.changed', mark);
    sliderm.onCleanup('pagination', () => node.remove());
}
