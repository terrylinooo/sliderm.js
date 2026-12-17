import { noItem } from '../core/selector';
import { prefersReducedMotion } from '../utilities/dom';
import { findPairs, getFrame, isRound, surroundCorners, toPath, toRadius, } from './corners';
import { elements, names, pictures as drawings, spaces } from './catalog';
import { fade } from './moves';
import Painter from './painter';
import { drawDepth, drawImage, findImage } from './picture';
import Space, { inset } from './space';
import Stage, { createLayer, ease, locate, stagger, } from './stage';
const shaders = { ...drawings, ...spaces };
/**
 * The area around all slides, without the spacing between them.
 */
const surround = (slides) => {
    const boxes = slides.map(({ item, area }) => {
        const style = window.getComputedStyle(item);
        const [left, right] = [style.paddingLeft, style.paddingRight].map((value) => Number.parseFloat(value) || 0);
        return { ...area, x: area.x + left, width: area.width - left - right };
    });
    const x = Math.min(...boxes.map((box) => box.x));
    const y = Math.min(...boxes.map((box) => box.y));
    return {
        x,
        y,
        width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
        height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
    };
};
/**
 * Hide the images of a piece. What is left, such as the captions, is above the drawn pictures.
 */
const hideImages = (piece) => {
    Array.from(piece.firstElementChild.children).forEach((slide) => {
        const image = findImage(slide);
        for (let node = image; node !== piece; node = node.parentElement) {
            node.style.background = 'none';
        }
        image.style.visibility = 'hidden';
    });
};
/**
 * Plays the effects of a slider.
 */
