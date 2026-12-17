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
export const create = (styles: Partial<CSSStyleDeclaration> = {}) => {
  const node = document.createElement('div');
  Object.assign(node.style, { position: 'absolute', left: '0', top: '0' }, styles);
  return node;
};

/**
 * Create an element that has the size of its parent and can contain elements in 3D.
 */
export const createGroup = (styles: Partial<CSSStyleDeclaration> = {}) =>
  create({ width: '100%', height: '100%', transformStyle: 'preserve-3d', ...styles });

/**
 * Copy a slide without what must be unique in a document, or would play or submit something.
 */
const copySlide = (item: HTMLElement) => {
  const node = item.cloneNode(true) as HTMLElement;
  [node, ...node.querySelectorAll<HTMLElement>('*')].forEach((element) => {
    element.removeAttribute('id');
    element.removeAttribute('name');
    element.removeAttribute('autoplay');
  });
  return node;
};

/**
 * Create the layer that contains the stages.
 */
export const createLayer = (view: HTMLElement) => {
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
export const locate = (item: HTMLElement, view: HTMLElement): Area => {
  const { left, top } = view.getBoundingClientRect();
  const { left: x, top: y, width, height } = item.getBoundingClientRect();
  return { x: x - left - view.clientLeft, y: y - top - view.clientTop, width, height };
};

export default class Stage {
  node: HTMLElement;

  width: number;

  height: number;

  private pictures: Record<Side, HTMLElement>;

  /**
   * Constructor.
   *
   * @param area Where the stage is in the visible area of the slider.
   * @param slides The previous and the next slides in that area.
   * @param sign 1 if the next slide comes from the right side, -1 if it comes from the left one.
   * @param radius The round corners that the pictures have there.
   */
  constructor(
    public area: Area,
    slides: Record<Side, Slide[]>,
    public sign: 1 | -1,
    radius: string,
  ) {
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
  private arrange(slides: Slide[]) {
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
  piece(side: Side, area: Partial<Area> = {}, parent: HTMLElement = this.node) {
    const { x = 0, y = 0, width = this.width, height = this.height } = area;
    const node = create({
      left: `${x}px`,
      top: `${y}px`,
      width: `${width}px`,
      height: `${height}px`,
      overflow: 'hidden',
      backfaceVisibility: 'hidden',
    });
    const picture = this.pictures[side].cloneNode(true) as HTMLElement;
    Object.assign(picture.style, { left: `${-x}px`, top: `${-y}px` });
    node.append(picture);
    parent.append(node);
    return node;
  }

  /**
   * Split the stage into rectangles. They overlap a bit, because there would be thin lines
   * between them otherwise.
   */
  grid(columns: number, rows: number): Cell[] {
    const line = (index: number, count: number, size: number) => Math.round((index * size) / count);
    return Array.from({ length: columns * rows }, (_, index) => {
      const [column, row] = [index % columns, Math.floor(index / columns)];
      const [x, y] = [line(column, columns, this.width), line(row, rows, this.height)];
      const width = line(column + 1, columns, this.width) - x + (column + 1 < columns ? 1 : 0);
      const height = line(row + 1, rows, this.height) - y + (row + 1 < rows ? 1 : 0);
      return { x, y, width, height, column, row };
    });
  }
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
export const shade = (piece: HTMLElement) => {
  const shadow = create({ width: '100%', height: '100%', background: '#000', opacity: '0' });
  piece.append(shadow);
  return (value: number) => {
    shadow.style.opacity = String(value);
  };
};

/**
 * Start and stop slowly.
 */
export const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/**
 * The progress of one of many pieces that don't start at the same time.
 *
 * @param progress The progress of the effect.
 * @param order When the piece starts, between 0 (first) and 1 (last).
 * @param overlap The part of the time each piece takes.
 */
export const stagger = (progress: number, order: number, overlap = 0.5) =>
  Math.min(Math.max((progress - order * (1 - overlap)) / overlap, 0), 1);
