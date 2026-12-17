/* eslint-disable no-console */
import EventAdapter from '../../src/core/events/event-adapter';
import { cssSliderWrapper } from '../../src/core/selector';
import html from '../fixtures/html';

describe('Unit testing for the class EventAdapter...', () => {
  let event = null;

  beforeEach(() => {
    document.body.innerHTML = html();
    const wrapper = document.querySelector<HTMLElement>(`.${cssSliderWrapper}`);
    event = new EventAdapter(wrapper);
  });

  test('Check the function - on, off, emit and destory.', () => {
    const handler = () => {
      console.log('Handler called.');
    };
    event.on('initialize', handler);
    event.on('initialized', handler);

    console.log = jest.fn();
    event.emit('initialize');
    expect(jest.mocked(console.log).mock.calls[0][0]).toBe('Handler called.');

    console.log = jest.fn();
    event.off('initialize', handler);
    event.emit('initialize');
    expect(typeof jest.mocked(console.log).mock.calls[0]).toBe('undefined');

    console.log = jest.fn();
    event.emit('initialized');
    expect(jest.mocked(console.log).mock.calls[0][0]).toBe('Handler called.');

    event.destory();

    console.log = jest.fn();
    event.emit('initialized');
    expect(console.log).not.toHaveBeenCalled();
  });

  test('Several handlers of the same event are all removed.', () => {
    const first = jest.fn();
    const second = jest.fn();
    event.on('click', first);
    event.on('click', second);
    event.emit('click');
    event.off('click', first);
    event.emit('click');
    event.off('unknown');
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(2);

    event.destroy();
    event.on('click', first);
    document.querySelector<HTMLElement>(`.${cssSliderWrapper}`).click();
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(2);
  });
});
