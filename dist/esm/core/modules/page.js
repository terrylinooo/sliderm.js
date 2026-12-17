import { noItem } from '../selector';
/**
 * Calculate the page numbers, and where the pages are in the slider container.
 *
 * A cell is the room for one item. The cells are counted from the first child of the slider
 * container, which is a cloned item if the slider has them.
 */
export default class Page {
    /**
     * Constructor.
     *
     * @param sliderm The Sliderm instacne.
     */
    constructor(sliderm) {
        this.sliderm = sliderm;
    }
    /**
     * Calculate what the pagination number will be.
     *
     * @param direction The page, or one page forward or back.
     * @param isReposition Whether to start over after the last page.
     * @return The result pagination number. NaN if the first argument is invalid.
     */
    calculate(direction, isReposition = false) {
        const isGrouping = this.sliderm.getOption('grouping');
        const unitCount = isGrouping ? this.sliderm.getGroupCount() : this.sliderm.getItemCount();
        const position = this.sliderm.getPosition();
        if (direction === '>') {
            return position + 1 > unitCount && isReposition ? 1 : position + 1;
        }
        if (direction === '<') {
            return position - 1 <= 0 && isReposition ? unitCount : position - 1;
        }
        return Number.parseFloat(String(direction));
    }
    /**
     * Calculate the maximum page number.
     */
    maximum() {
        const itemCount = this.sliderm.getItemCount();
        if (this.isStatic()) {
            return Math.min(itemCount, 1);
        }
        if (this.sliderm.getOption('grouping')) {
            return this.sliderm.getGroupCount();
        }
        if (this.hasClones()) {
            return itemCount;
        }
        return Math.ceil(itemCount - this.sliderm.getOption('columns')) + 1;
    }
    /**
     * Check if there are too few items to slide.
     */
    isStatic() {
        const itemCount = this.sliderm.getItemCount();
        return (itemCount <= 1 ||
            itemCount < this.sliderm.getOption('columns') ||
            (Boolean(this.sliderm.getOption('grouping')) && this.sliderm.getGroupCount() <= 1));
    }
    /**
     * Check if the slider starts over after the last page.
     */
    isLoop() {
        return Boolean(this.sliderm.getOption('loop')) && !this.isStatic();
    }
    /**
     * Check if the items are cloned to both sides.
     */
    hasClones() {
        const isClone = this.sliderm.getOption('loop') || this.sliderm.getOption('preview');
        return Boolean(isClone) && !this.isStatic();
    }
    /**
     * Check if the slider can go to a page. With the option loop, that includes the cloned pages
     * right before the first one and right after the last one.
     *
     * @param position The page number.
     */
    isReachable(position) {
        const extra = this.isLoop() ? 1 : 0;
        return (Number.isInteger(position) && position >= 1 - extra && position <= this.maximum() + extra);
    }
    /**
     * Get the original page of a cloned one.
     *
     * @param position A reachable page number.
     */
    normalize(position) {
        const maximum = this.maximum();
        return ((position - 1 + maximum) % maximum) + 1;
    }
    /**
     * The number of the cloned items on each side.
     */
    cloneCount() {
        if (!this.hasClones()) {
            return 0;
        }
        // One more for the edge that is visible while a cloned page is displayed.
        const edge = this.sliderm.getOption('preview') ? 1 : 0;
        return Math.ceil(this.sliderm.getOption('columns')) + edge;
    }
    /**
     * The number of items to move per page.
     */
    unit() {
        return this.sliderm.getOption('grouping') ? this.sliderm.getOption('columns') : 1;
    }
    /**
     * The index of the first item of the current page.
     */
    first() {
        return (this.sliderm.getPosition() - 1) * this.unit();
    }
    /**
     * Check if an item is in the visible area on the current page.
     *
     * @param index The index of the item.
     */
    isVisible(index) {
        return index >= this.first() && index < this.first() + this.sliderm.getOption('columns');
    }
    /**
     * The page to display an item. If possible, it's the first one on that page.
     *
     * @param index The index of the item.
     */
    pageOf(index) {
        const position = Math.floor(index / this.unit()) + 1;
        return Math.max(Math.min(position, this.maximum()), 1);
    }
    /**
     * The cell of the first item, which is the number of cloned items before it.
     */
    offset() {
        const cells = Array.from(this.sliderm.slider.children).filter((node) => !node.matches(noItem));
        return Math.max(cells.indexOf(this.sliderm.getItems()[0]), 0);
    }
    /**
     * The first cell of a page.
     *
     * @param position The page number.
     */
    cell(position) {
        return this.offset() + (position - 1) * this.unit();
    }
    /**
     * The width of a cell.
     *
     * @return In percent of the content width of the slider container.
     */
    cellWidth() {
        return 100 / this.sliderm.getOption('columns');
    }
    /**
     * How far the slider container has to be moved to display a cell.
     *
     * The result is relative to the width of the container, so it is still right after
     * the container has been resized. The percentage of a transform includes the padding
     * and the border.
     *
     * @param cell The cell number, can be a fraction.
     */
    axis(cell) {
        const style = window.getComputedStyle(this.sliderm.slider);
        const padding = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth']
            .map((name) => Number.parseFloat(style[name]) || 0)
            .reduce((sum, width) => sum + width, 0);
        const percent = cell * this.cellWidth() * (style.direction === 'rtl' ? 1 : -1);
        return `calc(${percent.toFixed(4)}% + ${((-percent / 100) * padding).toFixed(4)}px)`;
    }
}
