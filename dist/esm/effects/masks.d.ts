import { type Effect } from './stage';
export type Point = [x: number, y: number];
/**
 * The outlines. A circle with the radius 1 around the center fits into each of them,
 * so that they cover the whole slide in the end.
 */
export declare const outlines: Record<string, Point[]>;
export declare const star: Effect;
export declare const diamond: Effect;
export declare const hexagon: Effect;
export declare const triangle: Effect;
export declare const flower: Effect;
export declare const gear: Effect;
export declare const heart: Effect;
/** A growing circle, with both slides moving a bit. */
export declare const iris: Effect;
/** The end of an old cartoon. */
export declare const irisClose: Effect;
export declare const corner: Effect;
export declare const eye: Effect;
export declare const barn: Effect;
export declare const wipe: Effect;
export declare const wipeDiagonal: Effect;
export declare const wipeSoft: Effect;
export declare const zigzag: Effect;
export declare const waves: Effect;
export declare const clock: Effect;
export declare const propeller: Effect;
export declare const fan: Effect;
/** Many small holes get larger. */
export declare const dots: Effect;
export declare const stripes: Effect;
