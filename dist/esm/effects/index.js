import { prefersReducedMotion } from '../utilities/dom';
import { fade, iris, shatter, zoom } from './flat';
import Painter from './painter';
import { drawDepth, drawImage, findImage } from './picture';
import { burn, dive, ripple } from './shaders';
import { blinds, book, cube, flip, fold, mosaic } from './solid';
import Space from './space';
import Stage, { ease } from './stage';
/**
 * The effects made of HTML elements. They work with any content.
 */
const elements = {
    cube,
    flip,
    book,
    fold,
    blinds,
    mosaic,
    shatter,
    iris,
    zoom,
    fade, // prettier-ignore
};
/**
 * The effects drawn with WebGL. They only work with images.
 */
const shaders = { ripple, burn, depth: dive };
/**
 * The names of all effects.
 */
export const names = [...Object.keys(elements), ...Object.keys(shaders)];
/**
 * Plays the effects of a slider.
 */
class Player {
    constructor(sliderm, name) {
        this.sliderm = sliderm;
        this.name = name;
        this.painter = null;
        this.space = null;
        this.stage = null;
        this.pictures = {};
        this.frame = 0;
        if (shaders[name]) {
            this.painter = new Painter();
        }
        if (name === 'depth' && !prefersReducedMotion()) {
            this.space = new Space(sliderm, this.painter);
        }
    }
    /**
     * Check if the effect can be used. The slides only move otherwise.
     */
    isUsable() {
        const { sliderm } = this;
        return (sliderm.getOption('columns') === 1 &&
            !sliderm.getOption('preview') &&
            Number(sliderm.getOption('duration')) > 0 &&
            !prefersReducedMotion());
    }
    /**
     * Draw an effect with WebGL.
     */
    paint(stage) {
        const { painter, name } = this;
        if (!painter) {
            return null;
        }
        const { imageA, depthA, imageB, depthB } = this.pictures;
        const isReady = imageA &&
            imageB &&
            painter.prepare(shaders[name], { imageA, imageB, depthA, depthB }, stage.width, stage.height);
        if (!isReady) {
            return null;
        }
        Object.assign(painter.canvas.style, { left: '0', top: '0', borderRadius: '0' });
        stage.node.append(painter.canvas);
        // The rest of the slides, such as the captions, is above the pictures.
        const [textFrom, textTo] = [stage.piece('from'), stage.piece('to')];
        [textFrom, textTo].forEach((text) => {
            const image = findImage(text);
            for (let node = image; node !== text; node = node.parentElement) {
                node.style.background = 'none';
            }
            image.style.visibility = 'hidden';
        });
        const tilt = this.space ? this.space.tilt : [0, 0];
        return (progress) => {
            painter.draw({ t: name === 'depth' ? ease(progress) : progress, side: stage.sign, tilt });
            textFrom.style.opacity = String(Math.max(1 - progress * 2.5, 0));
            textTo.style.opacity = String(Math.max(progress * 2.5 - 1.5, 0));
        };
    }
    /**
     * Draw the pictures of a slide while it's in the visible area.
     */
    collect(side, item, view) {
        if (!this.painter) {
            return;
        }
        const { left, top } = view.getBoundingClientRect();
        const area = new DOMRect(left + view.clientLeft, top + view.clientTop, view.clientWidth, view.clientHeight);
        const image = drawImage(item, area) || undefined;
        const depth = this.name === 'depth' ? drawDepth(item, area) : undefined;
        const isFrom = side === 'from';
        this.pictures = {
            ...this.pictures,
            [isFrom ? 'imageA' : 'imageB']: image,
            [isFrom ? 'depthA' : 'depthB']: depth,
        };
    }
    /**
     * Go to a page with the effect.
     *
     * @param position The page.
     * @param isForward Whether it's the direction of reading.
     * @param jump Goes to the page without an effect.
     */
    play(position, isForward, jump) {
        const { sliderm } = this;
        const view = sliderm.slider.parentElement;
        const page = sliderm.getPage();
        const items = sliderm.getItems();
        const isRtl = window.getComputedStyle(sliderm.slider).direction === 'rtl';
        const slides = { from: items[page.first()], to: items[(position - 1) * page.unit()] };
        this.space?.stop();
        const stage = new Stage(view, slides, isForward !== isRtl ? 1 : -1);
        stage.capture('from', view);
        this.collect('from', slides.from, view);
        jump();
        if (sliderm.destroyed) {
            return;
        }
        stage.capture('to', view);
        this.collect('to', slides.to, view);
        const create = elements[this.name] || (() => this.paint(stage));
        const render = (create(stage) || fade(stage));
        this.pictures = {};
        this.stage = stage;
        if (window.getComputedStyle(view).position === 'static') {
            sliderm.patch.setStyle(view, 'position', 'relative');
        }
        sliderm.patch.setStyle(sliderm.slider, 'opacity', '0');
        render(0);
        view.append(stage.node);
        this.run(render);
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
        const next = (now) => {
            const progress = Math.max(now - start, 0) / duration;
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
        if (this.stage) {
            this.stage.node.remove();
            this.stage = null;
            this.sliderm.patch.restoreStyle(this.sliderm.slider, 'opacity');
        }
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
    if (!names.includes(name)) {
        return;
    }
    const { modules } = sliderm;
    const { slide } = modules;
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
            player.play(position, target > current, () => slide(self, slider, position, 'layout'));
        }
    };
    modules.slide = slideWithEffect;
    sliderm.onCleanup('effect', () => player.destroy());
}
// Extensions are called by their names, which minifiers change.
Object.defineProperty(effect, 'name', { value: 'effect' });
export default effect;
