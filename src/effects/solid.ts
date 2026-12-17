import { create, createGroup, ease, shade, stagger } from './stage';
import type { Area, Cell, Effect, Side } from './stage';
import { split, type Order } from './order';

type Axis = 'X' | 'Y';

/**
 * The slides are two sides of a cube.
 *
 * @param axis What it turns around: X is horizontal, Y is vertical.
 * @param isInside Whether the camera is in the cube.
 */
export const cube =
  (axis: Axis, isInside = false): Effect =>
  (stage) => {
    const size = axis === 'Y' ? stage.width : stage.height;
    const side = (axis === 'Y' ? stage.sign : -stage.sign) * (isInside ? -1 : 1);
    const depth = isInside ? -size / 2 : size / 2;
    const group = createGroup();
    const from = stage.piece('from', {}, group);
    const to = stage.piece('to', {}, group);
    const [shadeFrom, shadeTo] = [shade(from), shade(to)];
    from.style.transform = `translateZ(${depth}px)`;
    to.style.transform = `rotate${axis}(${90 * side}deg) translateZ(${depth}px)`;
    stage.node.append(group);

    return (progress) => {
      const t = ease(progress);
      const lift = Math.sin(t * Math.PI) * size * (isInside ? 0 : 0.25);
      group.style.transform = `translateZ(${-depth - lift}px) rotate${axis}(${-90 * side * t}deg)`;
      shadeFrom(t * 0.6);
      shadeTo((1 - t) * 0.6);
    };
  };

/**
 * The slides are the front and the back of a card.
 *
 * @param axis What it turns around: x, y.
 */
export const flip =
  (axis: [number, number]): Effect =>
  (stage) => {
    const group = createGroup();
    const shades = [stage.piece('from', {}, group), stage.piece('to', {}, group)].map(shade);
    const turn = (angle: number) => `rotate3d(${axis}, 0, ${angle}deg)`;
    (group.lastElementChild as HTMLElement).style.transform = turn(180);
    stage.node.append(group);

    return (progress) => {
      const t = ease(progress);
      const lift = Math.sin(t * Math.PI);
      const distance = -lift * stage.width * 0.35;
      group.style.transform = `translateZ(${distance}px) ${turn(-180 * stage.sign * t)}`;
      shades.forEach((set) => set(lift * 0.35));
    };
  };

/**
 * The slides are the pages of an open book, or of a calendar on the wall.
 */
export const book =
  (axis: Axis): Effect =>
  (stage) => {
    const isBook = axis === 'Y';
    const [first, second] = isBook ? stage.grid(2, 1) : stage.grid(1, 2);
    const [turning, opposite] = stage.sign > 0 ? [second, first] : [first, second];
    const origin = (area?: Cell) =>
      isBook
        ? `${second.x - (area ? area.x : 0)}px 50%`
        : `50% ${second.y - (area ? area.y : 0)}px`;
    // What is below the leaf: the next slide where it was, the previous one where it lands.
    const shadeBelow = shade(stage.piece('to', turning));
    const shadeLanding = shade(stage.piece('from', opposite));
    const leaf = createGroup({ transformOrigin: origin() });
    const shadeFront = shade(stage.piece('from', turning, leaf));
    const back = stage.piece('to', opposite, leaf);
    const shadeBack = shade(back);
    back.style.transformOrigin = origin(opposite);
    back.style.transform = `rotate${axis}(180deg)`;
    stage.node.append(leaf);

    return (progress) => {
      const t = ease(progress);
      const angle = (isBook ? -180 : 180) * stage.sign * t;
      leaf.style.transform = `rotate${axis}(${angle}deg)`;
      shadeFront(Math.min(t, 0.5));
      shadeBack(Math.min(1 - t, 0.5));
      shadeBelow(0.5 * Math.max(1 - 2 * t, 0));
      shadeLanding(0.5 * Math.max(2 * t - 1, 0));
    };
  };

/**
 * The previous slide is folded like an accordion, while the next one is unfolded beside it.
 */
