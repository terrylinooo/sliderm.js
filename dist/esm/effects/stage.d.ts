/**
 * Where the effects happen: a layer above the slides. It has a stage for each column, or one for
 * the whole row, with copies of the previous and the next slides. The real slides are hidden
 * during that time.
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
/**
 * Create the layer that contains the stages.
 */
export declare const createLayer: (view: HTMLElement) => HTMLDivElement;
/**
 * Get where an element is in the visible area of the slider.
 */
export declare const locate: (item: HTMLElement, view: HTMLElement) => Area;
export default class Stage {
    area: Area;
    sign: 1 | -1;
    node: HTMLElement;
    width: number;
    height: number;
    private pictures;
    /**
     * Constructor.
     *
     * @param area Where the stage is in the visible area of the slider.
     * @param slides The previous and the next slides in that area.
     * @param sign 1 if the next slide comes from the right side, -1 if it comes from the left one.
     * @param radius The round corners that the pictures have there.
     */
    constructor(area: Area, slides: Record<Side, Slide[]>, sign: 1 | -1, radius: string);
    /**
     * Put copies of the slides to where they are.
     */
    private arrange;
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
/**
 * A slide, and where it is in the visible area of the slider.
 */
export interface Slide {
    item: HTMLElement;
    area: Area;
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
