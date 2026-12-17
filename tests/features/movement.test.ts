import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';

const duration = 1000;

describe('Testing the movements...', () => {
  let sliderm = null;
  let realGetComputedStyle = null;

  // jsdom has no layout: cell 0 is at 0px, and each cell is 100px wide. `progress` is how far
  // a running transition has come.
  const mockLayout = (state) => {
    realGetComputedStyle = window.getComputedStyle;
    window.getComputedStyle = (node: HTMLElement) => {
      const { transform, transitionDuration } = node.style;
      const target = parseFloat(transform.replace(/^\D*?(-?[\d.]+)%.*$/, '$1')) || 0;
      const isRunning = parseFloat(transitionDuration) > 0 && state.now !== null;
      return {
        transform: `matrix(1, 0, 0, 1, ${(isRunning ? state.now : target / 25) * 100}, 0)`,
        paddingLeft: '0px',
        paddingRight: '0px',
        direction: 'ltr',
      } as CSSStyleDeclaration;
    };
  };

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = html(6);
    sliderm = null;
  });

  afterEach(() => {
    if (realGetComputedStyle) {
      window.getComputedStyle = realGetComputedStyle;
      realGetComputedStyle = null;
    }
  });

  test('Clicking quickly never leaves the slides.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    const next = document.querySelector<HTMLElement>('.sliderm__button--next');
    const previous = document.querySelector<HTMLElement>('.sliderm__button--previous');
    for (let i = 1; i <= 13; i += 1) {
      next.click();
      expect(sliderm.getPosition()).toBe((i % 6) + 1);
    }
    for (let i = 12; i >= 0; i -= 1) {
      previous.click();
      expect(sliderm.getPosition()).toBe((i % 6) + 1);
    }
    jest.runAllTimers();
    expect(sliderm.getPosition()).toBe(1);
  });

  test('An interrupted loop continues from the same place.', () => {
    const state = { now: null };
    mockLayout(state);
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    sliderm.slideTo(6);
    jest.runAllTimers();
    sliderm.slideTo('>');

    // Half way between the last slide in cell 9 and the clone of the first one in cell 10.
    state.now = -9.5;
    const moves = [];
    const { transform } = sliderm.modules;
    sliderm.modules.transform = (...args) => {
      moves.push(parseFloat(args[2].replace('calc(', '')) / -25);
      transform(...args);
    };
    sliderm.slideTo('>');
    // The same place is 6 cells before, and slide 2 is in cell 5.
    expect(moves.slice(-2)).toEqual([3.5, 5]);
  });

  test('The event slide.end is emitted when the slider has stopped.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    const log = [];
    sliderm.on('slide.start', () => log.push('start'));
    sliderm.on('slide.end', () => log.push('end'));

    sliderm.slideTo(3);
    jest.advanceTimersByTime(duration - 1);
    expect(log).toEqual(['start']);
    sliderm.slideTo(4);
    jest.runAllTimers();
    expect(log).toEqual(['start', 'start', 'end']);
  });

  test('A page that does not exist is ignored.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    sliderm.slideTo(2);
    [99, -1, 1.5, 'x', undefined, null, {}].forEach((page) => {
      sliderm.slideTo(page);
      jest.runAllTimers();
      expect(sliderm.getPosition()).toBe(2);
    });
    sliderm.slideTo('3');
    expect(sliderm.getPosition()).toBe(3);
  });

  test('The listeners do not pile up.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    const total = () => Object.values(sliderm.event.events).flat().length;
    const before = total();
    for (let i = 0; i < 50; i += 1) {
      sliderm.slideTo((i % 6) + 1);
    }
    expect(total()).toBe(before);
  });

  test('The module transform accepts pixels.', () => {
    sliderm = new Sliderm('.sliderm');
    sliderm.go('transform', -50);
    expect(document.querySelector<HTMLElement>('.sliderm__slides').style.transform).toBe(
      'translateX(-50px)',
    );
  });

  test('Right-to-left languages.', () => {
    document.querySelector<HTMLElement>('.sliderm__slides').style.direction = 'rtl';
    sliderm = new Sliderm('.sliderm', { columns: 4, loop: false, grouping: true });
    sliderm.slideTo(2);
    expect(sliderm.getRoot().classList.contains('sliderm--rtl')).toBe(true);
    expect(document.querySelector<HTMLElement>('.sliderm__slides').style.transform).toContain(
      'calc(100.0000%',
    );
  });

  test('An interrupted loop is kept within the slides.', () => {
    const state = { now: null };
    mockLayout(state);
    const moves = [];
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    const { transform } = sliderm.modules;
    sliderm.modules.transform = (...args) => {
      moves.push(parseFloat(args[2].replace('calc(', '')) / -25);
      transform(...args);
    };
    // Far behind: still at the first slide, in cell 4, on the way to the clone in cell 10.
    sliderm.slideTo(6);
    sliderm.slideTo('>');
    state.now = -4;
    sliderm.slideTo('>');
    expect(moves.slice(-2)).toEqual([-0, 5]);

    // The other way around: at the last slide, in cell 9, on the way to the clone in cell 3.
    sliderm.slideTo(1);
    sliderm.slideTo('<');
    state.now = -9;
    sliderm.slideTo('<');
    expect(moves.slice(-2)).toEqual([10, 8]);
  });

  test('A cloned page is replaced with the original one at the end.', () => {
    sliderm = new Sliderm('.sliderm', { columns: 4, duration });
    const { style } = document.querySelector<HTMLElement>('.sliderm__slides');
    sliderm.slideTo('<');
    expect(style.transform).toContain('-75.0000%');
    expect(style.transitionDuration).toBe('1000ms');
    jest.runAllTimers();
    expect(style.transform).toContain('-225.0000%');
    expect(style.transitionDuration).toBe('0ms');
  });

  test('An interrupted loop keeps a slide for the edge of the preview.', () => {
    const state = { now: null };
    mockLayout(state);
    sliderm = new Sliderm('.sliderm', { columns: 4, preview: true, duration });
    const transform = jest.spyOn(sliderm.modules, 'transform');
    sliderm.slideTo(6);
    sliderm.slideTo('>');
    state.now = -5;
    sliderm.slideTo('>');
    const axis = transform.mock.calls.slice(-2).map((args) => args[2]);
    expect(axis[0]).toContain('calc(-25.0000%');
    expect(axis[1]).toContain('calc(-150.0000%');
  });

  test('Only the position has a transition.', () => {
    const set = jest.spyOn(CSSStyleDeclaration.prototype, 'setProperty');
    sliderm = new Sliderm('.sliderm', { duration });
    expect(set).toHaveBeenCalledWith('transition-property', 'transform');
    set.mockRestore();
  });
});
