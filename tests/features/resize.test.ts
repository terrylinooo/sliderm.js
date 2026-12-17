import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';

const resize = (width) => {
  window.innerWidth = width;
  window.dispatchEvent(new Event('resize'));
};
const count = (selector) => document.querySelectorAll<HTMLElement>(selector).length;
const track = () => document.querySelector<HTMLElement>('.sliderm__slides');

describe('Testing to resize the window...', () => {
  let sliderm = null;

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = html();
    window.innerWidth = 1200;
  });

  afterEach(() => {
    sliderm.destory();
    window.innerWidth = 1024;
  });

  test('The columns, clones and pagination follow the breakpoints in both directions.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, loop: false, preview: true });
    const changed = jest.fn();
    sliderm.on('breakpoint.changed', changed);

    [
      [400, 1, 4],
      [700, 2, 6],
      [1200, 4, 10],
      [1100, 4, 10],
    ].forEach(([width, columns, clones]) => {
      resize(width);
      expect(sliderm.getOption('columns')).toBe(columns);
      expect(count('.sliderm__slide--clone')).toBe(clones);
      expect(count('.sliderm__slide')).toBe(8 + clones);
    });
    expect(changed).toHaveBeenCalledTimes(3);
  });

  test('The number of pages follows the breakpoints.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, loop: false });
    expect(count('.sliderm__pagination')).toBe(5);
    sliderm.slideTo(5);
    resize(400);
    expect(count('.sliderm__pagination')).toBe(8);
    sliderm.slideTo(8);
    resize(1200);
    expect(count('.sliderm__pagination')).toBe(5);
    expect(sliderm.getPosition()).toBe(5);
    expect(count('.sliderm__pagination[data-active]')).toBe(1);
  });

  test('Groups: the first visible slide stays.', () => {
    document.body.innerHTML = html(6);
    sliderm = new Sliderm('.sliderm', { columns: 4, grouping: true });
    expect(count('.sliderm__slide--empty:not(.sliderm__slide--clone)')).toBe(2);
    sliderm.slideTo(2);
    resize(400);
    expect(sliderm.getPosition()).toBe(5);
    expect(count('.sliderm__slide--empty')).toBe(0);
    resize(1200);
    expect(sliderm.getPosition()).toBe(2);
    expect(sliderm.getGroupCount()).toBe(2);
  });

  test('The position of the slides is relative to the width.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, loop: false, grouping: true });
    sliderm.slideTo(2);
    expect(track().style.transform).toMatch(/-100(\.0+)?%/);
  });

  test('A breakpoint never adds columns.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 2 });
    resize(900);
    expect(sliderm.getOption('columns')).toBe(2);
    resize(400);
    expect(sliderm.getOption('columns')).toBe(1);
  });

  test('Updating an option rearranges the slides.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, preview: true, align: 'bottom' });
    sliderm.updateOption('columns', 2);
    expect(count('.sliderm__slide--clone')).toBe(6);
    sliderm.updateOption('preview', false);
    expect(track().style.padding).toBe('');
    sliderm.updateOption('align', 'top');
    expect(track().style.alignItems).toBe('');
    sliderm.updateOption('loop', false);
    expect(count('.sliderm__slide--clone')).toBe(0);
    expect(count('.sliderm__pagination')).toBe(7);
    resize(400);
    resize(1200);
    expect(sliderm.getOption('columns')).toBe(2);
  });

  test('The first visible slide is remembered until the next movement.', () => {
    document.body.innerHTML = html(9);
    sliderm = new Sliderm('.sliderm', { columns: 3, grouping: true });
    const log = jest.fn();
    sliderm.on('slide.start', log);
    sliderm.on('slide.end', log);
    sliderm.slideTo(2);
    jest.runAllTimers();
    const positions = [700, 400, 700, 1200].map((width) => {
      resize(width);
      return sliderm.getPosition();
    });
    expect(positions).toEqual([2, 4, 2, 2]);
    expect(log).toHaveBeenCalledTimes(2);

    resize(400);
    sliderm.slideTo(8);
    resize(1200);
    expect(sliderm.getPosition()).toBe(3);
  });

  test('A movement ends when the slides are rearranged.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 3 });
    const end = jest.fn();
    sliderm.on('slide.end', end);
    sliderm.slideTo('<');
    resize(400);
    expect(end).toHaveBeenCalledTimes(1);
    expect(sliderm.getPosition()).toBe(8);
    resize(1200);
    jest.runAllTimers();
    expect(end).toHaveBeenCalledTimes(1);
  });

  test('The slide that is being used stays visible.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 3 });
    const input = document.createElement('input');
    sliderm.getItems()[2].append(input);
    input.focus();
    resize(400);
    expect(sliderm.getPosition()).toBe(3);
    expect(document.activeElement).toBe(input);
    resize(1200);
    expect(sliderm.getPosition()).toBe(1);
  });

  test('An error in an event handler does not break the next arrangement.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4 });
    const handler = () => {
      throw new Error('Oops');
    };
    sliderm.on('position.changed', handler);
    expect(() => sliderm.updateOption('columns', 3)).toThrow('Oops');
    sliderm.off('position.changed', handler);
    sliderm.updateOption('columns', 2);
    expect(count('.sliderm__slide--clone')).toBe(4);
  });

  test('An invalid number of columns is ignored.', () => {
    sliderm = new Sliderm('.sliderm', { columns: -1 });
    expect(sliderm.getOption('columns')).toBe(4);
    sliderm.updateOption('columns', '2');
    expect(sliderm.getOption('columns')).toBe(2);
    sliderm.updateOption('columns', 0);
    expect(sliderm.getOption('columns')).toBe(2);
  });

  test('The edges of the preview are not a part of the slides.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, preview: true, _preview: { edge: 40 } });
    // 5 clones are before the first slide: 5 times a quarter of the width without 2 x 40px.
    expect(track().style.transform).toBe('translateX(calc(-125.0000% + 100.0000px))');
  });

  test('The border of the container is not a part of the slides.', () => {
    document.querySelector<HTMLElement>('.sliderm__slides').style.border = '3px solid red';
    sliderm = new Sliderm('.sliderm', { columns: 4 });
    expect(track().style.transform).toBe('translateX(calc(-100.0000% + 6.0000px))');
  });

  test('The width and the place of the slides can not be changed by other styles.', () => {
    document.body.innerHTML = html(3);
    sliderm = new Sliderm('.sliderm', { columns: 2 });
    const { style } = sliderm.getItems()[0];
    expect([style.minWidth, style.maxWidth]).toEqual(['0', 'none']);
    expect([style.marginLeft, style.marginRight]).toEqual(['0px', '0px']);
    expect([style.boxSizing, style.flex]).toEqual(['border-box', '0 0 50%']);
    expect(track().style.getPropertyValue('justify-content')).toBe('flex-start');
    expect(track().style.getPropertyValue('column-gap')).toMatch(/^0/);
    sliderm.updateOption('columns', 4);
    expect(track().style.getPropertyValue('justify-content')).toBe('');
    expect(track().style.getPropertyValue('column-gap')).toBe('');
  });

  test('A movement goes on if the number of columns stays the same.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 3 });
    const end = jest.fn();
    sliderm.on('slide.end', end);
    sliderm.slideTo(2);
    resize(1100);
    expect(end).not.toHaveBeenCalled();
    jest.runAllTimers();
    expect(end).toHaveBeenCalledTimes(1);
  });

  test('The slides are arranged again when the slider is added to the document.', () => {
    const observers = [];
    window.ResizeObserver = class {
      constructor(callback) {
        Object.assign(this, { callback, observe: jest.fn(), disconnect: jest.fn() });
        observers.push(this);
      }
    } as unknown as typeof ResizeObserver;
    const root = document.querySelector<HTMLElement>('.sliderm');
    new Sliderm(root).destroy();
    expect(observers.length).toBe(0);

    root.remove();
    new Sliderm(root).destroy();
    expect(observers[0].disconnect).toHaveBeenCalledTimes(1);

    sliderm = new Sliderm(root, { columns: 2, preview: true });
    expect(observers[1].observe).toHaveBeenCalledWith(root);
    observers[1].callback();
    expect(observers[1].disconnect).not.toHaveBeenCalled();
    sliderm.slider.style.direction = 'rtl';
    document.body.append(root);
    observers[1].callback();
    expect(observers[1].disconnect).toHaveBeenCalledTimes(1);
    expect(root.classList.contains('sliderm--rtl')).toBe(true);
    expect(track().style.transform).toBe('translateX(calc(150.0000% + -120.0000px))');
    delete window.ResizeObserver;
  });
});
