import { ease, type Effect } from './stage';

/**
 * Where something is, in percent of its size, and how it looks.
 */
interface Look {
  transform?: string;
  opacity?: number;
  filter?: string;
  origin?: string;
  /** What is above the other slide. */
  isAbove?: boolean;
  /** The position of the picture in its frame. */
  inner?: string;
}

/**
 * @param t The progress.
 * @param x The direction: 1 is from the right, -1 is from the left.
 * @param width The width of the stage in pixels.
 * @param height The height of the stage in pixels.
 * @return How the previous and the next slide look.
 */
type Move = (t: number, x: 1 | -1, width: number, height: number) => [from: Look, to: Look];

const move =
  (looks: Move, isEased = true): Effect =>
  (stage) => {
    const nodes = [stage.piece('from'), stage.piece('to')];
    nodes.forEach((node) => {
      node.style.backfaceVisibility = 'visible';
    });
    return (progress) => {
      looks(isEased ? ease(progress) : progress, stage.sign, stage.width, stage.height).forEach(
        (look, index) => {
          Object.assign(nodes[index].style, {
            transform: look.transform || 'none',
            opacity: String(look.opacity ?? 1),
            filter: look.filter || 'none',
            transformOrigin: look.origin || '50% 50%',
            zIndex: look.isAbove ? '1' : '0',
          });
          (nodes[index].firstElementChild as HTMLElement).style.transform = look.inner || 'none';
        },
      );
    };
  };

const dark = (value: number) => `brightness(${1 - value})`;
const wave = (t: number) => Math.sin(t * Math.PI);

/**
 * Land like a ball.
 */
const bounce = (t: number) => {
  // Where a jump ends, where it's the highest, and how far that is from the floor.
  const jumps = [
    [1, 0, 0],
    [2, 1.5, 0.75],
    [2.5, 2.25, 0.9375],
    [2.75, 2.625, 0.984375],
  ];
  const [, shift, height] = jumps.find(([end]) => t <= end / 2.75) || jumps[3];
  return 7.5625 * (t - shift / 2.75) ** 2 + height;
};

export const fade = move((t) => [{}, { opacity: t, isAbove: true }]);

/** The screen is black for a moment. */
export const fadeBlack = move((t) => [
  { filter: dark(Math.min(t * 2, 1)), isAbove: t < 0.5 },
  { filter: dark(Math.min(2 - t * 2, 1)) },
]);

/** A white flash, like from a camera. */
export const fadeWhite = move((t) => {
  const white = (value: number) => `contrast(${1 - value}) brightness(${1 + value})`;
  return [
    { filter: white(Math.min(t * 2, 1)), isAbove: t < 0.5 },
    { filter: white(Math.min(2 - t * 2, 1)) },
  ];
});

export const blur = move((t) => [
  { filter: `blur(${wave(t) * 24}px)`, transform: `scale(${1 + wave(t) * 0.1})` },
  {
    filter: `blur(${wave(t) * 24}px)`,
    transform: `scale(${1 + wave(t) * 0.1})`,
    opacity: t,
    isAbove: true,
  },
]);

/** The camera rushes through the previous slide into the next one. */
export const zoom = move((t) => [
  {
    transform: `scale(${1 + t * 1.5})`,
    filter: `blur(${t * 14}px)`,
    opacity: Math.min(2 - 2 * t, 1),
    isAbove: true,
  },
  { transform: `scale(${1.6 - t * 0.6})`, filter: `blur(${(1 - t) * 14}px)` },
]);

/** The camera flies back. */
export const zoomOut = move((t) => [
  { transform: `scale(${1 - t * 0.6})`, opacity: Math.max(1 - t * 1.6, 0) },
  { transform: `scale(${2.4 - t * 1.4})`, opacity: Math.min(t * 1.5, 1), isAbove: true },
]);

export const push = move((t, x) => [
  { transform: `translateX(${-100 * x * t}%)` },
  { transform: `translateX(${100 * x * (1 - t)}%)` },
]);

export const pushUp = move((t, x) => [
  { transform: `translateY(${-100 * x * t}%)` },
  { transform: `translateY(${100 * x * (1 - t)}%)` },
]);

/** The pictures move slower than their frames, like behind a window. */
export const parallax = move((t, x) => [
  { transform: `translateX(${-100 * x * t}%)`, inner: `translateX(${60 * x * t}%)` },
  { transform: `translateX(${100 * x * (1 - t)}%)`, inner: `translateX(${-60 * x * (1 - t)}%)` },
]);

export const cover = move((t, x) => [
  { transform: `translateX(${-30 * x * t}%)`, filter: dark(t * 0.6) },
  { transform: `translateX(${100 * x * (1 - t)}%)`, isAbove: true },
]);

export const coverUp = move((t, x) => [
  { transform: `scale(${1 - t * 0.12})`, filter: dark(t * 0.6) },
  { transform: `translateY(${100 * x * (1 - t)}%)`, isAbove: true },
]);

export const uncover = move((t, x) => [
  { transform: `translateX(${-100 * x * t}%)`, isAbove: true },
  { transform: `translateX(${30 * x * (1 - t)}%)`, filter: dark((1 - t) * 0.6) },
]);

export const uncoverUp = move((t, x) => [
  { transform: `translateY(${-100 * x * t}%)`, isAbove: true },
  { transform: `scale(${0.88 + t * 0.12})`, filter: dark((1 - t) * 0.6) },
]);

