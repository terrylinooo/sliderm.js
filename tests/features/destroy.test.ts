/* eslint-disable no-console */
import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';

describe('Testing to destroy a slider...', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllTimers();
    document.body.innerHTML = html();
  });

  test('During a transition, twice, and with the old name.', () => {
    const sliderm = new Sliderm('.sliderm', { columns: 4, autoplay: true });
    sliderm.slideTo('<');
    sliderm.destory();
    sliderm.destory();
    expect(jest.getTimerCount()).toBe(0);
    expect(() => jest.runAllTimers()).not.toThrow();
    expect(() => sliderm.destroy()).not.toThrow();
  });

  test('The original DOM is restored.', () => {
    const originals = [
      html(),
      `<div data-x="1"><div class="sliderm__slider"><ul class="sliderm__slides" aria-live="off"
        style="color: red; padding: 1px"><li class="sliderm__slide" tabindex="0" data-order="7">
        <a href="#1" tabindex="2">1</a></li><li class="sliderm__slide" aria-hidden="false"></li>
        <li class="sliderm__slide"></li></ul></div></div>`,
    ];
    originals.forEach((original) => {
      document.body.innerHTML = original;
      const before = document.body.innerHTML;
      const options = { columns: 2, preview: true, grouping: true };
      const sliderm = new Sliderm(document.body.firstElementChild, options);
      sliderm.slideTo('>');
      expect(document.body.innerHTML).not.toBe(before);
      sliderm.destroy();
      expect(document.body.innerHTML).toBe(before);
    });
  });

  test('No listeners are left.', () => {
    const add = jest.spyOn(EventTarget.prototype, 'addEventListener');
    const remove = jest.spyOn(EventTarget.prototype, 'removeEventListener');
    const sliderm = new Sliderm('.sliderm');
    sliderm.destroy();
    expect(add.mock.calls.length).toBeGreaterThan(0);
    expect(remove.mock.calls.length).toBe(add.mock.calls.length);
    add.mockRestore();
    remove.mockRestore();
  });

  test('The methods do nothing afterwards.', () => {
    console.error = jest.fn();
    const invalid = new Sliderm('.not-here');
    expect(jest.mocked(console.error).mock.calls[0][0]).toBe(
      '[Sliderm] The DOM ".not-here" is invalid.',
    );
    const destroyed = new Sliderm('.sliderm');
    destroyed.destroy();
    const before = document.body.innerHTML;

    [invalid, destroyed].forEach((sliderm) => {
      const handler = jest.fn();
      const cleanup = jest.fn();
      sliderm.slideTo('>');
      sliderm.go('slide', 2);
      sliderm.on('test', handler);
      sliderm.emit('test');
      sliderm.off('test', handler);
      sliderm.off('test');
      sliderm.updateOption('columns', 2);
      sliderm.updateCurrentItems();
      sliderm.updatePosition(1);
      sliderm.getPage().maximum();
      sliderm.adaptEvent(document.body).on('click', handler);
      sliderm.onCleanup('test', cleanup);
      document.body.click();
      sliderm.destroy();
      expect(handler).not.toHaveBeenCalled();
      expect(cleanup).toHaveBeenCalledTimes(1);
    });
    expect(document.body.innerHTML).toBe(before);
  });

  test('From an event handler.', () => {
    const sliderm = new Sliderm('.sliderm');
    const before = html();
    sliderm.on('destroy', () => sliderm.destroy());
    sliderm.on('slide.start', () => sliderm.destroy());
    sliderm.slideTo(2);
    expect(document.body.innerHTML).toBe(before);
    expect(sliderm.getPosition()).toBe(1);
  });

  test('From an extension, while the slider is initializing.', () => {
    const myComponent = (sliderm) => sliderm.destroy();
    const last = jest.fn();
    Object.defineProperty(last, 'name', { value: 'last' });
    const options = { myComponent: true, last: true, extensions: [myComponent, last] };
    const sliderm = new Sliderm('.sliderm', options);
    expect(sliderm.destroyed).toBe(true);
    expect(last).not.toHaveBeenCalled();
    expect(document.body.innerHTML).toBe(html());
  });

  test('Both events are emitted, and everything is cleaned up even if a handler throws.', () => {
    const sliderm = new Sliderm('.sliderm');
    const order = [];
    sliderm.on('destroy', () => order.push('destroy'));
    sliderm.on('destory', () => {
      order.push('destory');
      throw new Error('Oops');
    });
    expect(() => sliderm.destroy()).toThrow('Oops');
    expect(order).toEqual(['destroy', 'destory']);
    expect(document.body.innerHTML).toBe(html());
  });

  test('It can be initialized again.', () => {
    new Sliderm('.sliderm').destroy();
    const sliderm = new Sliderm('.sliderm', { columns: 2 });
    sliderm.slideTo(3);
    expect(sliderm.getPosition()).toBe(3);
    expect(document.querySelectorAll<HTMLElement>('.sliderm__button--next').length).toBe(1);
  });

  test('An error does not skip anything, and none is lost.', () => {
    const sliderm = new Sliderm('.sliderm', { autoplay: true });
    const done = jest.fn();
    const fail = (message) => () => {
      throw new Error(message);
    };
    console.error = jest.fn();
    sliderm.on('destroy', fail('1'));
    sliderm.on('destroy', done);
    sliderm.on('destory', fail('2'));
    sliderm.onCleanup('a', fail('3'));
    sliderm.onCleanup('b', done);
    expect(() => sliderm.destroy()).toThrow('1');
    expect(done).toHaveBeenCalledTimes(2);
    expect(jest.mocked(console.error).mock.calls.flat()).toEqual([
      '[Sliderm] Error: 2',
      '[Sliderm] Error: 3',
    ]);
    expect(document.body.innerHTML).toBe(html());
    expect(jest.getTimerCount()).toBe(0);
  });

  test('Only the original slides are left.', () => {
    const sliderm = new Sliderm('.sliderm', { columns: 3, grouping: true });
    const items = Array.from(document.querySelectorAll<HTMLElement>('.sliderm__slides > *')).filter(
      (node) => !node.matches('.sliderm__slide--clone, .sliderm__slide--empty'),
    );
    sliderm.destroy();
    expect(Array.from(sliderm.getItems())).toEqual(items);
  });

  test('Destroying the slider in a handler that was added before the built-in ones.', () => {
    const component = (instance) => instance.on('position.changed', () => instance.destroy());
    Object.defineProperty(component, 'name', { value: 'myComponent' });
    const sliderm = new Sliderm('.sliderm', { myComponent: true, extensions: [component] });
    expect(sliderm.destroyed).toBe(true);
    expect(document.body.innerHTML).toBe(html());
  });
});
