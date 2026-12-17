import { ease, type Effect } from './stage';

export type Point = [x: number, y: number];

type Styles = Partial<Record<'clipPath' | 'maskImage' | 'maskSize', string>>;

interface Frame {
  width: number;
  height: number;
  /** Half of the diagonal. */
  radius: number;
  sign: 1 | -1;
}

/**
 * The next slide appears in a growing shape.
 */
const reveal =
  (styles: (t: number, frame: Frame) => Styles): Effect =>
  (stage) => {
    const { width, height, sign } = stage;
    const frame = { width, height, sign, radius: Math.hypot(width, height) / 2 };
    stage.piece('from');
    const to = stage.piece('to');
    return (progress) => {
      const look = styles(ease(progress), frame);
      Object.assign(to.style, look);
      to.style.setProperty('-webkit-mask-image', look.maskImage || 'none');
      to.style.setProperty('-webkit-mask-size', look.maskSize || 'auto');
    };
  };

const toPath = (points: Point[]) =>
  `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;

/**
 * Draw around a center.
 *
 * @param count The number of points.
 * @param radiusOf The distance of a point from the center, for its angle from the top.
 */
const around = (count: number, radiusOf: (angle: number, index: number) => number): Point[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const radius = radiusOf(angle, index);
    return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
  });

/**
 * The outlines. A circle with the radius 1 around the center fits into each of them,
 * so that they cover the whole slide in the end.
 */
export const outlines: Record<string, Point[]> = {
  star: around(10, (_, index) => (index % 2 ? 1.25 : 2.9)),
  diamond: around(4, () => 1.45),
  hexagon: around(6, () => 1.2),
  triangle: around(3, () => 2.05),
  flower: around(120, (angle) => 1.35 + 0.33 * Math.cos(angle * 6)),
  gear: around(48, (_, index) => (index % 4 < 2 ? 1.5 : 1.1)),
  heart: Array.from({ length: 80 }, (_, index): Point => {
    const angle = (index / 80) * Math.PI * 2;
    const x = 16 * Math.sin(angle) ** 3;
    const y =
      13 * Math.cos(angle) -
      5 * Math.cos(2 * angle) -
      2 * Math.cos(3 * angle) -
      Math.cos(4 * angle);
    return [x / 6, -(y + 3) / 6];
  }),
};

const shape = (name: string, turn = 0) =>
  reveal((t, { width, height, radius }) => {
    const size = radius * t * 1.02;
    const angle = (1 - t) * turn;
    const [cos, sin] = [Math.cos(angle) * size, Math.sin(angle) * size];
    const points = outlines[name].map(
      ([x, y]): Point => [width / 2 + x * cos - y * sin, height / 2 + x * sin + y * cos],
    );
    return { clipPath: toPath(points) };
  });

export const star = shape('star', 2.5);
export const diamond = shape('diamond');
export const hexagon = shape('hexagon', 1);
export const triangle = shape('triangle', -2);
export const flower = shape('flower', 1.5);
export const gear = shape('gear', 3);
export const heart = shape('heart');

/** A growing circle, with both slides moving a bit. */
export const iris: Effect = (stage) => {
  const from = stage.piece('from');
  const to = stage.piece('to');
  const radius = Math.hypot(stage.width, stage.height) / 2;
  return (progress) => {
    const t = ease(progress);
    const scale = 1.25 - t * 0.25;
    from.style.transform = `scale(${1 + t * 0.15})`;
    to.style.transform = `scale(${scale})`;
    // The circle is scaled with the slide.
    to.style.clipPath = `circle(${(radius * t) / scale}px)`;
  };
};

/** The end of an old cartoon. */
export const irisClose: Effect = (stage) => {
  stage.piece('to');
  const from = stage.piece('from');
  const radius = Math.hypot(stage.width, stage.height) / 2;
  return (progress) => {
    from.style.clipPath = `circle(${radius * (1 - ease(progress))}px)`;
  };
};

export const corner = reveal((t, { radius, sign }) => ({
  clipPath: `circle(${radius * 2 * t}px at ${sign > 0 ? '100%' : '0'} 100%)`,
}));

export const eye = reveal((t, { width }) => ({
  clipPath: `ellipse(${width * 0.75}px ${t * 75}% at 50% 50%)`,
}));

export const barn = reveal((t) => ({ clipPath: `inset(0 ${50 - t * 50}%)` }));

export const wipe = reveal((t, { sign }) => ({
  clipPath: sign > 0 ? `inset(0 0 0 ${100 - t * 100}%)` : `inset(0 ${100 - t * 100}% 0 0)`,
}));

export const wipeDiagonal = reveal((t, { width, height, sign }) => {
  const edge = (width + height) * t;
  const points: Point[] = [[0, 0], [edge, 0], [0, edge]]; // prettier-ignore
  return { clipPath: toPath(points.map(([x, y]) => (sign > 0 ? [width - x, y] : [x, y]))) };
});

export const wipeSoft = reveal((t, { sign }) => {
  const edge = t * 140 - 40;
  const side = sign > 0 ? 'left' : 'right';
  return { maskImage: `linear-gradient(to ${side}, #000 ${edge}%, transparent ${edge + 40}%)` };
});

