import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';
import { cssPaginations } from '../../src/core/selector';

describe('Unit testing for component pagination...', () => {
  let position = 0;
  let sliderm = null;
  let pagination = null;
  let paginationItems = [];

  beforeEach(() => {
    document.body.innerHTML = html();
    position = 0;
    sliderm = null;
    pagination = null;
    paginationItems = [];
  });

  test('Turn the component pagination off, the DOM should not exist.', () => {
    sliderm = new Sliderm('.sliderm', {
      pagination: false,
    });

    pagination = document.querySelector<HTMLElement>(`.${cssPaginations}`);
    expect(pagination).toBeNull();
  });

  test('Turn the component arrow on, the DOM should exist.', () => {
    sliderm = new Sliderm('.sliderm', {
      pagination: true,
    });

    pagination = document.querySelector<HTMLElement>(`.${cssPaginations}`);
    expect(pagination).toBeInstanceOf(HTMLDivElement);
  });

  test('Click the pagination button and check the position number.', () => {
    sliderm = new Sliderm('.sliderm', {
      arrow: true,
    });

    paginationItems = Array.from(document.querySelector(`.${cssPaginations}`).children);

    jest.spyOn(sliderm, 'go');
    expect(sliderm.go).toHaveBeenCalledTimes(0);
    position = sliderm.getPosition();
    expect(position).toBe(1);
    paginationItems[2].click();
    position = sliderm.getPosition();
    expect(position).toBe(3);
    expect(sliderm.go).toHaveBeenCalled();
  });

  test('The buttons are kept while sliding, because one of them could have the focus.', () => {
    sliderm = new Sliderm('.sliderm');
    const before = Array.from(document.querySelector<HTMLElement>(`.${cssPaginations}`).children);
    sliderm.slideTo(3);
    expect(Array.from(document.querySelector<HTMLElement>(`.${cssPaginations}`).children)).toEqual(
      before,
    );
    expect(before.every((node) => node.isConnected)).toBe(true);
  });

  test('A click between the buttons does nothing.', () => {
    sliderm = new Sliderm('.sliderm');
    document.querySelector<HTMLElement>(`.${cssPaginations}`).click();
    expect(sliderm.getPosition()).toBe(1);
  });

  test('The colors can be changed.', () => {
    sliderm = new Sliderm('.sliderm', { _pagination: { color: 'red' } });
    const { style } = document.querySelector<HTMLElement>(`.${cssPaginations}`);
    expect(style.getPropertyValue('--sliderm-pagination-color')).toBe('red');
    expect(style.getPropertyValue('--sliderm-pagination-active-color')).toBe('#00a0a0');
  });
});
