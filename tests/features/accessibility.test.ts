import Sliderm from '../../src/sliderm';
import type { SlidermOptions } from '../../src/types';

const create = (options?: SlidermOptions) => {
  const slides = [1, 2, 3, 4, 5, 6].map((i) => {
    const link = `<a href="#${i}">${i}</a>`;
    return `<div class="sliderm__slide">${link}</div>`;
  });
  document.body.innerHTML = `<div class="sliderm"><div class="sliderm__slider">
    <div class="sliderm__slides">${slides.join('')}</div></div></div>`;
  return new Sliderm('.sliderm', { columns: 3, ...options });
};
const label = (selector) =>
  document.querySelector<HTMLElement>(selector).getAttribute('aria-label');
const texts = (selector) => {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
  return nodes.map((node) => node.textContent).join('');
};

describe('Testing the accessibility...', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    delete window.matchMedia;
  });

  test('The controls are buttons with names.', () => {
    create({ _labels: { next: '下一張', page: '第 {index} 頁，共 {total} 頁' } });
    document
      .querySelectorAll<HTMLElement>('[class*=button--], .sliderm__pagination')
      .forEach((node) => {
        expect(node.tagName).toBe('BUTTON');
        expect((node as HTMLButtonElement).type).toBe('button');
      });
    expect(label('.sliderm__button--previous')).toBe('Previous slide');
    expect(label('.sliderm__button--next')).toBe('下一張');
    expect(label('.sliderm__pagination')).toBe('第 1 頁，共 6 頁');
    expect(label('.sliderm__paginations')).toBe('Pagination');
    expect(label('.sliderm')).toBe('Carousel');
    expect(label('.sliderm__slide:not(.sliderm__slide--clone)')).toBe('Slide 1 of 6');
  });

  test('The names in the HTML are kept.', () => {
    document.body.innerHTML = `<div class="sliderm" role="region" aria-label="Cats">
      <div class="sliderm__slides"><div class="sliderm__slide" aria-labelledby="x"></div></div></div>`;
    const sliderm = new Sliderm('.sliderm');
    expect(label('.sliderm')).toBe('Cats');
    expect(sliderm.getRoot().getAttribute('role')).toBe('region');
    expect(label('.sliderm__slide')).toBe(null);
  });

  test('The current page is marked right away.', () => {
    const sliderm = create();
    sliderm.slideTo(3);
    const current = document.querySelectorAll<HTMLElement>('[aria-current=true]');
    expect(current.length).toBe(1);
    expect(current[0].getAttribute('aria-label')).toBe('Go to page 3');
    expect(current[0].getAttribute('data-active')).toBe('true');
  });

  test('Only the visible original slides can be reached.', () => {
    const sliderm = create();
    const link = 'a:not([tabindex="-1"])';
    const reachable = () => texts(`.sliderm__slide:not([aria-hidden=true]) ${link}`);
    const hidden = () => texts(`[aria-hidden=true] ${link}`);

    expect(reachable()).toBe('123');
    expect(hidden()).toBe('');
    sliderm.slideTo(3);
    expect(reachable()).toBe('345');
    sliderm.slideTo(6);
    expect(reachable()).toBe('6');
    expect(hidden()).toBe('');
    sliderm.updateOption('grouping', true);
    expect(reachable()).toBe('456');
  });

  test('The buttons tell when there is nothing more to slide.', () => {
    const sliderm = create({ loop: false });
    const state = (name) => {
      const button = document.querySelector<HTMLElement>(`.sliderm__button--${name}`);
      return button.getAttribute('aria-disabled');
    };
    const states = () => [state('previous'), state('next')];

    expect(states()).toEqual(['true', 'false']);
    sliderm.slideTo(4);
    expect(states()).toEqual(['false', 'true']);
  });

  test('The autoplay waits while a slide has the focus.', () => {
    const sliderm = create({ autoplay: true });
    document.querySelector<HTMLElement>('.sliderm__slide:not(.sliderm__slide--clone) a').focus();
    jest.advanceTimersByTime(12000);
    expect(sliderm.getPosition()).toBe(1);
    (document.activeElement as HTMLElement).blur();
    jest.advanceTimersByTime(5000);
    expect(sliderm.getPosition()).toBe(2);
    sliderm.destory();
  });

  test('Users who prefer reduced motion get no autoplay and no transition.', () => {
    window.matchMedia = jest.fn(() => ({ matches: true } as MediaQueryList));
    const sliderm = create({ autoplay: true });
    const end = jest.fn();
    jest.advanceTimersByTime(12000);
    expect(sliderm.getPosition()).toBe(1);
    sliderm.on('slide.end', end);
    sliderm.slideTo('<');
    expect(sliderm.getPosition()).toBe(6);
    expect(end).toHaveBeenCalledTimes(1);
    expect(sliderm.slider.style.transitionDuration).toBe('0ms');
    sliderm.destory();
  });

  test('The new slides are announced, unless they change by themselves.', () => {
    expect(create().slider.getAttribute('aria-live')).toBe('polite');
    const sliderm = create({ autoplay: true });
    expect(sliderm.slider.getAttribute('aria-live')).toBe('off');
    sliderm.destroy();
  });

  test('The clones and the empty items are hidden.', () => {
    const sliderm = create({ columns: 4, grouping: true });
    sliderm.getItems()[5].id = 'last';
    sliderm.updateOption('columns', 5);
    sliderm.slideTo(2);
    const added = document.querySelectorAll<HTMLElement>(
      '.sliderm__slide--clone, .sliderm__slide--empty',
    );
    expect(added.length).toBe(14);
    added.forEach((node) => {
      expect(node.getAttribute('aria-hidden')).toBe('true');
      expect(node.id).toBe('');
    });
    expect(
      document.querySelectorAll<HTMLElement>('.sliderm__slide:not([aria-hidden])').length,
    ).toBe(1);
    expect(label('#last')).toBe('Slide 6 of 6');
  });

  test('The names of the pages are up to date.', () => {
    const sliderm = create({ loop: false, _labels: { page: '{index}/{total}' } });
    expect(label('.sliderm__pagination')).toBe('1/4');
    sliderm.updateOption('columns', 1);
    expect(label('.sliderm__pagination')).toBe('1/6');
  });

  test('A slide that is moved away does not keep the focus.', () => {
    const sliderm = create();
    const link = sliderm.getItems()[1].firstChild as HTMLElement;
    const button = document.querySelector<HTMLElement>('.sliderm__button--next');
    const focus = jest.spyOn(sliderm.slider, 'focus');
    link.focus();
    sliderm.slideTo(2);
    expect(document.activeElement).toBe(link);
    sliderm.slideTo(3);
    expect(document.activeElement).toBe(sliderm.slider);
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });

    // Any other focus is left alone.
    button.focus();
    sliderm.slideTo(5);
    expect(document.activeElement).toBe(button);
    sliderm.destroy();
    expect(sliderm.slider.hasAttribute('tabindex')).toBe(false);
  });

  test('The autoplay goes on if only the container has the focus.', () => {
    const sliderm = create({ autoplay: true });
    (sliderm.getItems()[0].firstChild as HTMLElement).focus();
    sliderm.slideTo(4);
    jest.advanceTimersByTime(5000);
    expect(sliderm.getPosition()).toBe(5);
    sliderm.destroy();
  });

  test('The empty items of the last group are hidden from the start.', () => {
    const sliderm = create({ columns: 4, grouping: true });
    sliderm.slideTo(2);
    const hidden = sliderm.getItems().map((item) => item.getAttribute('aria-hidden'));
    expect(hidden.join()).toBe('true,true,true,true,,,true,true');
  });

  test('The slider and its slides are groups, unless they have a role already.', () => {
    const sliderm = create();
    expect(sliderm.getRoot().getAttribute('role')).toBe('group');
    expect(sliderm.getItems()[0].getAttribute('role')).toBe('group');
    document.body.innerHTML = `<div class="sliderm"><ul class="sliderm__slides">
      <li class="sliderm__slide"></li></ul></div>`;
    const [item] = new Sliderm('.sliderm').getItems();
    expect([item.hasAttribute('role'), item.hasAttribute('aria-label')]).toEqual([false, false]);
  });
});
