/**
 * Create an element with inline styles.
 */
export const create = (styles = {}) => {
    const node = document.createElement('div');
    Object.assign(node.style, { position: 'absolute', left: '0', top: '0' }, styles);
    return node;
};
/**
 * Create an element that has the size of its parent and can contain elements in 3D.
 */
export const createGroup = (styles = {}) => create({ width: '100%', height: '100%', transformStyle: 'preserve-3d', ...styles });
/**
 * Copy a slide without what must be unique in a document, or would play or submit something.
 */
const copySlide = (item) => {
    const node = item.cloneNode(true);
    [node, ...node.querySelectorAll('*')].forEach((element) => {
        element.removeAttribute('id');
        element.removeAttribute('name');
        element.removeAttribute('autoplay');
    });
    return node;
};
/**
 * Create the layer that contains the stages.
 */
export const createLayer = (view) => {
    const layer = create({
        width: `${view.clientWidth}px`,
        height: `${view.clientHeight}px`,
        overflow: 'hidden',
        pointerEvents: 'none',
    });
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;
    return layer;
};
/**
 * Get where an element is in the visible area of the slider.
 */
export const locate = (item, view) => {
    const { left, top } = view.getBoundingClientRect();
    const { left: x, top: y, width, height } = item.getBoundingClientRect();
    return { x: x - left - view.clientLeft, y: y - top - view.clientTop, width, height };
};
export default class Stage {
    /**
     * Constructor.
     *
     * @param area Where the stage is in the visible area of the slider.
     * @param slides The previous and the next slides in that area.
     * @param sign 1 if the next slide comes from the right side, -1 if it comes from the left one.
     * @param radius The round corners that the pictures have there.
     */
    constructor(area, slides, sign, radius) {
        this.area = area;
        this.sign = sign;
        this.width = area.width;
        this.height = area.height;
        this.node = create({
            left: `${area.x}px`,
            top: `${area.y}px`,
            width: `${this.width}px`,
            height: `${this.height}px`,
            overflow: 'hidden',
            borderRadius: radius,
            perspective: `${Math.round(this.width * 1.5)}px`,
        });
        this.pictures = { from: this.arrange(slides.from), to: this.arrange(slides.to) };
    }
    /**
     * Put copies of the slides to where they are.
     */
    arrange(slides) {
        const picture = create({ width: `${this.width}px`, height: `${this.height}px` });
        slides.forEach(({ item, area }) => {
            const copy = copySlide(item);
            Object.assign(copy.style, {
                position: 'absolute',
                left: `${area.x - this.area.x}px`,
                top: `${area.y - this.area.y}px`,
                width: `${area.width}px`,
                height: `${area.height}px`,
                margin: '0',
            });
            picture.append(copy);
        });
        return picture;
    }
    /**
     * Cut a rectangle out of a slide, by default all of it.
     *
     * @param side Which slide.
     * @param area The rectangle in pixels.
     * @param parent Where to put it.
     */
    piece(side, area = {}, parent = this.node) {
        const { x = 0, y = 0, width = this.width, height = this.height } = area;
        const node = create({
            left: `${x}px`,
            top: `${y}px`,
            width: `${width}px`,
            height: `${height}px`,
            overflow: 'hidden',
            backfaceVisibility: 'hidden',
        });
        const picture = this.pictures[side].cloneNode(true);
        Object.assign(picture.style, { left: `${-x}px`, top: `${-y}px` });
        node.append(picture);
        parent.append(node);
        return node;
    }
    /**
     * Split the stage into rectangles. They overlap a bit, because there would be thin lines
     * between them otherwise.
     */
    grid(columns, rows) {
        const line = (index, count, size) => Math.round((index * size) / count);
        return Array.from({ length: columns * rows }, (_, index) => {
            const [column, row] = [index % columns, Math.floor(index / columns)];
            const [x, y] = [line(column, columns, this.width), line(row, rows, this.height)];
            const width = line(column + 1, columns, this.width) - x + (column + 1 < columns ? 1 : 0);
            const height = line(row + 1, rows, this.height) - y + (row + 1 < rows ? 1 : 0);
            return { x, y, width, height, column, row };
        });
    }
}
/**
 * Put a shadow on a piece.
 *
 * @return A function to set how dark it is, between 0 and 1.
 */
export const shade = (piece) => {
    const shadow = create({ width: '100%', height: '100%', background: '#000', opacity: '0' });
    piece.append(shadow);
    return (value) => {
        shadow.style.opacity = String(value);
    };
};
/**
 * Start and stop slowly.
 */
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
/**
 * The progress of one of many pieces that don't start at the same time.
 *
 * @param progress The progress of the effect.
 * @param order When the piece starts, between 0 (first) and 1 (last).
 * @param overlap The part of the time each piece takes.
 */
export const stagger = (progress, order, overlap = 0.5) => Math.min(Math.max((progress - order * (1 - overlap)) / overlap, 0), 1);