class Player {
    constructor(sliderm, name) {
        this.sliderm = sliderm;
        this.name = name;
        this.painter = null;
        this.space = null;
        this.layer = null;
        /**
         * What is visible of the drawn pictures.
         */
        this.masks = [];
        this.frame = 0;
        if (shaders[name]) {
            this.painter = new Painter();
        }
        if (spaces[name] && !prefersReducedMotion()) {
            this.space = new Space(sliderm, this.painter);
        }
    }
    /**
     * Check if the effect can be used. The slides only move otherwise.
     */
    isUsable() {
        const { sliderm } = this;
        return (!sliderm.getOption('preview') &&
            Number(sliderm.getOption('duration')) > 0 &&
            !prefersReducedMotion());
    }
    /**
     * Get the slides in the visible area, which can be cloned ones.
     */
    look(view) {
        const { sliderm } = this;
        const page = sliderm.getPage();
        const start = page.cell(sliderm.getPosition());
        return Array.from(sliderm.slider.children)
            .filter((node) => !node.matches(noItem))
            .slice(Math.floor(start), Math.ceil(start + sliderm.getOption('columns')))
            .map((item) => ({ item, area: locate(item, view) }));
    }
    /**
     * Draw the pictures of some slides. They don't have to be in the visible area anymore.
     *
     * @param frames Where they are, to draw them with round corners.
     */
    collect(slides, area, frames) {
        if (!slides.length) {
            return {};
        }
        const [{ item, area: place }] = slides;
        const { left, top } = item.getBoundingClientRect();
        const [x, y] = [left + area.x - place.x, top + area.y - place.y];
        const rect = new DOMRect(x, y, area.width, area.height);
        const items = slides.map((slide) => slide.item);
        const outlines = frames.map((frame) => frame && isRound(frame)
            ? toPath({
                ...frame,
                area: { ...frame.area, x: frame.area.x - area.x, y: frame.area.y - area.y },
            })
            : '');
        return {
            image: drawImage(items, rect, outlines) || undefined,
            depth: spaces[this.name] ? drawDepth(items, rect) : undefined,
        };
    }
    /**
     * Draw an effect with WebGL.
     */
    paint(stage, { slides, frames, outline }) {
        const { name, space } = this;
        // Photos at the same places have their corners cut off after the effect is drawn. Effects
        // move the pixels, so the corners wouldn't stay where they are otherwise.
        const pairs = findPairs(frames.from, frames.to);
        const painter = this.painter;
        const { image: imageA, depth: depthA } = this.collect(slides.from, stage.area, pairs ? [] : frames.from);
        const { image: imageB, depth: depthB } = this.collect(slides.to, stage.area, pairs ? [] : frames.to);
        const pictures = { imageA, imageB, depthA, depthB };
        const draw = imageA && imageB && painter.prepare(shaders[name], pictures, stage.area);
        if (!draw) {
            return null;
        }
        Object.assign(painter.canvas.style, { left: '0', top: '0', borderRadius: '0' });
        this.masks.push(...(pairs || [outline]));
        this.layer?.prepend(painter.canvas);
        const [textFrom, textTo] = [stage.piece('from'), stage.piece('to')];
        [textFrom, textTo].forEach(hideImages);
        // Only a single photo has depth between the movements.
        const isSingle = this.sliderm.getOption('columns') === 1;
        const tilt = space && isSingle ? space.tilt : [0, 0];
        return (progress) => {
            draw({
                t: spaces[name] ? ease(progress) : progress,
                side: stage.sign,
                tilt,
                // The photos aren't cut off before and after the effect, unless they have depth then.
                inset: isSingle ? inset : inset * Math.sin(Math.PI * progress),
            });
            textFrom.style.opacity = String(Math.max(1 - progress * 2.5, 0));
            textTo.style.opacity = String(Math.max(progress * 2.5 - 1.5, 0));
        };
    }
    /**
     * Go to a page with the effect.
     *
     * @param isForward Whether it's the direction of reading.
     * @param jump Goes to the page without an effect.
     */
    play(isForward, jump) {
        const { sliderm, painter } = this;
        const view = sliderm.slider.parentElement;
        const isRtl = window.getComputedStyle(sliderm.slider).direction === 'rtl';
        this.space?.stop();
        const from = this.look(view);
        jump();
        if (sliderm.destroyed) {
            return;
        }
        const columns = this.split(view, from, this.look(view));
        const layer = createLayer(view);
        this.layer = layer;
        if (painter) {
            painter.clear(view.clientWidth, view.clientHeight);
        }
        this.masks = [];
        const renders = columns.map((column) => {
            const { area, slides, outline } = column;
            const sign = isForward !== isRtl ? 1 : -1;
            const stage = new Stage(area, slides, sign, toRadius(outline.corners));
            const create = elements[this.name] || (() => this.paint(stage, column));
            const render = (create(stage) || fade(stage));
            layer.append(stage.node);
            if (columns.length === 1) {
                return render;
            }
            // Show the slides as they are while other columns are changing.
            const waiting = [stage.piece('from'), stage.piece('to')];
            return (progress) => {
                render(progress);
                [progress <= 0, progress >= 1].forEach((isWaiting, index) => {
                    waiting[index].style.visibility = isWaiting ? 'visible' : 'hidden';
                });
            };
        });
        if (painter) {
            painter.canvas.style.clipPath = this.masks.some(isRound)
                ? `path("${this.masks.map(toPath).join('')}")`
                : 'none';
        }
        // The columns start one after another, in the direction of reading.
        const delay = Math.min(Math.max(Number(sliderm.getOption('_effect').stagger) || 0, 0), 0.9);
        const last = Math.max(renders.length - 1, 1);
        const render = (progress) => renders.forEach((renderColumn, index) => {
            const order = (isForward ? index : renders.length - 1 - index) / last;
            renderColumn(renders.length > 1 ? stagger(progress, order, 1 - delay) : progress);
        });
        if (window.getComputedStyle(view).position === 'static') {
            sliderm.patch.setStyle(view, 'position', 'relative');
        }
        sliderm.patch.setStyle(sliderm.slider, 'opacity', '0');
        render(0);
        view.append(layer);
        this.run(render);
    }
    /**
     * Decide which slides are replaced by which ones, and where. It's one area for each column, or
     * a single one for the whole row.
     */
    split(view, from, to) {
        const { sliderm } = this;
        const getColumn = (slides, area) => {
            const frames = { from: slides.from.map(getFrame), to: slides.to.map(getFrame) };
            const corners = surroundCorners(area, [frames.from, frames.to]);
            return { area, slides, frames, outline: { area, corners } };
        };
        if (!Number.isInteger(sliderm.getPage().unit())) {
            // The columns of a group aren't at the same place on each page then.
            const area = { x: 0, y: 0, width: view.clientWidth, height: view.clientHeight };
            return [getColumn({ from, to }, area)];
        }
        if (sliderm.getOption('columns') === 1 || sliderm.getOption('_effect').target === 'row') {
            return [getColumn({ from, to }, surround([...from, ...to]))];
        }
        // The last page can have fewer slides.
        return Array.from({ length: Math.max(from.length, to.length) }, (_, index) => {
            const slides = { from: from.slice(index, index + 1), to: to.slice(index, index + 1) };
            return getColumn(slides, surround([...slides.from, ...slides.to]));
        });
    }
    run(render) {
        const duration = Number(this.sliderm.getOption('duration'));
        const start = performance.now();
        const finish = () => {
            this.stop();
            this.rest();
            // Event: slide.end
            this.sliderm.emit('slide.end');
        };
        const next = () => {
            const progress = (performance.now() - start) / duration;
            if (progress >= 1) {
                finish();
                return;
            }
            render(progress);
            this.frame = requestAnimationFrame(next);
        };
        this.frame = requestAnimationFrame(next);
        // There are no frames in a hidden tab.
        this.timer = setTimeout(finish, duration + 300);
    }
    /**
     * Stop the running effect. The next slide is displayed.
     */
    stop() {
        cancelAnimationFrame(this.frame);
        clearTimeout(this.timer);
        if (this.layer) {
            this.layer.remove();
            this.layer = null;
            this.sliderm.patch.restoreStyle(this.sliderm.slider, 'opacity');
        }
    }
    pause() {
        this.space?.stop();
    }
    /**
     * What to do between the movements.
     */
    rest() {
        this.space?.start();
    }
    destroy() {
        this.stop();
        this.space?.destroy();
        this.painter?.destroy();
    }
}
/**
 * The view component for the option `effect`. Add it to the option `extensions`.
 *
 * @param sliderm The Sliderm instance.
 */
function effect(sliderm) {
    const name = String(sliderm.getOption('effect'));
    // That includes the default value, `slide`.
    if (!names.includes(name)) {
        return;
    }
    const { modules } = sliderm;
    const { clone, slide } = modules;
    const player = new Player(sliderm, name);
    const slideWithEffect = (self, slider, direction, command) => {
        const page = sliderm.getPage();
        const target = page.calculate(direction);
        if (!page.isReachable(target)) {
            return;
        }
        const position = page.normalize(target);
        const current = sliderm.getPosition();
        player.stop();
        if (command !== undefined || position === current || !player.isUsable()) {
            slide(self, slider, direction, command);
            player.rest();
            return;
        }
        // Event: slide.start
        sliderm.emit('slide.start');
        if (!sliderm.destroyed) {
            player.play(target > current, () => slide(self, slider, position, 'layout'));
        }
    };
    modules.slide = slideWithEffect;
    // The pictures we have added must not be cloned. They are back after the slides are arranged.
    modules.clone = (...args) => {
        player.pause();
        clone(...args);
    };
    sliderm.onCleanup('effect', () => player.destroy());
}
// Extensions are called by their names, which minifiers change.
Object.defineProperty(effect, 'name', { value: 'effect' });
export { names };
export default Object.assign(effect, { names });
