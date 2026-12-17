/* eslint-disable no-console */
import html from '../fixtures/html';
import { components, modules } from '../../src/core/extenstion';
import * as arrowOptions from '../../src/components/arrow/options';
import Sliderm from '../../src/sliderm';

describe('Testing for being bundled with a minifier...', () => {
  test('Sliderm should not depend on the function names.', () => {
    [modules, components, arrowOptions].forEach((functions) => {
      Object.values(functions).forEach((fn) => {
        Object.defineProperty(fn, 'name', { value: 't' });
      });
    });
    console.error = jest.fn();
    document.body.innerHTML = html();
    const sliderm = new Sliderm('.sliderm', { columns: 2 });
    sliderm.slideTo(3);

    expect(console.error).not.toHaveBeenCalled();
    expect(sliderm.getPosition()).toBe(3);
    expect(
      document.querySelector<HTMLElement>('.sliderm__button--next .sliderm__icon-right--regular'),
    ).not.toBe(null);
    expect(document.querySelectorAll<HTMLElement>('.sliderm__pagination').length).toBe(8);
  });
});
