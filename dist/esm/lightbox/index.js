import { getLabel } from '../core/modules/accessibility';
import { setDom } from '../utilities/dom';
import Viewer from './viewer';
const cssZoom = 'sliderm__zoom';
/** A link to a file that can be displayed. */
const isPicture = /\.(avif|gif|jpe?g|png|svg|webp)([?#]|$)/i;
const findImage = (item) => item.querySelector('img');
/**
 * Get what to display for a slide: the attribute `data-full`, the file the photo is linked to, or
 * the photo itself.
 */
const read = (image, item, hasCaption) => {
    const href = image.closest('a')?.href || '';
    const caption = image.dataset.caption ?? item.querySelector('figcaption')?.textContent ?? '';
    return {
        source: image.dataset.full || (isPicture.test(href) ? href : image.currentSrc || image.src),
        alt: image.alt,
        caption: hasCaption ? caption.trim() : '',
    };
};
/**
 * The view component for the option `lightbox`. Add it to the option `extensions`.
 *
 * @param sliderm The Sliderm instance.
 * @param slider The DOM element of the slider container.
 */
function lightbox(sliderm, slider) {
    const root = sliderm.getRoot();
    const options = sliderm.getOption('_lightbox');
    const isButton = options.trigger === 'button';
    const label = (name, text) => String(sliderm.getOption(`labels.${name}`) ?? text);
    // The slides with a photo. Each one can be opened with a button, which is also usable with the
    // keyboard. It's either as large as the photo, or in its corner.
    const entries = sliderm.getItems().flatMap((item, index) => {
        const image = findImage(item);
        if (!image) {
            return [];
        }
        const button = setDom('button', cssZoom, `${cssZoom}--${isButton ? 'button' : 'image'}`);
        const name = label('enlarge', 'Enlarge image {index}').replace('{index}', String(index + 1));
        button.type = 'button';
        button.setAttribute('aria-label', image.alt ? `${name}: ${image.alt}` : name);
        button.setAttribute('aria-haspopup', 'dialog');
        if (window.getComputedStyle(item).position === 'static') {
            sliderm.patch.setStyle(item, 'position', 'relative');
        }
        (image.closest('a, picture') || image).after(button);
        return [{ item, image, button, index }];
    });
    if (!entries.length || typeof HTMLDialogElement === 'undefined') {
        entries.forEach(({ button }) => button.remove());
        return;
    }
    /**
     * Put the buttons on the photos, also on the cloned ones.
     */
    const place = () => {
        Array.from(slider.children).forEach((item) => {
            const button = item.querySelector(`.${cssZoom}`);
            const image = findImage(item);
            if (!button || !image) {
                return;
            }
            const parent = (button.offsetParent || item);
            const from = parent.getBoundingClientRect();
            const { left, top, width, height } = image.getBoundingClientRect();
            const [x, y] = [left - from.left - parent.clientLeft, top - from.top - parent.clientTop];
            Object.assign(button.style, isButton
                ? { left: `${x + width}px`, top: `${y + height}px` }
                : { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
        });
    };
    const observer = new ResizeObserver(place);
    entries.forEach(({ image }) => observer.observe(image));
    sliderm.on('breakpoint.changed', place);
    sliderm.on('initialized', place);
    const viewer = new Viewer({
        labels: {
            title: root.getAttribute('aria-label') || getLabel(sliderm, 'carousel'),
            close: label('close', 'Close'),
            previous: getLabel(sliderm, 'previous'),
            next: getLabel(sliderm, 'next'),
        },
        isLoop: () => Boolean(sliderm.getOption('loop')),
        isRtl: () => window.getComputedStyle(slider).direction === 'rtl',
        onClose: () => {
            const { index, button } = entries[viewer.index];
            const page = sliderm.getPage();
            // The slider shows the same photo as the lightbox did.
            if (!page.isVisible(index)) {
                sliderm.go('slide', page.pageOf(index), 'stop');
            }
            button.focus({ preventScroll: true });
            // Event: lightbox.close
            sliderm.emit('lightbox.close');
        },
    });
    root.append(viewer.node);
    // Don't move the slides behind the lightbox, for example with autoplay.
    const { slide } = sliderm.modules;
    const slideUnlessOpen = (self, container, direction, command) => {
        if (!viewer.node.open || command !== undefined) {
            slide(self, container, direction, command);
        }
    };
    sliderm.modules.slide = slideUnlessOpen;
    // The cloned slides have no listeners of their own.
    sliderm.adaptEvent(slider).on('click', (e) => {
        const button = e.target.closest(`.${cssZoom}`);
        if (!button) {
            return;
        }
        const cell = Array.from(slider.children).findIndex((node) => node.contains(button));
        const count = sliderm.getItemCount();
        const index = (cell - sliderm.getPage().offset() + 2 * count) % count;
        const photos = entries.map(({ image, item }) => read(image, item, options.caption));
        viewer.open(photos, entries.findIndex((entry) => entry.index === index));
        // Event: lightbox.open
        sliderm.emit('lightbox.open');
    });
    sliderm.onCleanup('lightbox', () => {
        observer.disconnect();
        viewer.node.remove();
        entries.forEach(({ button }) => button.remove());
    });
}
// Extensions are called by their names, which minifiers change.
Object.defineProperty(lightbox, 'name', { value: 'lightbox' });
export default lightbox;
