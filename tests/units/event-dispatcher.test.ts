/* eslint-disable no-console */
import EventDispatcher from '../../src/core/events/event-dispatcher';

describe('Unit testing for the class EventDispatcher...', () => {
  let event = null;

  beforeEach(() => {
    event = new EventDispatcher();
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

  test('A listener can be removed while the event is emitted.', () => {
    const last = jest.fn();
    const first = () => event.off('slide', first);
    event.on('slide', first);
    event.on('slide', last);
    event.emit('slide');
    event.emit('slide');
    expect(last).toHaveBeenCalledTimes(2);
    expect(() => event.off('unknown', first)).not.toThrow();
  });
});