export const fold =
  (axis: Axis): Effect =>
  (stage) => {
    const isWide = axis === 'Y';
    const strips = isWide ? stage.grid(8, 1) : stage.grid(1, 6);
    const start = ({ x, y }: Area) => (isWide ? x : y);
    const size = isWide ? stage.width : stage.height;
    const build = (side: Side) =>
      strips.map((strip) => {
        const node = stage.piece(side, strip);
        Object.assign(node.style, {
          left: '0',
          top: '0',
          transformOrigin: isWide ? '0 50%' : '50% 0',
        });
        return { node, shadow: shade(node), strip };
      });
    const sheets = { from: build('from'), to: build('to') };

    /**
     * @param side Which slide.
     * @param visible How much of its size is visible, between 0 and 1.
     * @param offset Where it starts, in pixels.
     */
    const place = (side: Side, visible: number, offset: number) => {
      const angle = Math.acos(visible);
      sheets[side].forEach(({ node, shadow, strip }, index) => {
        const isEven = index % 2 === 0;
        const position = offset + start(strip) * visible;
        const depth = isEven ? 0 : -(start(strip) - start(strips[index - 1])) * Math.sin(angle);
        const turn = isEven === isWide ? angle : -angle;
        const [x, y] = isWide ? [position, 0] : [0, position];
        Object.assign(node.style, {
          transform: `translate3d(${x}px, ${y}px, ${depth}px) rotate${axis}(${turn}rad)`,
          visibility: visible < 0.001 ? 'hidden' : 'visible',
        });
        shadow(Math.sin(angle) * (isEven ? 0.55 : 0.15));
      });
    };

    return (progress) => {
      const t = ease(progress);
      place('from', 1 - t, stage.sign > 0 ? 0 : size * t);
      place('to', t, stage.sign > 0 ? size * (1 - t) : 0);
    };
  };

/**
 * The slides are cut into long bars that turn one after another.
 */
export const blinds =
  (axis: Axis, count: number): Effect =>
  (stage) => {
    const isWide = axis === 'Y';
    const side = isWide ? stage.sign : -stage.sign;
    const bars = (isWide ? stage.grid(count, 1) : stage.grid(1, count)).map((cell) => {
      const { x, y, width, height } = cell;
      const depth = (isWide ? width : height) / 2;
      const bar = createGroup({ transformOrigin: `${x + width / 2}px ${y + height / 2}px` });
      const from = stage.piece('from', cell, bar);
      const to = stage.piece('to', cell, bar);
      from.style.transform = `translateZ(${depth}px)`;
      to.style.transform = `rotate${axis}(${90 * side}deg) translateZ(${depth}px)`;
      stage.node.append(bar);
      return { bar, depth, shades: [shade(from), shade(to)] };
    });

    return (progress) => {
      bars.forEach(({ bar, depth, shades }, index) => {
        const order = stage.sign > 0 ? index : bars.length - 1 - index;
        const t = ease(stagger(progress, order / (bars.length - 1), 0.55));
        bar.style.transform = `translateZ(${-depth}px) rotate${axis}(${-90 * side * t}deg)`;
        shades[0](t * 0.6);
        shades[1]((1 - t) * 0.6);
      });
    };
  };

/**
 * The slides are cut into tiles that flip over.
 *
 * @param axis What they turn around.
 * @param order When a tile starts, between 0 and 1.
 */
export const mosaic =
  (axis: [number, number], order: Order): Effect =>
  (stage) => {
    const { columns, rows, cells } = split(stage);
    const turn = (angle: number) => `rotate3d(${axis}, 0, ${angle}deg)`;
    const tiles = cells.map((cell) => {
      const { x, y, width, height } = cell;
      const tile = create({
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        transformStyle: 'preserve-3d',
      });
      const faces = (['from', 'to'] as const).map((side) => stage.piece(side, cell, tile));
      faces.forEach((face) => Object.assign(face.style, { left: '0', top: '0' }));
      faces[1].style.transform = turn(180);
      stage.node.append(tile);
      return { tile, width, start: order(cell, columns, rows, stage.sign) };
    });

    return (progress) => {
      tiles.forEach(({ tile, width, start }) => {
        const t = ease(stagger(progress, start, 0.45));
        const lift = Math.sin(t * Math.PI) * width * 0.7;
        tile.style.transform = `translateZ(${lift}px) ${turn(180 * stage.sign * t)}`;
      });
    };
  };
