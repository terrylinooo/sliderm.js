import {
  diagonal,
  linear,
  outward,
  random,
  scattered,
  snake,
  spiral,
  split,
  checkered,
  type Order,
} from './order';
import { ease, shade, stagger, type Area, type Cell, type Effect, type Side } from './stage';
import type Stage from './stage';

interface Look {
  transform: string;
  opacity?: number;
  clip?: string;
}

/**
 * Where a piece is while it's on its way.
 *
 * @param t How far it's away from its place in the slide, between 0 and 1.
 * @param cell The piece.
 * @param stage The stage.
 * @param seed A random number of the piece.
 */
type Way = (t: number, cell: Cell, stage: Stage, seed: number) => Look;

interface Options {
  /** The slide that is cut into pieces. The other one is below it. */
  side?: Side;
  /** The number of columns and rows, or only of the rows for squares. */
  size?: [number, number] | number;
  order?: Order;
  /** The part of the time each piece takes. */
  overlap?: number;
  /** A piece is turned around this point. */
  origin?: string;
  isEased?: boolean;
}

/**
 * One of the slides is cut into pieces that go away, or come from somewhere.
 */
const scatter =
  (way: Way, options: Options = {}): Effect =>
  (stage) => {
    const { side = 'from', size = 5, order = diagonal, overlap = 0.5 } = options;
    const { origin = '50% 50%', isEased = true } = options;
    const isFrom = side === 'from';
    const grid = Array.isArray(size)
      ? { columns: size[0], rows: size[1], cells: stage.grid(...size) }
      : split(stage, size);

    stage.piece(isFrom ? 'to' : 'from');
    const pieces = grid.cells.map((cell, index) => {
      const node = stage.piece(side, cell);
      Object.assign(node.style, { transformOrigin: origin, backfaceVisibility: 'visible' });
      return {
        node,
        cell,
        seed: random(index + 3),
        start: order(cell, grid.columns, grid.rows, stage.sign),
      };
    });

    return (progress) => {
      pieces.forEach(({ node, cell, seed, start }) => {
        const own = stagger(progress, start, overlap);
        const t = isEased ? ease(own) : own;
        const look = way(isFrom ? t : 1 - t, cell, stage, seed);
        Object.assign(node.style, {
          transform: look.transform,
          opacity: String(look.opacity ?? 1),
          clipPath: look.clip || 'none',
        });
      });
    };
  };

const isEven = ({ column, row }: Cell) => (column + row) % 2 === 0;

/** The direction from the center of the stage to a piece. */
const away = ({ x, y, width, height }: Area, stage: Stage) => [
  (x + width / 2) / stage.width - 0.5,
  (y + height / 2) / stage.height - 0.5,
];

export const tilesShrink = scatter((t) => ({ transform: `scale(${1 - t})` }), {
  order: scattered,
});

export const tilesSpiral = scatter(
  (t) => ({ transform: `scale(${1 - t}) rotate(${t * 90}deg)`, opacity: 1 - t }),
  { order: spiral, overlap: 0.3 },
);

/** The perspective shows a bit of a tile from the side. */
const edge = (t: number) => Math.min(5 - t * 5, 1);

export const tilesSnake = scatter(
  (t) => ({ transform: `rotateY(${t * 90}deg)`, opacity: edge(t) }),
  {
    order: snake,
    overlap: 0.25,
  },
);

export const checker = scatter((t) => ({ transform: `rotateX(${t * 90}deg)`, opacity: edge(t) }), {
  order: checkered,
  overlap: 0.5,
});

/** The tiles grow as rhombuses. */
export const diamonds = scatter(
  (t) => {
    const size = 100 * (1 - t);
    return {
      transform: 'none',
      clip: `polygon(50% ${50 - size}%, ${50 + size}% 50%, 50% ${50 + size}%, ${50 - size}% 50%)`,
    };
  },
  { side: 'to', order: diagonal },
);

export const bubbles = scatter(
  (t) => ({ transform: 'none', clip: `circle(${(1 - t) * 75}% at 50% 50%)` }),
  { side: 'to', order: outward },
);

export const explode = scatter(
  (t, cell, stage, seed) => {
    const [x, y] = away(cell, stage);
    const turn = `rotate3d(${y}, ${-x}, ${seed - 0.5}, ${t * 400}deg)`;
    return {
      transform: `translate3d(${x * stage.width * t * 1.6}px, ${y * stage.height * t * 1.6}px, ${
        (0.3 + seed * 0.7) * stage.width * t
      }px) ${turn}`,
      opacity: Math.min(3 - t * 3, 1),
    };
  },
  { order: outward, overlap: 0.8 },
);

