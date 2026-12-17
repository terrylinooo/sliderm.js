import { findImage } from './picture';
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

const sides = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'] as const;

const isNear = (a: number, b: number) => Math.abs(a - b) <= 1;

/**
 * Check if two areas are at the same place.
 */
export const isSame = (a: Area, b: Area) =>
  isNear(a.x, b.x) && isNear(a.y, b.y) && isNear(a.width, b.width) && isNear(a.height, b.height);

/**
 * Get the corners of an element from its `border-radius`.
 */
const readCorners = (node: HTMLElement, { width, height }: DOMRect): Corner[] => {
  const style = window.getComputedStyle(node);
  const corners = sides.map((side): Corner => {
    const values = style[`border${side}Radius`].split(' ');
    const [x, y] = [values[0], values[1] || values[0]].map((value, index) => {
      const size = Number.parseFloat(value) || 0;
      return value.endsWith('%') ? (size / 100) * [width, height][index] : size;
    });
    return [x, y];
  });
  // Browsers make corners smaller if there isn't enough space for them.
  const [a, b, c, d] = corners;
  const scale = Math.min(
    1,
    ...[
      [width, a[0] + b[0]],
      [width, c[0] + d[0]],
      [height, a[1] + d[1]],
      [height, b[1] + c[1]],
    ].map(([size, sum]) => (sum > 0 ? size / sum : 1)),
  );
  return corners.map(([x, y]) => [x * scale, y * scale]);
};

/**
 * Get the round corners of a picture. They can also be those of an element around it.
 */
export const getCorners = (image: HTMLElement, item: HTMLElement): Corner[] => {
  const rect = image.getBoundingClientRect();
  let corners = readCorners(image, rect);
  let node = image;
  while (node !== item) {
    node = node.parentElement as HTMLElement;
    const around = node.getBoundingClientRect();
    if (!isSame(around, rect)) {
      break;
    }
    if (window.getComputedStyle(node).overflow !== 'visible') {
      const others = readCorners(node, around);
      corners = corners.map(([x, y], index) => [
        Math.max(x, others[index][0]),
        Math.max(y, others[index][1]),
      ]);
    }
  }
  return corners;
};

/**
 * Get the picture of a slide and where it is. The slide can have been moved since then.
 */
export const getFrame = ({ item, area }: Slide): Frame | null => {
  const image = findImage(item);
  if (!image) {
    return null;
  }
  const [inner, outer] = [image, item].map((node) => node.getBoundingClientRect());
  return {
    area: {
      x: area.x + inner.left - outer.left,
      y: area.y + inner.top - outer.top,
      width: inner.width,
      height: inner.height,
    },
    corners: getCorners(image, item),
  };
};

/**
 * Get the corners of an area from the pictures that are in them. A corner isn't round if it
 * isn't for one of the groups, for example if there is a caption below the picture.
 */
export const surroundCorners = (area: Area, groups: (Frame | null)[][]): Corner[] =>
  sides.map((side, index) => {
    const [isRight, isBottom] = [side.endsWith('Right'), side.startsWith('Bottom')];
    const found = groups.map((frames) => {
      const frame = frames.find(
        (one) =>
          one &&
          isNear(
            one.area.x + (isRight ? one.area.width : 0),
            area.x + (isRight ? area.width : 0),
          ) &&
          isNear(
            one.area.y + (isBottom ? one.area.height : 0),
            area.y + (isBottom ? area.height : 0),
          ),
      );
      return frame ? frame.corners[index] : [0, 0];
    });
    return [Math.min(...found.map(([x]) => x)), Math.min(...found.map(([, y]) => y))];
  });

/**
 * Get where each picture is replaced by one of the same size.
 *
 * @return Null if it isn't like that for all of them.
 */
export const findPairs = (from: (Frame | null)[], to: (Frame | null)[]): Frame[] | null => {
  const pairs = from.map((a, index) => {
    const b = to[index];
    return a && b && isSame(a.area, b.area)
      ? { area: a.area, corners: surroundCorners(a.area, [[a], [b]]) }
      : null;
  });
  return from.length === to.length && pairs.every((pair) => pair) ? (pairs as Frame[]) : null;
};

/**
 * Write corners as a value of `border-radius`.
 */
export const toRadius = (corners: Corner[]) =>
  [0, 1].map((axis) => corners.map((corner) => `${corner[axis]}px`).join(' ')).join(' / ');

export const isRound = ({ corners }: Frame) => corners.some(([x, y]) => x > 0 && y > 0);

/**
 * Write a rectangle with round corners as an SVG path.
 */
export const toPath = ({ area, corners }: Frame) => {
  const { x, y, width, height } = area;
  const [a, b, c, d] = corners;
  const [right, bottom] = [x + width, y + height];
  return [
    `M${x + a[0]} ${y}`,
    `H${right - b[0]}`,
    `A${b.join(' ')} 0 0 1 ${right} ${y + b[1]}`,
    `V${bottom - c[1]}`,
    `A${c.join(' ')} 0 0 1 ${right - c[0]} ${bottom}`,
    `H${x + d[0]}`,
    `A${d.join(' ')} 0 0 1 ${x} ${bottom - d[1]}`,
    `V${y + a[1]}`,
    `A${a.join(' ')} 0 0 1 ${x + a[0]} ${y}Z`,
  ].join('');
};
