/* eslint-disable no-console */
import html from '../fixtures/html';
import demoComponent from '../fixtures/demo-component';
import demoModule from '../fixtures/demo-module';
import Sliderm from '../../src/sliderm';

describe('Unit testing for Slidem main class...', () => {
  let sliderm = null;

  beforeEach(() => {
    document.body.innerHTML = html();
    sliderm = null;
  });

  test('Test to initializ an invalid DOM selector.', () => {
    console.error = jest.fn();
    sliderm = new Sliderm('.hello');
    expect(jest.mocked(console.error).mock.calls[0][0]).toBe(
      '[Sliderm] The DOM ".hello" is invalid.',
    );
  });

  test('Test to use the method - updateCurrentItems, should return false after initializing.', () => {
    sliderm = new Sliderm('.sliderm');
    expect(sliderm.updateCurrentItems()).toBe(false);
  });

  test('Test to use the method - getOption, should return default if the option does not exist.', () => {
    sliderm = new Sliderm('.sliderm');
    expect(sliderm.getOption('option_not_exist', 'hello')).toBe('hello');
    expect(sliderm.getOption('option_not_exist.option', 'hello')).toBe('hello');
  });

  test('Test to use the method - updateOption.', () => {
    sliderm = new Sliderm('.sliderm');
    sliderm.updateOption('preview', false);
    expect(sliderm.getOption('preview')).toBe(false);
    sliderm.updateOption('preview', true);
    expect(sliderm.getOption('preview')).toBe(true);
    sliderm.updateOption('preview.edge', 50);
    expect(sliderm.getOption('preview.edge')).toBe(50);
    sliderm.updateOption('preview.edge', 60);
    expect(sliderm.getOption('preview.edge')).toBe(60);
    sliderm.updateOption('setting_not_exist.test', 60);
    expect(sliderm.getOption('setting_not_exist.test')).toBe(null);
  });

  test('Test to use the method - go.', () => {
    sliderm = new Sliderm('.sliderm');
    console.error = jest.fn();
    sliderm.go('module_not_exist');
    expect(jest.mocked(console.error).mock.calls[0][0]).toBe(
      '[Sliderm] Invalid module name: module_not_exist',
    );
  });

  test('Test to use the method - off', () => {
    sliderm = new Sliderm('.sliderm');
    const { events } = sliderm.event;
    expect(typeof events.initialized).toBe('object');
    sliderm.off('initialized');
    expect(typeof events.initialized).toBe('undefined');
  });

  test('Test to use the method - beforeMountExtensions', () => {
    console.log = jest.fn();

    sliderm = new Sliderm('.sliderm', {
      demoComponent: true,
      extensions: [demoComponent, demoModule],
    });

    expect(jest.mocked(console.log).mock.calls[0][0]).toBe('demoModule is executed.');
  });

  test('The state while the extensions are mounted, and of an invalid slider.', () => {
    const states = [];
    const state = (instance) => [
      instance.getItemCount(),
      instance.getItems().length,
      instance.getGroupCount(),
      instance.getPosition(),
      instance.updateCurrentItems(),
      instance.initialized,
      instance.destroyed,
    ];
    const component = (instance) => states.push(state(instance));
    Object.defineProperty(component, 'name', { value: 'myComponent' });
    sliderm = new Sliderm('.sliderm', { myComponent: true, extensions: [component] });
    expect(states).toEqual([[8, 8, 2, 1, true, false, false]]);

    console.error = jest.fn();
    expect(state(new Sliderm('.hello'))).toEqual([0, 0, 0, 1, false, false, true]);
  });

  test('Only the options about the layout rearrange the slides.', () => {
    sliderm = new Sliderm('.sliderm', { breakpoint: false });
    jest.spyOn(sliderm, 'go');
    sliderm.updateOption('arrow.size', 20);
    sliderm.updateOption('duration', 20);
    expect(sliderm.go).not.toHaveBeenCalled();
    sliderm.updateOption('columns', '3');
    expect(sliderm.go).toHaveBeenCalled();
    expect(sliderm.getOption('columns')).toBe(3);
  });
});