/** The next slide is put together from pieces in space. */
export const assemble = scatter(
  (t, cell, stage, seed) => {
    const [x, y] = away(cell, stage);
    const distance = -(0.5 + seed) * stage.width * 1.8 * t;
    return {
      transform: `translate3d(${x * stage.width * 2.5 * t}px, ${
        (y * 2 + seed - 0.5) * stage.height * t
      }px, ${distance}px) rotate3d(${seed}, 1, ${1 - seed}, ${t * 300}deg)`,
      opacity: Math.min(2 - t * 2, 1),
    };
  },
  { side: 'to', order: scattered, overlap: 0.7 },
);

/** The tiles are sucked into a hole. */
export const vortex = scatter(
  (t, cell, stage) => {
    const [x, y] = away(cell, stage);
    const angle = t * 3.5 * stage.sign;
    const [left, top] = [x * stage.width, y * stage.height];
    const rest = 1 - t;
    const toX = (left * Math.cos(angle) - top * Math.sin(angle)) * rest - left;
    const toY = (left * Math.sin(angle) + top * Math.cos(angle)) * rest - top;
    return { transform: `translate(${toX}px, ${toY}px) rotate(${angle}rad) scale(${rest})` };
  },
  { order: (...args) => 1 - outward(...args), overlap: 0.75 },
);

/** The tiles lose their hold and fall down. */
export const crumble = scatter(
  (t, cell, stage, seed) => ({
    transform: `translateY(${t * t * stage.height * 1.3}px) rotate(${(seed - 0.5) * 160 * t}deg)`,
  }),
  {
    order: (cell, columns, rows, sign) =>
      (1 - cell.row / (rows - 1)) * 0.7 + scattered(cell, columns, rows, sign) * 0.3,
    overlap: 0.45,
    isEased: false,
  },
);

/** The next slide is built like a wall. */
export const bricks = scatter(
  (t, _, stage) => ({ transform: `translateY(${-t * stage.height * 1.2}px)` }),
  {
    side: 'to',
    size: [8, 6],
    order: (cell, columns, rows, sign) =>
      ((rows - 1 - cell.row) * columns + linear(cell, columns, rows, sign) * (columns - 1)) /
      (columns * rows - 1),
    overlap: 0.25,
  },
);

/** The columns go up and down alternately. */
export const comb = scatter(
  (t, cell, stage) => ({ transform: `translateY(${(isEven(cell) ? -t : t) * stage.height}px)` }),
  { size: [10, 1], order: () => 0, overlap: 1 },
);

export const combWide = scatter(
  (t, cell, stage) => ({ transform: `translateX(${(isEven(cell) ? -t : t) * stage.width}px)` }),
  { size: [1, 7], order: () => 0, overlap: 1 },
);

/** The columns of the next slide come down one after another. */
export const curtain = scatter(
  (t, _, stage) => ({ transform: `translateY(${-t * stage.height}px)` }),
  { side: 'to', size: [12, 1], order: linear },
);

export const stairs = scatter(
  (t, _, stage) => ({ transform: `translateX(${t * stage.sign * stage.width}px)` }),
  { side: 'to', size: [1, 8], order: linear },
);

export const strips = scatter((t) => ({ transform: `scaleX(${1 - t})` }), {
  size: [12, 1],
  order: linear,
  origin: '0 50%',
});

export const louver = scatter((t) => ({ transform: `scaleY(${1 - t})` }), {
  size: [1, 9],
  order: () => 0,
  overlap: 1,
  origin: '50% 0',
});

/** The previous slide goes through a shredder. */
export const shred = scatter(
  (t, _, stage, seed) => ({
    transform: `translate3d(${(seed - 0.5) * 60 * t}px, ${t * stage.height * 1.25}px, ${
      seed * 120 * t
    }px) rotateY(${(seed - 0.5) * 240 * t}deg) rotateZ(${(seed - 0.5) * 12 * t}deg)`,
  }),
  { size: [22, 1], order: scattered, overlap: 0.75 },
);

/** The columns tip over like dominoes. */
export const dominoes = scatter(
  (t, _, stage) => ({
    transform: `rotateY(${-90 * stage.sign * t}deg) translateZ(${t * 40}px)`,
    opacity: Math.min(4 - t * 4, 1),
  }),
  { size: [10, 1], order: linear, overlap: 0.4, origin: '0 50%' },
);