/**
 * The edge of the next slide isn't straight.
 *
 * @param size How far it goes to the side, in pixels.
 * @param edge The shape, between -1 and 1.
 */
const wipeShaped = (size: number, edge: (y: number, t: number) => number) =>
  reveal((t, { width, height, sign }) => {
    const steps = 96;
    const middle = t * (width + size * 2) - size;
    const line = Array.from({ length: steps + 1 }, (_, index): Point => {
      const y = index / steps;
      return [middle + edge(y, t) * size, y * height];
    });
    const points: Point[] = [[-size * 2, 0], ...line, [-size * 2, height]];
    return { clipPath: toPath(points.map(([x, y]) => [sign > 0 ? width - x : x, y])) };
  });

export const zigzag = wipeShaped(36, (y) => Math.abs(((y * 8) % 1) * 2 - 1) * 2 - 1);
export const waves = wipeShaped(46, (y, t) => Math.sin(y * 12 + t * 14));

const conic = (stops: (angle: number) => string, position = '50% 50%', start = '0deg') =>
  reveal((t) => ({
    maskImage: `conic-gradient(from ${start} at ${position}, ${stops(t * 360)})`,
  }));

export const clock = conic((angle) => `#000 ${angle}deg, transparent ${angle + 0.2}deg`);

export const propeller = conic((angle) =>
  [0, 1, 2]
    .map((blade) => {
      const [start, end] = [blade * 120, blade * 120 + angle / 3];
      return `#000 ${start}deg ${end}deg, transparent ${end + 0.2}deg ${start + 120}deg`;
    })
    .join(', '),
);

export const fan = conic(
  (angle) => {
    const half = angle / 4;
    return `transparent ${90 - half}deg, #000 ${90.2 - half}deg ${90 + half}deg, transparent ${
      90.2 + half
    }deg`;
  },
  '50% 100%',
  '-90deg',
);

/** Many small holes get larger. */
export const dots = reveal((t) => ({
  maskImage: `radial-gradient(circle, #000 ${t * 101}%, transparent ${t * 101 + 1}%)`,
  maskSize: '44px 44px',
}));

export const stripes = reveal((t, { sign }) => ({
  maskImage: `linear-gradient(${sign * 45}deg, #000 ${t * 25}%, transparent ${
    t * 25
  }% 25%, #000 25% ${25 + t * 25}%, transparent ${25 + t * 25}% 50%, #000 50% ${
    50 + t * 25
  }%, transparent ${50 + t * 25}% 75%, #000 75% ${75 + t * 25}%, transparent ${75 + t * 25}%)`,
  maskSize: '96px 96px',
}));
