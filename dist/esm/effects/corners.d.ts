import type { Area, Slide } from './stage';
/**
 * The horizontal and the vertical radius of a corner, in pixels.
 */
type Corner = [number, number];
/**
 * A picture in the visible area of the slider. The corners start at the top left one and go
 * clockwise.
 */
export interface Frame {
    area: Area;
    corners: Corner[];
}
/**
 * Check if two areas are at the same place.
 */
export declare const isSame: (a: Area, b: Area) => boolean;
/**
 * Get the round corners of a picture. They can also be those of an element around it.
 */
export declare const getCorners: (image: HTMLElement, item: HTMLElement) => Corner[];
/**
 * Get the picture of a slide and where it is. The slide can have been moved since then.
 */
export declare const getFrame: ({ item, area }: Slide) => Frame | null;
/**
 * Get the corners of an area from the pictures that are in them. A corner isn't round if it
 * isn't for one of the groups, for example if there is a caption below the picture.
 */
export declare const surroundCorners: (area: Area, groups: (Frame | null)[][]) => Corner[];
/**
 * Get where each picture is replaced by one of the same size.
 *
 * @return Null if it isn't like that for all of them.
 */
export declare const findPairs: (from: (Frame | null)[], to: (Frame | null)[]) => Frame[] | null;
/**
 * Write corners as a value of `border-radius`.
 */
export declare const toRadius: (corners: Corner[]) => string;
export declare const isRound: ({ corners }: Frame) => boolean;
/**
 * Write a rectangle with round corners as an SVG path.
 */
export declare const toPath: ({ area, corners }: Frame) => string;
export {};
