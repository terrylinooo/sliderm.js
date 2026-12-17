import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';
import effects, { names } from '../../src/effects';
import { elements, pictures, spaces } from '../../src/effects/catalog';
import { outlines } from '../../src/effects/masks';
import { split, spiral, snake, linear, diagonal, outward } from '../../src/effects/order';
import Painter from '../../src/effects/painter';
import Stage from '../../src/effects/stage';
import type { SlidermOptions } from '../../src/types';

const duration = 1000;

describe('Testing the effects...', () => {
  let sliderm: Sliderm = null;
  let draws: string[] = [];
  let gl: Record<string, unknown> = null;
  let observe: (entries: { isIntersecting: boolean }[]) => void = null;

  const create = (options: SlidermOptions, content = '') => {
    document.body.innerHTML = html(4);
    document.querySelectorAll('.sliderm__slide').forEach((slide, index) => {
      slide.insertAdjacentHTML('beforeend', content.replace(/#/g, String(index)));
    });
    document.querySelectorAll('img').forEach((image) => {
      Object.defineProperty(image, 'naturalWidth', { value: 40 });
      Object.defineProperty(image, 'naturalHeight', { value: 20 });
      Object.defineProperty(image, 'complete', { value: true });
    });
    sliderm = new Sliderm('.sliderm', { columns: 1, duration, extensions: [effects], ...options });
    return sliderm;
  };
  const stage = () => document.querySelector('.sliderm__slider > [aria-hidden=true]');
  const photo = '<p id="p#"><img src="#.png" style="object-fit: cover" data-depth="d#.png"></p>';

  beforeEach(() => {
    jest.useFakeTimers();
    draws = [];
    // Everything that jsdom doesn't have.
    gl = new Proxy(
      {},
      {
        get: (target: Record<string, unknown>, name: string) => {
          if (name in target) {
            return target[name];
          }
          return (...args: unknown[]) => {
            draws.push(name);
            return name === 'isContextLost' ? false : args[1] !== null && name !== 'getParameter';
          };
        },
      },
    );
    gl.getExtension = () => ({ loseContext: () => draws.push('loseContext') });
    const context = new Proxy(
      {},
      { get: () => () => ({ addColorStop: () => {} }), set: () => true },
    );
    jest
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockImplementation(((type: string) => (type === 'webgl' ? gl : context)) as never);
    jest
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue({ left: 0, top: 0, right: 400, width: 400, height: 200 } as DOMRect);
    jest.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(400);
    jest.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(200);
    window.DOMRect = function DOMRect(x: number, y: number, width: number, height: number) {
      Object.assign(this, { x, y, width, height, left: x, top: y });
    } as never;
    window.IntersectionObserver = function IntersectionObserver(callback: typeof observe) {
      observe = callback;
      Object.assign(this, { observe: jest.fn(), disconnect: jest.fn() });
    } as never;
  });

  afterEach(() => {
    sliderm?.destroy();
    jest.restoreAllMocks();
    jest.useRealTimers();
    delete window.matchMedia;
  });

  test('There are many effects, and each name is used once.', () => {
    expect(names.length).toBeGreaterThan(100);
    expect(new Set(names).size).toBe(names.length);
    expect(effects.name).toBe('effect');
  });

  test.each(Object.keys(elements))('The effect %s works in both directions.', (effect) => {
    create({ effect }, '<a id="a#" href="#">#</a>');
    const log: string[] = [];
    ['slide.start', 'slide.end'].forEach((name) => sliderm.on(name, () => log.push(name)));
    ['>', '<'].forEach((direction) => {
      sliderm.slideTo(direction);
      expect(stage()).not.toBe(null);
      expect(stage().querySelectorAll('[id]').length).toBe(0);
      [0.2, 0.3, 0.2, 0.2].forEach((part) => {
        jest.advanceTimersByTime(part * duration);
        expect(stage().outerHTML).not.toMatch(/NaN|undefined|Infinity/);
      });
      jest.advanceTimersByTime(duration);
      expect(stage()).toBe(null);
      expect(sliderm.slider.style.opacity).toBe('');
    });
    expect(log).toEqual(['slide.start', 'slide.end', 'slide.start', 'slide.end']);
    expect(sliderm.getPosition()).toBe(1);
  });

  test.each([...Object.keys(pictures), ...Object.keys(spaces)])('%s uses WebGL.', (effect) => {
    create({ effect }, photo);
    sliderm.slideTo('>');
    expect(stage().querySelectorAll('canvas').length).toBe(1);
    jest.advanceTimersByTime(duration / 2);
    expect(draws).toContain('drawArrays');
    sliderm.slideTo('>');
    jest.advanceTimersByTime(duration * 2);
    expect(stage()).toBe(null);
    sliderm.destroy();
    expect(draws).toContain('loseContext');
    expect(document.querySelector('canvas')).toBe(null);
  });

  test('Without WebGL or a picture, it is a crossfade.', () => {
    const expectFade = () => {
      sliderm.slideTo('>');
      expect(stage().querySelector('canvas')).toBe(null);
      expect(stage().lastElementChild.children.length).toBe(2);
      sliderm.destroy();
    };
    create({ effect: 'burn' });
    expectFade();

    gl.texImage2D = () => {
      throw new Error('The picture is from another site.');
    };
    create({ effect: 'burn' }, photo);
    expectFade();
    delete gl.texImage2D;

    gl.getProgramParameter = () => false;
    create({ effect: 'burn' }, photo);
    expectFade();
    create({ effect: 'depth' }, photo);
    expectFade();

    gl.isContextLost = () => true;
    create({ effect: 'burn' }, photo);
    expectFade();
  });

  test('Nothing is drawn after the painter has been destroyed.', () => {
    const painter = new Painter();
    painter.destroy();
    expect(painter.prepare('', {}, { x: 0, y: 0, width: 1, height: 1 })).toBe(null);
  });

  test('A photo with depth follows the mouse and the phone, and is redrawn.', () => {
    create({ effect: 'depth' }, photo);
    const drawn = () => draws.filter((name) => name === 'drawArrays').length;
    expect(document.querySelector('.sliderm__slide img + canvas')).not.toBe(null);
    const root = sliderm.getRoot();
    const send = (target: EventTarget, name: string, values = {}) =>
      target.dispatchEvent(Object.assign(new Event(name), values));
    const next = () => {
      const before = drawn();
      jest.advanceTimersByTime(100);
      return drawn() - before;
    };
    send(root, 'pointermove', { clientX: 10, clientY: 10 });
    expect(next()).toBeGreaterThan(0);
    send(root, 'pointerleave');
    send(window, 'deviceorientation', { gamma: null, beta: null });
    send(window, 'deviceorientation', { gamma: 90, beta: 45 });
    expect(next()).toBeGreaterThan(0);

    observe([{ isIntersecting: false }]);
    expect(next()).toBe(0);
    observe([{ isIntersecting: true }]);
    const before = drawn();
    send(window, 'resize');
    expect(drawn()).toBe(before + 1);

    sliderm.updateOption('columns', 2);
    sliderm.slideTo('>');
    jest.advanceTimersByTime(duration * 2);
    expect(document.querySelector('canvas')).toBe(null);
  });

  test('The depth map is drawn when it has been loaded.', () => {
    jest.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    jest.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(40);
    const plane = jest.fn(() => ({ addColorStop: () => {} }));
    const drawImage = jest.fn();
    const context = new Proxy(
      { createLinearGradient: plane, drawImage } as Record<string, unknown>,
      { get: (target, name: string) => target[name] || (() => {}), set: () => true },
    );
    jest
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockImplementation(((type: string) => (type === 'webgl' ? gl : context)) as never);
    create({ effect: 'depth' }, photo);
    expect(plane).not.toHaveBeenCalled();
    expect(drawImage.mock.calls.map(([image]) => image.src)).toEqual([
      'http://localhost/0.png',
      'http://localhost/d0.png',
    ]);
  });

  test('A photo gets its depth as soon as it has been loaded.', () => {
    create({ effect: 'depth' }, '<img src="late#.png">');
    sliderm.destroy();
    create({ effect: 'depth' }, '<img src="late#.png" data-depth="late-depth#.png">');
    document.querySelector('canvas').remove();
    const add = jest.spyOn(EventTarget.prototype, 'addEventListener');
    sliderm.destroy();
    document.body.innerHTML = html(2);
    document.querySelector('.sliderm__slide').innerHTML = '<img src="x.png">';
    const image = document.querySelector('img');
    let complete = false;
    Object.defineProperty(image, 'complete', { get: () => complete });
    Object.defineProperty(image, 'naturalWidth', { value: 40 });
    sliderm = new Sliderm('.sliderm', { columns: 1, effect: 'depth', extensions: [effects] });
    expect(document.querySelector('canvas')).toBe(null);
    complete = true;
    image.dispatchEvent(new Event('load'));
    expect(document.querySelector('img + canvas')).not.toBe(null);
    expect(add).toHaveBeenCalled();
  });

  test('The slides move as usual if an effect makes no sense.', () => {
    const isUsual = (options: SlidermOptions, start = () => {}) => {
      create(options);
      start();
      sliderm.slideTo('>');
      expect(stage()).toBe(null);
      expect(sliderm.getPosition()).toBe(2);
      sliderm.destroy();
    };
    isUsual({ effect: 'cube', preview: true });
    isUsual({ effect: 'cube', duration: 0 });
    isUsual({ effect: 'unknown' });
    isUsual({});
    expect(sliderm.getOption('effect')).toBe('slide');
    isUsual({ effect: 'slide' });
    window.matchMedia = jest.fn(() => ({ matches: true } as MediaQueryList));
    isUsual({ effect: 'cube' });
    isUsual({ effect: 'depth' });
  });

  describe('With several columns', () => {
    const columns = () => Array.from(stage().children).filter((node) => node.tagName === 'DIV');
    const texts = () =>
      columns().map((node) => Array.from(node.children).map((piece) => piece.textContent.trim()));

    test('Each slide changes on its own, one after another.', () => {
      create({ effect: 'fade', columns: 2, _effect: { stagger: 0.5 } }, '<b>#</b>');
      const progress = () =>
        columns().map((node) => Number((node.children[1] as HTMLElement).style.opacity) || 0);
      sliderm.slideTo('>');
      expect(columns().length).toBe(2);
      expect(texts().map((pair) => pair.map((text) => text.slice(-1)))).toEqual([
        ['0', '1', '0', '1'],
        ['1', '2', '1', '2'],
      ]);
      const waiting = () =>
        columns().map((node) => (node.children[2] as HTMLElement).style.visibility);
      expect(waiting()).toEqual(['visible', 'visible']);
      jest.advanceTimersByTime(duration * 0.4);
      const [first, second] = progress();
      expect(waiting()).toEqual(['hidden', 'visible']);
      expect(first).toBeGreaterThan(0);
      expect(second).toBe(0);
      jest.advanceTimersByTime(duration);

      sliderm.slideTo('<');
      jest.advanceTimersByTime(duration * 0.4);
      expect(progress()[0]).toBe(0);
      expect(progress()[1]).toBeGreaterThan(0);
    });

    test('The last page can have fewer slides.', () => {
      create({ effect: 'burn', columns: 3, grouping: true, loop: false }, photo);
      sliderm.slideTo('>');
      expect(columns().length).toBe(3);
      expect(columns().map((node) => node.querySelectorAll('img').length)).toEqual([4, 2, 2]);
      jest.advanceTimersByTime(duration * 2);
      expect(stage()).toBe(null);
    });

    test('They share one canvas.', () => {
      create({ effect: 'depth', columns: 2 }, photo);
      expect(document.querySelector('canvas')).toBe(null);
      sliderm.slideTo('>');
      expect(stage().querySelectorAll('canvas').length).toBe(1);
      expect(draws.filter((name) => name === 'drawArrays').length).toBe(2);
    });

    test('The whole row can be one picture.', () => {
      create({ effect: 'burn', columns: 2, _effect: { target: 'row' } }, photo);
      sliderm.slideTo('>');
      expect(columns().length).toBe(1);
      expect(columns()[0].querySelectorAll('img').length).toBe(4);
      sliderm.destroy();
      create({ effect: 'cube', columns: 1.5, grouping: true, breakpoint: false });
      sliderm.slideTo('>');
      expect(columns().length).toBe(1);
    });
  });

  test('It can be interrupted, and there is nothing to do for the same page.', () => {
    create({ effect: 'cube', loop: false });
    const view = sliderm.slider.parentElement;
    view.style.position = 'static';
    const end = jest.fn();
    sliderm.on('slide.end', end);
    sliderm.slideTo('>');
    jest.advanceTimersByTime(duration / 2);
    sliderm.slideTo('>');
    expect(document.querySelectorAll('.sliderm__slider > [aria-hidden=true]').length).toBe(1);
    expect(view.style.position).toBe('relative');
    jest.advanceTimersByTime(duration * 2);
    expect(end).toHaveBeenCalledTimes(1);
    expect(sliderm.getPosition()).toBe(3);
    sliderm.slideTo(3);
    expect(stage()).toBe(null);
    sliderm.slideTo(9);
    expect(sliderm.getPosition()).toBe(3);
  });

  describe('Pictures with round corners', () => {
    const round = photo.replace('cover', 'cover; border-top-left-radius: 20px');
    const corner = 'M20 0H400';
    let paths: string[] = [];

    beforeEach(() => {
      paths = [];
      window.Path2D = function Path2D(path: string) {
        paths.push(path);
      } as never;
    });

    test.each(['zoom', 'burn'])('They stay round with %s.', (effect) => {
      create({ effect, spacing: 0 }, round);
      sliderm.slideTo('>');
      const node = Array.from(stage().children).find((child) => child.matches('div'));
      expect((node as HTMLElement).style.borderRadius).toMatch(/^20px 0px 0px 0px/);
      const canvas = stage().querySelector('canvas');
      expect(canvas ? canvas.style.clipPath : corner).toContain(corner);
      expect(paths.length).toBe(0);
    });

    test('Each one in a row stays round.', () => {
      create(
        { effect: 'burn', spacing: 0, columns: 2, grouping: true, _effect: { target: 'row' } },
        round,
      );
      sliderm.slideTo('>');
      expect(paths.length).toBe(0);
      const { clipPath } = stage().querySelector('canvas').style;
      expect(clipPath.split(corner).length).toBe(3);
    });

    test('They are drawn if a picture is replaced by something else.', () => {
      create({ effect: 'burn', columns: 2, grouping: true, _effect: { target: 'row' } }, round);
      const sizes = [400, 300];
      document.querySelectorAll('img').forEach((image, index) => {
        const width = sizes[Math.floor(index / 2) % 2];
        const rect = { left: 0, top: 0, width, height: 200 } as DOMRect;
        Object.assign(image, { getBoundingClientRect: () => rect });
      });
      sliderm.slideTo('>');
      expect(paths.length).toBe(4);
      expect(paths[0]).toMatch(/^M/);
    });

    test('Nothing is cut off from other pictures.', () => {
      create({ effect: 'burn' }, photo);
      sliderm.slideTo('>');
      expect(stage().querySelector('canvas').style.clipPath).toBe('none');
    });
  });

  test('It ends in a hidden tab, too.', () => {
    create({ effect: 'cube' });
    jest.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
    const end = jest.fn();
    sliderm.on('slide.end', end);
    sliderm.slideTo('>');
    jest.advanceTimersByTime(duration * 2);
    expect(end).toHaveBeenCalledTimes(1);
  });

  test.each(['slide.start', 'position.changed'])('It can be destroyed by %s.', (name) => {
    create({ effect: 'cube' });
    sliderm.on(name, () => sliderm.destroy());
    sliderm.slideTo('>');
    jest.advanceTimersByTime(duration * 2);
    expect(stage()).toBe(null);
  });

  test('The shapes are large enough to cover a slide.', () => {
    Object.values(outlines).forEach((points) => {
      points.forEach(([x1, y1], index) => {
        const [x2, y2] = points[(index + 1) % points.length];
        const [dx, dy] = [x2 - x1, y2 - y1];
        const length = dx * dx + dy * dy || 1;
        const t = Math.min(Math.max(-(x1 * dx + y1 * dy) / length, 0), 1);
        expect(Math.hypot(x1 + t * dx, y1 + t * dy)).toBeGreaterThanOrEqual(0.99);
      });
    });
  });

  test('The order of the pieces is between 0 and 1.', () => {
    document.body.innerHTML = '<div><p></p></div>';
    const item = document.querySelector('p');
    const area = { x: 0, y: 0, width: 400, height: 200 };
    const slides = { from: [{ item, area }], to: [] };
    const { columns, rows, cells } = split(new Stage(area, slides, 1, '0'));
    [spiral, snake, linear, diagonal, outward].forEach((order) => {
      cells.forEach((cell) => {
        const value = order(cell, columns, rows, -1);
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      });
    });
  });
});
