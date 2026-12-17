import Sliderm from '../../src/sliderm';
import type { SlidermOptions } from '../../src/types';

describe('Testing to bring a slide into view...', () => {
  const width = 100;
  let sliderm = null;

  const create = (options?: SlidermOptions) => {
    const slides = [1, 2, 3, 4, 5, 6].map(
      (i) => `<div class="sliderm__slide"><a id="s${i}" href="#x">${i}</a></div>`,
    );
    document.body.innerHTML = `<div class="sliderm"><div class="sliderm__slider">
      <div class="sliderm__slides">${slides.join('')}</div></div></div>`;
    sliderm = new Sliderm('.sliderm', { columns: 3, duration: 0, ...options });
  };

  /**
   * jsdom has no layout, so pretend that the browser has scrolled to a cell.
   */
  const scroll = (node, cells) => {
    const first = sliderm.getPage().offset() + (sliderm.getPosition() - 1) + cells;
    const rect = (left, right) => () => ({ left, right });
    Array.from(sliderm.slider.children).forEach((child, cell) => {
      const left = 500 + (cell - first) * width;
      Object.assign(child, { getBoundingClientRect: rect(left, left + width) });
    });
    Object.assign(sliderm.slider.parentElement, {
      getBoundingClientRect: rect(500, 500 + sliderm.getOption('columns') * width),
    });
    Object.assign(node, { scrollLeft: cells * width });
    node.dispatchEvent(new Event('scroll'));
  };

  afterEach(() => {
    sliderm.destroy();
    window.location.hash = '';
  });

  test('A hidden slide gets the focus.', () => {
    create();
    document.querySelector<HTMLElement>('#s5').focus();
    expect(sliderm.getPosition()).toBe(5);
    expect(document.activeElement.id).toBe('s5');
    sliderm.slideTo(1);
    document.querySelector<HTMLElement>('#s3').focus();
    expect(sliderm.getPosition()).toBe(1);

    sliderm.updateOption('grouping', true);
    document.querySelector<HTMLElement>('#s5').focus();
    expect(sliderm.getPosition()).toBe(2);
  });

  test('A slide is not moved away while it is being clicked.', () => {
    create();
    const link = document.querySelector<HTMLElement>('#s5');
    link.dispatchEvent(new Event('mousedown', { bubbles: true }));
    link.focus();
    expect(sliderm.getPosition()).toBe(1);
    // Unless the browser has to scroll to display it.
    scroll(sliderm.slider, 0.1);
    expect(sliderm.getPosition()).toBe(5);
  });

  test('The scroll position of all of the elements around the slides is reset.', () => {
    create();
    const { slider } = sliderm;
    [slider, slider.parentElement, sliderm.getRoot()].forEach((node) => {
      sliderm.slideTo(1);
      scroll(node, 0.2);
      expect(node.scrollLeft).toBe(0);
      expect(sliderm.getPosition()).toBe(1);
      scroll(node, 3);
      expect(node.scrollLeft).toBe(0);
      expect(sliderm.getPosition()).toBe(4);
    });
    // Resetting it causes another event, maybe while the slides are still moving.
    scroll(slider, 2);
    sliderm.slideTo(1);
    slider.dispatchEvent(new Event('scroll'));
    expect(sliderm.getPosition()).toBe(1);
    // To a clone: cells -3 to -1 are the slides 4 to 6.
    sliderm.slideTo(1);
    scroll(slider, -2);
    expect(sliderm.getPosition()).toBe(5);
  });

  test('More clones than items.', () => {
    create({ columns: 6, preview: true });
    // Cell 0 is another clone of the last item.
    scroll(sliderm.slider, -7);
    expect(sliderm.getPosition()).toBe(6);
  });

  test('The target is known.', () => {
    create({ grouping: true });
    const find = jest.spyOn(sliderm.slider, 'querySelector');
    const target = (id) => {
      sliderm.slideTo(1);
      find.mockImplementation(() => document.querySelector<HTMLElement>(id));
    };
    target('#s3');
    scroll(sliderm.slider, 2);
    expect(sliderm.getPosition()).toBe(1);
    target('#s4');
    scroll(sliderm.slider, 1);
    expect(sliderm.getPosition()).toBe(2);
    // An old target, which isn't where the browser has scrolled to.
    target('#s1');
    scroll(sliderm.slider, 3);
    expect(sliderm.getPosition()).toBe(2);
    // Nothing is displayed.
    target('#none');
    scroll(sliderm.slider, 50);
    expect(sliderm.getPosition()).toBe(1);
  });

  test('The page is opened with a link to a slide.', () => {
    create();
    sliderm.destroy();
    const { slider } = sliderm;
    const original = slider.querySelector.bind(slider);
    slider.querySelector = (selector) => original(selector === ':target' ? '#s4' : selector);
    slider.parentElement.scrollLeft = 300;
    sliderm = new Sliderm('.sliderm', { columns: 3 });
    expect(sliderm.getPosition()).toBe(4);
    expect(slider.parentElement.scrollLeft).toBe(0);
  });

  test('The group that has the most of what the browser has scrolled to.', () => {
    create({ columns: 4, grouping: true, loop: false });
    // The slides 3 to 6, and then 4 to 6.
    scroll(sliderm.slider, 2);
    expect(sliderm.getPosition()).toBe(1);
    scroll(sliderm.slider, 3);
    expect(sliderm.getPosition()).toBe(2);
  });

  test('The elements around the slides have no smooth scrolling.', () => {
    const set = jest.spyOn(CSSStyleDeclaration.prototype, 'setProperty');
    create();
    const calls = set.mock.calls.filter(([name]) => name === 'scroll-behavior');
    set.mockRestore();
    expect(calls).toEqual(Array(3).fill(['scroll-behavior', 'auto']));
  });

  test('The focus is more important than how far the browser has scrolled.', () => {
    create({ loop: false });
    document.querySelector<HTMLElement>('#s4').focus();
    expect(sliderm.getPosition()).toBe(4);
    // The slides are still at the first page.
    scroll(sliderm.slider, -2.9);
    expect(sliderm.getPosition()).toBe(4);
    expect(document.activeElement.id).toBe('s4');
  });
});
