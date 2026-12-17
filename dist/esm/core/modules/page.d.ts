import type Sliderm from '../../sliderm';
import type { Direction } from '../../types';
/**
 * Calculate the page numbers, and where the pages are in the slider container.
 *
 * A cell is the room for one item. The cells are counted from the first child of the slider
 * container, which is a cloned item if the slider has them.
 */
export default class Page {
    private sliderm;
    /**
     * Constructor.
     *
     * @param sliderm The Sliderm instacne.
     */
    constructor(sliderm: Sliderm);
    /**
     * Calculate what the pagination number will be.
     *
     * @param direction The page, or one page forward or back.
     * @param isReposition Whether to start over after the last page.
     * @return The result pagination number. NaN if the first argument is invalid.
     */
    calculate(direction: Direction, isReposition?: boolean): number;
    /**
     * Calculate the maximum page number.
     */
    maximum(): number;
    /**
     * Check if there are too few items to slide.
     */
    isStatic(): boolean;
    /**
     * Check if the slider starts over after the last page.
     */
    isLoop(): boolean;
    /**
     * Check if the items are cloned to both sides.
     */
    hasClones(): boolean;
    /**
     * Check if the slider can go to a page. With the option loop, that includes the cloned pages
     * right before the first one and right after the last one.
     *
     * @param position The page number.
     */
    isReachable(position: number): boolean;
    /**
     * Get the original page of a cloned one.
     *
     * @param position A reachable page number.
     */
    normalize(position: number): number;
    /**
     * The number of the cloned items on each side.
     */
    cloneCount(): number;
    /**
     * The number of items to move per page.
     */
    unit(): number;
    /**
     * The index of the first item of the current page.
     */
    first(): number;
    /**
     * Check if an item is in the visible area on the current page.
     *
     * @param index The index of the item.
     */
    isVisible(index: number): boolean;
    /**
     * The page to display an item. If possible, it's the first one on that page.
     *
     * @param index The index of the item.
     */
    pageOf(index: number): number;
    /**
     * The cell of the first item, which is the number of cloned items before it.
     */
    offset(): number;
    /**
     * The first cell of a page.
     *
     * @param position The page number.
     */
    cell(position: number): number;
    /**
     * The width of a cell.
     *
     * @return In percent of the content width of the slider container.
     */
    cellWidth(): number;
    /**
     * How far the slider container has to be moved to display a cell.
     *
     * The result is relative to the width of the container, so it is still right after
     * the container has been resized. The percentage of a transform includes the padding
     * and the border.
     *
     * @param cell The cell number, can be a fraction.
     */
    axis(cell: number): string;
}
