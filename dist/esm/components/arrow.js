import { setDom } from '../utilities/dom';
import { size, bold, shape, color, bgColor, opacity } from './arrow/options';
import { cssButtonNext, cssButtonPrev } from '../core/selector';
import { getLabel } from '../core/modules/accessibility';
/**
 * The view-component of Sliderm.
 * Create the "next button" and "previous button" on both sides of the slider.
 *
 * @param sliderm The Sliderm instance.
 */
export default function arrow(sliderm) {
    /**
     * Initialzie.
     */
    const init = () => {
        const properties = { size, bold, shape, color, bgColor, opacity };
        const names = Object.keys(properties);
        const prevButton = setDom('button', cssButtonPrev);
        const nextButton = setDom('button', cssButtonNext);
        const prevEvent = sliderm.adaptEvent(prevButton);
        const nextEvent = sliderm.adaptEvent(nextButton);
        const prevIcon = document.createElement('span');
        const nextIcon = document.createElement('span');
        for (let i = 0; i < names.length; i += 1) {
            const name = names[i];
            const value = properties[name](sliderm.getOption(`arrow.${name}`));
            if (value !== null) {
                if (name === 'bold') {
                    prevIcon.classList.add(`sliderm__icon-left--${value}`);
                    nextIcon.classList.add(`sliderm__icon-right--${value}`);
                }
                else if (name === 'shape') {
                    prevButton.classList.add(`sliderm__button--${value}`);
                    nextButton.classList.add(`sliderm__button--${value}`);
                }
                else {
                    const property = { bgColor: 'background-color', size: 'font-size' }[name] || name;
                    const css = name === 'size' ? `${value}px` : String(value);
                    prevButton.style.setProperty(property, css);
                    nextButton.style.setProperty(property, css);
                }
            }
        }
        prevButton.type = 'button';
        nextButton.type = 'button';
        prevButton.setAttribute('aria-label', getLabel(sliderm, 'previous'));
        nextButton.setAttribute('aria-label', getLabel(sliderm, 'next'));
        prevIcon.setAttribute('aria-hidden', 'true');
        nextIcon.setAttribute('aria-hidden', 'true');
        prevButton.append(prevIcon);
        nextButton.append(nextIcon);
        sliderm.getRoot().append(prevButton);
        sliderm.getRoot().append(nextButton);
        prevEvent.on('click', () => {
            sliderm.slideTo('<');
        });
        nextEvent.on('click', () => {
            sliderm.slideTo('>');
        });
        // Tell when there is nothing more to slide. The button keeps the focus that way.
        sliderm.on('position.changed', () => {
            const page = sliderm.getPage();
            prevButton.setAttribute('aria-disabled', String(!page.isReachable(page.calculate('<'))));
            nextButton.setAttribute('aria-disabled', String(!page.isReachable(page.calculate('>'))));
        });
        sliderm.onCleanup('arrow', () => {
            prevButton.remove();
            nextButton.remove();
        });
    };
    init();
}
