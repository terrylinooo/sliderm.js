/* eslint-disable no-console */
import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';

describe('Testing the HTML the slider is created from...', () => {
  test('A DOM element is accepted.', () => {
    document.body.innerHTML = html();
    const root = document.querySelector<HTMLElement>('.sliderm');
    const sliderm = new Sliderm(root, { columns: 2 });
    expect(sliderm.getRoot()).toBe(root);
    expect(sliderm.getItemCount()).toBe(8);
  });

  test('The slider container is missing.', () => {
    document.body.innerHTML = '<div class="sliderm"></div>';
    console.error = jest.fn();
    const sliderm = new Sliderm('.sliderm');
    expect(jest.mocked(console.error).mock.calls[0][0]).toBe(
      '[Sliderm] The DOM element ".sliderm__slides" is missing.',
    );
    expect(() => sliderm.slideTo(1)).not.toThrow();
  });

  [
    [0, 0],
    [1, 1],
    [3, 1],
  ].forEach(([slides, pages]) => {
    [{}, { loop: false }, { grouping: true }, { preview: true, loop: false }].forEach((options) => {
      test(`${slides} slides in 4 columns, ${JSON.stringify(options)}`, () => {
        jest.useFakeTimers();
        document.body.innerHTML = html(slides);
        const sliderm = new Sliderm('.sliderm', { columns: 4, ...options });
        ['>', '<', '<', 1, 2].forEach((page) => {
          sliderm.slideTo(page);
          jest.runAllTimers();
          expect(sliderm.getPosition()).toBe(1);
        });
        expect(document.querySelectorAll<HTMLElement>('.sliderm__slide').length).toBe(slides);
        expect(document.querySelectorAll<HTMLElement>('.sliderm__pagination').length).toBe(pages);
      });
    });
  });

  test('As many slides as columns, with the edges of both sides.', () => {
    document.body.innerHTML = html(2);
    const sliderm = new Sliderm('.sliderm', { columns: 2, preview: true });
    const text = Array.from(sliderm.slider.children).map((node) => node.textContent);
    expect(text.join('')).toBe('21212121');
  });

  test('The clones do not take over ids and form fields.', () => {
    document.body.innerHTML = html(2);
    const first = document.querySelector<HTMLElement>('.sliderm__slide');
    first.innerHTML = '<input id="x" name="y" type="radio" checked>';
    const sliderm = new Sliderm('.sliderm', { columns: 2 });
    expect(sliderm.getItemCount()).toBe(2);
    expect(document.querySelectorAll<HTMLElement>('input').length).toBe(3);
    expect(document.getElementById('x')).toBe(first.firstChild);
    expect(document.querySelectorAll<HTMLElement>('#x, [name=y]').length).toBe(1);
    expect((first.firstChild as HTMLInputElement).checked).toBe(true);
  });
});