export const squeeze = move((t, x) => [
  { transform: `scaleX(${1 - t})`, origin: x > 0 ? '0 50%' : '100% 50%' },
  { transform: `scaleX(${t})`, origin: x > 0 ? '100% 50%' : '0 50%' },
]);

export const spin = move((t, x) => [
  { transform: `rotate(${360 * x * t}deg) scale(${1 - t})`, isAbove: true },
  { transform: `scale(${1.3 - t * 0.3})` },
]);

/** The front page of a newspaper in an old movie. */
export const newspaper = move((t, x) => [
  { filter: dark(t * 0.6) },
  { transform: `rotate(${-720 * x * (1 - t)}deg) scale(${t})`, isAbove: true },
]);

/** The previous slide swings open like a door. */
export const swing = move((t, x) => [
  {
    transform: `rotateY(${-110 * x * t}deg)`,
    origin: x > 0 ? '0 50%' : '100% 50%',
    opacity: Math.min(4 - t * 4, 1),
    isAbove: true,
  },
  { transform: `scale(${0.8 + t * 0.2})`, filter: dark((1 - t) * 0.6) },
]);

/** The previous slide falls on its back. */
export const fall = move((t) => [
  { transform: `rotateX(${90 * t}deg)`, origin: '50% 100%', filter: dark(t * 0.5), isAbove: true },
  { transform: `scale(${0.85 + t * 0.15})`, filter: dark((1 - t) * 0.6) },
]);

/** The next slide stands up. */
export const rise = move((t) => [
  { transform: `scale(${1 - t * 0.15})`, filter: dark(t * 0.6) },
  {
    transform: `rotateX(${-90 * (1 - t)}deg)`,
    origin: '50% 100%',
    filter: dark((1 - t) * 0.5),
    isAbove: true,
  },
]);

/** A picture on the wall loses a nail, swings and drops. */
export const hinge = move((t, x) => {
  const swung = Math.min(t / 0.6, 1);
  const dropped = Math.max(t - 0.6, 0) / 0.4;
  const angle = 16 * x * (1 - Math.cos(swung * Math.PI * 2.5) * (1 - swung * 0.6));
  return [
    {
      transform: `translateY(${130 * dropped ** 2}%) rotate(${angle * Math.min(swung * 4, 1)}deg)`,
      origin: x > 0 ? '0 0' : '100% 0',
      isAbove: true,
    },
    { transform: `scale(${0.95 + t * 0.05})` },
  ];
}, false);

/** The slides stand on a round stage that turns. */
export const carousel = move((t, x, width) => {
  const place = (angle: number): Look => ({
    transform: `translateZ(${-width * 0.7}px) rotateY(${angle}deg) translateZ(${width * 0.7}px)`,
    // The ones at the back of the stage are not displayed.
    opacity: Math.min(Math.max(Math.cos((angle / 180) * Math.PI) * 8, 0), 1),
    filter: dark(Math.abs(angle / 100) * 0.7),
  });
  return [place(-100 * x * t), place(100 * x * (1 - t))];
});

/** Like leafing through a record collection. */
export const coverflow = move((t, x, width) => {
  const place = (shift: number) =>
    `translateX(${shift * 90}%) translateZ(${-Math.abs(shift) * width * 0.5}px) rotateY(${
      -shift * 75
    }deg)`;
  return [
    { transform: place(-x * t), filter: dark(t * 0.6), isAbove: t < 0.5 },
    { transform: place(x * (1 - t)), filter: dark((1 - t) * 0.6) },
  ];
});

/** The upper card goes below the deck. */
export const shuffle = move((t, x) => {
  const out = wave(t);
  return [
    {
      transform: `translateX(${-58 * x * out}%) rotate(${-9 * x * out}deg) scale(${1 - t * 0.12})`,
      filter: dark(t * 0.5),
      isAbove: t < 0.5,
    },
    {
      transform: `translateX(${42 * x * out}%) rotate(${6 * x * out}deg) scale(${0.88 + t * 0.12})`,
    },
  ];
});

/** The previous slide is thrown away. */
export const toss = move((t, x) => [
  {
    transform: `translate(${-130 * x * t}%, ${-90 * wave(t * 0.6)}%) rotate(${-70 * x * t}deg)`,
    isAbove: true,
  },
  { transform: `scale(${0.85 + t * 0.15})`, filter: dark((1 - t) * 0.5) },
]);

/** The next slide drops from above and bounces. */
export const drop = move(
  (t) => [
    { filter: dark(t * 0.5) },
    { transform: `translateY(${-100 * (1 - bounce(t))}%)`, isAbove: true },
  ],
  false,
);

/** The previous slide flies away into the distance. */
export const depart = move((t, x, width) => [
  {
    transform: `translate3d(${-60 * x * t ** 2}%, ${-70 * t}%, ${-3 * width * t}px) rotateX(${
      50 * t
    }deg) rotateZ(${-25 * x * t}deg)`,
    opacity: Math.min(5 - t * 5, 1),
    isAbove: true,
  },
  { transform: `scale(${1.15 - t * 0.15})` },
]);

/** Both slides are on a wheel with its axle below them. */
export const wheel = move((t, x, width, height) => {
  // Far enough away, so that only one slide is visible at the start and at the end.
  const origin = `50% ${height + width * 0.51}px`;
  return [
    { transform: `rotate(${-90 * x * t}deg)`, origin },
    { transform: `rotate(${90 * x * (1 - t)}deg)`, origin },
  ];
});
