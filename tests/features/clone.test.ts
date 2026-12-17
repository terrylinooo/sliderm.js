import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';
import { cssSliderContainer, cssCloneItem } from '../../src/core/selector';

describe('Unit testing for module clone...', () => {
  let sliderm = null;

  beforeEach(() => {
    document.body.innerHTML = html(5);
    sliderm = null;
  });

  test('Check the cloned items.', () => {
    sliderm = new Sliderm('.sliderm', {
      columns: 4,
      loop: true,
    });

    const items = document.querySelector<HTMLElement>(`.${cssSliderContainer}`).children;

    // cloned items: 4 + original itmes: 5 + cloned itmes: 4
    expect(items.length).toBe(13);

    expect(items[0].classList.contains(cssCloneItem)).toBe(true);
    expect(items[1].classList.contains(cssCloneItem)).toBe(true);
    expect(items[2].classList.contains(cssCloneItem)).toBe(true);
    expect(items[3].classList.contains(cssCloneItem)).toBe(true);
    expect(items[4].classList.contains(cssCloneItem)).toBe(false);
    expect(items[5].classList.contains(cssCloneItem)).toBe(false);
    expect(items[6].classList.contains(cssCloneItem)).toBe(false);
    expect(items[7].classList.contains(cssCloneItem)).toBe(false);
    expect(items[8].classList.contains(cssCloneItem)).toBe(false);
    expect(items[9].classList.contains(cssCloneItem)).toBe(true);
    expect(items[10].classList.contains(cssCloneItem)).toBe(true);
    expect(items[11].classList.contains(cssCloneItem)).toBe(true);
    expect(items[12].classList.contains(cssCloneItem)).toBe(true);
    expect(items[13]).toBe(undefined);
  });

  test('Test to destory, the cloned items should be thoroughly removed.', () => {
    sliderm = new Sliderm('.sliderm', {
      columns: 4,
    });

    const items = document.querySelector<HTMLElement>(`.${cssSliderContainer}`).children;
    expect(items.length).toBe(13);

    sliderm.destory();

    const items2 = document.querySelector<HTMLElement>(`.${cssSliderContainer}`).children;
    expect(items2.length).toBe(5);
  });

  test('An extension can replace the module, which is called for each item.', () => {
    const calls = [];
    const extension = (instance, slider, ...args) => calls.push(args);
    Object.defineProperty(extension, 'name', { value: 'clone' });
    sliderm = new Sliderm('.sliderm', { extensions: [extension] });
    expect(calls).toEqual(sliderm.getItems().map((item, index) => [item, index]));
    // There is nothing before the first item.
    const transform = document
      .querySelector<HTMLElement>(`.${cssSliderContainer}`)
      .style.getPropertyValue('transform');
    expect(transform).toMatch(/calc\(-?0\.0000% /);
  });

  test('Elements that are not displayed are not slides.', () => {
    const slider = document.querySelector<HTMLElement>(`.${cssSliderContainer}`);
    slider.insertAdjacentHTML('afterbegin', '<template></template><style></style>');
    sliderm = new Sliderm('.sliderm', { columns: 4 });
    expect(sliderm.getItemCount()).toBe(5);
    expect(slider.style.transform).toContain('-100.0000%');
  });
});