/** The four quarters go to the corners. */
export const quarters = scatter(
  (t, cell, stage) => {
    const [x, y] = away(cell, stage).map(Math.sign);
    return {
      transform: `translate(${x * t * 55}%, ${y * t * 55}%) translate(${
        x * t * stage.width * 0.25
      }px, ${y * t * stage.height * 0.25}px) rotate(${x * y * t * 35}deg)`,
    };
  },
  { size: [2, 2], order: () => 0, overlap: 1 },
);

/**
 * Two halves of a slide open or close.
 */
const halves =
  (side: Side, isWide: boolean, way: (t: number, direction: 1 | -1) => string): Effect =>
  (stage) => {
    const isFrom = side === 'from';
    const below = stage.piece(isFrom ? 'to' : 'from');
    const shadeBelow = shade(below);
    const nodes = (isWide ? stage.grid(2, 1) : stage.grid(1, 2)).map((cell, index) => {
      const node = stage.piece(side, cell);
      const outer = index === 0 ? '0' : '100%';
      node.style.transformOrigin = isWide ? `${outer} 50%` : `50% ${outer}`;
      return node;
    });
    return (progress) => {
      const t = ease(progress);
      const open = isFrom ? t : 1 - t;
      nodes.forEach((node, index) => {
        node.style.transform = way(open, index === 0 ? -1 : 1);
      });
      below.style.transform = `scale(${0.85 + open * 0.15})`;
      shadeBelow((1 - open) * 0.6);
    };
  };

export const splitWide = halves('from', true, (t, side) => `translateX(${t * side * 100}%)`);
export const splitUp = halves('from', false, (t, side) => `translateY(${t * side * 100}%)`);
export const doors = halves('from', true, (t, side) => `rotateY(${t * side * 95}deg)`);
export const doorsClose = halves('to', true, (t, side) => `rotateY(${t * side * 95}deg)`);
export const hatch = halves('from', false, (t, side) => `rotateX(${-t * side * 95}deg)`);

type Point = [x: number, y: number];

/**
 * The previous slide breaks like glass, and the pieces fall down.
 */
export const shatter: Effect = (stage) => {
  const { width, height } = stage;
  const [columns, rows] = [8, 5];
  const corner = (column: number, row: number): Point => {
    const seed = row * (columns + 1) + column + 1;
    const shift = (index: number, count: number, value: number) =>
      index === 0 || index === count ? index / count : (index + (value - 0.5) * 0.75) / count;
    return [
      shift(column, columns, random(seed)) * width,
      shift(row, rows, random(seed + 0.5)) * height,
    ];
  };

  stage.piece('to');
  const triangles = stage.grid(columns, rows).flatMap(({ column, row }) => {
    const [a, b] = [corner(column, row), corner(column + 1, row)];
    const [c, d] = [corner(column, row + 1), corner(column + 1, row + 1)];
    return (column + row) % 2 ? [[a, b, c], [b, c, d]] : [[a, b, d], [a, c, d]]; // prettier-ignore
  });
  const shards = triangles.map((points, index) => {
    const center = [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / 3);
    // A bit larger, so that there are no lines between them.
    const corners = points.map((point) =>
      point.map((value, axis) => value + Math.sign(value - center[axis])),
    );
    const [xs, ys] = [0, 1].map((axis) => corners.map((point) => point[axis]));
    const [x, y] = [Math.min(...xs), Math.min(...ys)];
    const area = { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
    const node = stage.piece('from', area);
    const path = corners.map((point) => `${point[0] - x}px ${point[1] - y}px`).join(', ');
    Object.assign(node.style, {
      clipPath: `polygon(${path})`,
      transformOrigin: `${center[0] - x}px ${center[1] - y}px`,
      backfaceVisibility: 'visible',
    });
    const way = [center[0] / width - 0.5, center[1] / height - 0.5];
    return { node, way, start: Math.hypot(...way) / 0.71, spin: random(index + 7) - 0.5 };
  });

  return (progress) => {
    shards.forEach(({ node, way, start, spin }) => {
      const t = stagger(progress, start, 0.7);
      const x = way[0] * width * 0.9 * t;
      const y = (way[1] * 0.6 * t + 1.1 * t * t) * height;
      const z = (0.35 + spin * 0.4) * width * t;
      const turn = `rotate3d(${way[1] + spin}, ${spin - way[0]}, ${spin}, ${t * 260}deg)`;
      node.style.transform = `translate3d(${x}px, ${y}px, ${z}px) ${turn}`;
      node.style.opacity = String(Math.min((1 - t) * 4, 1));
    });
  };
};
