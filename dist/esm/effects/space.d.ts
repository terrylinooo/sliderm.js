import type Sliderm from '../sliderm';
import type Painter from './painter';
/**
 * How much of a photo is cut off, so that its edges aren't visible from another angle.
 */
export declare const inset = 0.08;
/**
 * Shows the photo of the current slide with depth. It follows the mouse or the movement of the
 * phone, and moves a little by itself otherwise.
 */
export default class Space {
    private sliderm;
    private painter;
    /**
     * The current angle.
     */
    tilt: [number, number];
    private target;
    private draw;
    private frame;
    private started;
    private isVisible;
    private observer;
    constructor(sliderm: Sliderm, painter: Painter);
    /**
     * A picture has been loaded.
     */
    private refresh;
    private current;
    /**
     * Whether no other effect is using the painter.
     */
    private isIdle;
    start(): void;
    private next;
    stop(): void;
    destroy(): void;
}
