import {
  findPairs,
  getCorners,
  getFrame,
  isRound,
  surroundCorners,
  toPath,
  toRadius,
  type Frame,
} from '../../src/effects/corners';

type Box = [number, number, number, number];

const setBox = (node: Element, [left, top, width, height]: Box) => {
  Object.assign(node, {
    getBoundingClientRect: () => ({ x: left, y: top, left, top, width, height }),
  });
};

const setRadius = (node: HTMLElement, ...values: string[]) => {
  ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].forEach((side, index) => {
    node.style[`border${side}Radius` as 'borderTopLeftRadius'] = values[index % values.length];
  });
};

describe('Testing the round corners of the pictures...', () => {
  let item: HTMLElement = null;
  let figure: HTMLElement = null;
  let image: HTMLElement = null;
  const area = { x: 10, y: 20, width: 200, height: 100 };

  const frame = (radius: number, changes = {}): Frame => ({
    area: { ...area, ...changes },
    corners: [1, 2, 3, 4].map(() => [radius, radius]),
  });

  beforeEach(() => {
    document.body.innerHTML = '<div><figure><img></figure></div>';
    [item, figure, image] = ['div', 'figure', 'img'].map((name) => document.querySelector(name));
    setBox(item, [0, 0, 220, 140]);
    setBox(figure, [10, 10, 200, 100]);
    setBox(image, [10, 10, 200, 100]);
  });

  test('They can be pixels and percentages.', () => {
    setRadius(image, '8px', '10%', '4px 6px', '');
    expect(getCorners(image, item)).toEqual([
      [8, 8],
      [20, 10],
      [4, 6],
      [0, 0],
    ]);
  });

  test('They are smaller if there is not enough space, like in browsers.', () => {
    setRadius(image, '100px');
    expect(getCorners(image, item)).toEqual([
      [50, 50],
      [50, 50],
      [50, 50],
      [50, 50],
    ]);
  });

  test('An element around the picture can cut them off.', () => {
    setRadius(figure, '12px');
    figure.style.overflow = 'visible';
    expect(getCorners(image, item)[0]).toEqual([0, 0]);
    figure.style.overflow = 'hidden';
    expect(getCorners(image, item)[0]).toEqual([12, 12]);
    // This one is larger than the picture.
    setRadius(item, '30px');
    item.style.overflow = 'hidden';
    expect(getCorners(image, item)[0]).toEqual([12, 12]);
    setBox(item, [10, 10, 200, 100]);
    expect(getCorners(image, item)[0]).toEqual([30, 30]);
  });

  test('It finds the picture of a slide that has been moved.', () => {
    const slide = { item, area: { x: 500, y: 0, width: 220, height: 140 } };
    expect(getFrame(slide).area).toEqual({ x: 510, y: 10, width: 200, height: 100 });
    image.remove();
    expect(getFrame(slide)).toBe(null);
  });

  test('An area has the corners of the pictures that are in them.', () => {
    const radii = (...groups: Frame[][]) => surroundCorners(area, groups).map(([x]) => x);
    expect(radii([frame(8)], [frame(6)])).toEqual([6, 6, 6, 6]);
    expect(radii([frame(8, { width: 90 }), frame(5, { x: 120, width: 90 })])).toEqual([8, 5, 5, 8]);
    // There is something below the picture.
    expect(radii([frame(8, { height: 60 })])).toEqual([8, 8, 0, 0]);
    expect(surroundCorners(area, [[frame(8)], [null]])[0]).toEqual([0, 0]);
  });

  test('It finds out if a picture is replaced by one of the same size.', () => {
    expect(findPairs([frame(8)], [frame(6)])).toEqual([frame(6)]);
    expect(findPairs([frame(8)], [frame(8, { height: 60 })])).toBe(null);
    expect(findPairs([frame(8)], [null])).toBe(null);
    expect(findPairs([frame(8), frame(5, { x: 300 })], [frame(8), frame(5, { x: 300 })])).toEqual([
      frame(8),
      frame(5, { x: 300 }),
    ]);
    expect(findPairs([null], [frame(8)])).toBe(null);
    expect(findPairs([frame(8)], [])).toBe(null);
    expect(findPairs([frame(8), frame(8)], [frame(8)])).toBe(null);
  });

  test('They are written for CSS and SVG.', () => {
    expect(isRound(frame(0))).toBe(false);
    expect(isRound(frame(8))).toBe(true);
    expect(
      toRadius([
        [1, 2],
        [3, 4],
        [5, 6],
        [7, 8],
      ]),
    ).toBe('1px 3px 5px 7px / 2px 4px 6px 8px');
    expect(toPath(frame(8))).toBe(
      'M18 20H202A8 8 0 0 1 210 28V112A8 8 0 0 1 202 120H18A8 8 0 0 1 10 112V28A8 8 0 0 1 18 20Z',
    );
  });
});
