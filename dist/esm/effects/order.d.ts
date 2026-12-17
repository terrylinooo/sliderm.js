import type Stage from './stage';
import type { Cell } from './stage';
/**
 * When a piece starts, between 0 (first) and 1 (last).
 */
export type Order = (cell: Cell, columns: number, rows: number, sign: 1 | -1) => number;
/**
 * Always the same numbers, so that an effect looks the same every time.
 */
export declare const random: (seed: number) => number;
export declare const diagonal: Order;
export declare const linear: Order;
export declare const scattered: Order;
export declare const outward: Order;
export declare const checkered: Order;
/**
 * Line by line, there and back again.
 */
export declare const snake: Order;
/**
 * From the outer ring to the center.
 */
export declare const spiral: Order;
/**
 * Cut the stage into tiles that are nearly squares.
 */
export declare const split: (stage: Stage, rows?: number) => {
    columns: number;
    rows: number;
    cells: Cell[];
};
