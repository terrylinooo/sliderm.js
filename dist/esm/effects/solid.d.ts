import type { Effect } from './stage';
import { type Order } from './order';
type Axis = 'X' | 'Y';
/**
 * The slides are two sides of a cube.
 *
 * @param axis What it turns around: X is horizontal, Y is vertical.
 * @param isInside Whether the camera is in the cube.
 */
export declare const cube: (axis: Axis, isInside?: boolean) => Effect;
/**
 * The slides are the front and the back of a card.
 *
 * @param axis What it turns around: x, y.
 */
export declare const flip: (axis: [number, number]) => Effect;
/**
 * The slides are the pages of an open book, or of a calendar on the wall.
 */
export declare const book: (axis: Axis) => Effect;
/**
 * The previous slide is folded like an accordion, while the next one is unfolded beside it.
 */
export declare const fold: (axis: Axis) => Effect;
/**
 * The slides are cut into long bars that turn one after another.
 */
export declare const blinds: (axis: Axis, count: number) => Effect;
/**
 * The slides are cut into tiles that flip over.
 *
 * @param axis What they turn around.
 * @param order When a tile starts, between 0 and 1.
 */
export declare const mosaic: (axis: [number, number], order: Order) => Effect;
export {};
