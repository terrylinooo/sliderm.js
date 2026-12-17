import type Sliderm from '../sliderm';
import type Painter from './painter';
import type { Draw } from './painter';
import { drawDepth, drawImage, findImage, loadDepth } from './picture';
import { space } from './shaders';

/**
 * How much of a photo is cut off, so that its edges aren't visible from another angle.
 */
export const inset = 0.08;

/**
 * Shows the photo of the current slide with depth. It follows the mouse or the movement of the
 * phone, and moves a little by itself otherwise.
 */
export default class Space {
  /**
   * The current angle.
   */
  tilt: [number, number] = [0, 0];

  private target: [number, number] | null = null;

  private draw: Draw | null = null;

  private frame = 0;

  private started = 0;

  private isVisible = true;

  private observer: IntersectionObserver;

  constructor(private sliderm: Sliderm, private painter: Painter) {
    const root = sliderm.getRoot();
    const event = sliderm.adaptEvent(root);
    event.on('pointermove', (e: PointerEvent) => {
      const { left, top, width, height } = root.getBoundingClientRect();
      this.target = [(e.clientX - left) / width - 0.5, (e.clientY - top) / height - 0.5];
    });
    event.on('pointerleave', () => {
      this.target = null;
    });
    sliderm.adaptEvent(window).on('deviceorientation', (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        const limit = (value: number) => Math.min(Math.max(value / 50, -0.5), 0.5);
        this.target = [limit(e.gamma), limit(e.beta - 45)];
      }
    });
    sliderm.adaptEvent(window).on('resize', () => this.start());
    // Don't draw what nobody sees.
    this.observer = new IntersectionObserver(([entry]) => {
      this.isVisible = entry.isIntersecting;
    });
    this.observer.observe(root);

    sliderm.getItems().forEach((item) => {
      const image = findImage(item);
      const depth = image && loadDepth(image);
      [image, depth].forEach((node) => {
        if (node && !node.complete) {
          sliderm.adaptEvent(node).on('load', () => this.refresh(item));
        }
      });
    });
  }

  /**
   * A picture has been loaded.
   */
  private refresh(item: HTMLElement) {
    if (this.isIdle() && this.current() === item) {
      this.start();
    }
  }

  private current() {
    return this.sliderm.getItems()[this.sliderm.getPage().first()];
  }

  /**
   * Whether no other effect is using the painter.
   */
  private isIdle() {
    return !this.painter.canvas.closest('[inert]');
  }

  start() {
    this.stop();
    const item = this.current();
    const image = item && findImage(item);
    const picture = image && drawImage([item], image.getBoundingClientRect());
    if (!image || !picture || this.sliderm.getOption('columns') !== 1) {
      return;
    }
    const { canvas } = this.painter;
    const area = image.getBoundingClientRect();
    const textures = { imageA: picture, depthA: drawDepth([item], area) };
    const { width, height } = area;
    this.painter.clear(width, height);
    this.draw = this.painter.prepare(space, textures, { x: 0, y: 0, width, height });
    if (!this.draw) {
      return;
    }
    Object.assign(canvas.style, {
      left: `${image.offsetLeft}px`,
      top: `${image.offsetTop}px`,
      borderRadius: window.getComputedStyle(image).borderRadius,
      clipPath: 'none',
    });
    image.after(canvas);
    this.started = performance.now();
    this.tilt = [0, 0];
    this.draw({ tilt: this.tilt, inset });
    this.frame = requestAnimationFrame(this.next);
  }

  private next = () => {
    this.frame = requestAnimationFrame(this.next);
    if (!this.isVisible) {
      return;
    }
    const time = (performance.now() - this.started) / 1000;
    const [x, y] = this.target || [Math.sin(time * 0.9) * 0.32, Math.sin(time * 0.6) * 0.16];
    this.tilt = [
      this.tilt[0] + (x * -0.1 - this.tilt[0]) * 0.07,
      this.tilt[1] + (y * -0.1 - this.tilt[1]) * 0.07,
    ];
    this.draw?.({ tilt: this.tilt, inset });
  };

  stop() {
    cancelAnimationFrame(this.frame);
    this.painter.canvas.remove();
  }

  destroy() {
    this.stop();
    this.observer.disconnect();
  }
}
