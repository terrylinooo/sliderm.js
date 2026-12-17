/**
 * Where the effects happen: a layer above the slides with pictures of the previous and the next
 * slide. The real slides are hidden during that time.
 */
export type Side = 'from' | 'to';
/**
 * Draw a moment of an effect. `progress` is between 0 and 1.
 */
export type Render = (progress: number) => void;
/**
 * Build an effect. It's null if the effect isn't possible here, for example without WebGL.
 */
export type Effect = (stage: Stage) => Render | null;
/**
 * Create an element with inline styles.
 */
export declare const create: (styles?: Partial<CSSStyleDeclaration>) => HTMLDivElement;
/**
 * Create an element that has the size of its parent and can contain elements in 3D.
 */
export declare const createGroup: (styles?: Partial<CSSStyleDeclaration>) => HTMLDivElement;
export default class Stage {
    node: HTMLElement;
    width: number;
    height: number;
    /**
     * 1 if the next slide comes from the right side, -1 if it comes from the left one.
     */
    sign: 1 | -1;
    items: Record<Side, HTMLElement>;
    /**
     * Where the slides are, relative to the stage.
     */
    rects: Partial<Record<Side, DOMRect>>;
    private pictures;
    /**
     * Constructor.
     *
     * @param view The visible area of the slider.
     * @param items The previous and the next slide.
     * @param sign The direction.
     */
    constructor(view: HTMLElement, items: Record<Side, HTMLElement>, sign: 1 | -1);
    /**
     * Take a picture of a slide. It has to be in the visible area.
     */
    capture(side: Side, view: HTMLElement): void;
    /**
     * Cut a rectangle out of a slide, by default all of it.
     *
     * @param side Which slide.
     * @param area The rectangle in pixels.
     * @param parent Where to put it.
     */
    piece(side: Side, area?: Partial<Area>, parent?: HTMLElement): HTMLDivElement;
    /**
     * Split the stage into rectangles. They overlap a bit, because there would be thin lines
     * between them otherwise.
     */
    grid(columns: number, rows: number): Cell[];
}
export interface Area {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface Cell extends Area {
    column: number;
    row: number;
}
/**
 * Put a shadow on a piece.
 *
 * @return A function to set how dark it is, between 0 and 1.
 */
export declare const shade: (piece: HTMLElement) => (value: number) => void;
/**
 * Start and stop slowly.
 */
export declare const ease: (t: number) => number;
/**
 * The progress of one of many pieces that don't start at the same time.
 *
 * @param progress The progress of the effect.
 * @param order When the piece starts, between 0 (first) and 1 (last).
 * @param overlap The part of the time each piece takes.
 */
export declare const stagger: (progress: number, order: number, overlap?: number) => number;
