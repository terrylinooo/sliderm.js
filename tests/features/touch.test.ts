import html from '../fixtures/html';
import touchEventFactory from '../fixtures/mock/touch-event-factory';
import Sliderm from '../../src/sliderm';
import { queue } from '../../src/utilities/await';

describe('Unit testing for module touch...', () => {
  let position = 0;
  let sliderm = null;

  beforeEach(() => {
    document.body.innerHTML = html();
    position = 0;
    sliderm = null;
  });

  /**
   * Dispatch real events with the given points, [x, y], and tell which ones are prevented.
   */
  const gesture = (points, last = 'touchend', fingers = 1) => {
    const types = ['touchstart', ...Array(points.length - 2).fill('touchmove'), last];
    return points.map(([clientX, clientY], index) => {
      const event = new Event(types[index], { bubbles: true, cancelable: true });
      const touch = { clientX, clientY, pageX: clientX, pageY: clientY };
      Object.assign(event, { changedTouches: [touch], touches: Array(fingers).fill(touch) });
      document
        .querySelector<HTMLElement>('.sliderm__slide:not(.sliderm__slide--clone)')
        .dispatchEvent(event);
      return event.defaultPrevented;
    });
  };

  const horizontal = (...points) => gesture(points.map((x) => [x, 100]));

  test('Scrolling, tapping and pinching are left to the browser.', () => {
    sliderm = new Sliderm('.sliderm', { loop: false });
    sliderm.slideTo(2);
    const tap = [[300, 100], [301, 101]]; // prettier-ignore
    const scroll = [[300, 100], [305, 50], [250, 20], [200, 10]]; // prettier-ignore
    const swipe = [[300, 100], [250, 100], [200, 100]]; // prettier-ignore

    expect(gesture(tap)).toEqual([false, false]);
    expect(gesture(scroll)).toEqual([false, false, false, false]);
    expect(gesture(swipe, 'touchend', 2)).toEqual([false, false, false]);
    expect(sliderm.getPosition()).toBe(2);

    // The browser has taken over.
    gesture(swipe, 'touchcancel');
    expect(sliderm.getPosition()).toBe(2);
    const end = new Event('touchend', { bubbles: true, cancelable: true });
    Object.assign(end, { changedTouches: [{ clientX: 100, clientY: 100 }] });
    sliderm.getItems()[0].dispatchEvent(end);
    expect(sliderm.getPosition()).toBe(2);

    // No scrolling, and no click on a link.
    expect(gesture(swipe)).toEqual([false, true, true]);
    expect(sliderm.getPosition()).toBe(3);
  });

  test('Swipe left and check the position number.', () => {
    sliderm = new Sliderm('.sliderm', {
      touch: true,
    });

    position = sliderm.getPosition();
    expect(position).toBe(1);

    const sliderEvent = sliderm.domEvents.filter((e) => e.events.touchstart !== undefined)[0];
    sliderEvent.mock('touchstart', touchEventFactory('touchstart', 'left', 0));
    sliderEvent.mock('touchmove', touchEventFactory('touchmove', 'left', 15));
    sliderEvent.mock('touchend', touchEventFactory('touchend', 'left', 30));
    position = sliderm.getPosition();
    expect(position).toBe(2);
  });

  test('Swipe right and check the position number.', () => {
    sliderm = new Sliderm('.sliderm', {
      touch: true,
      loop: true,
    });

    jest.useFakeTimers();

    position = sliderm.getPosition();
    expect(position).toBe(1);

    const sliderEvent = sliderm.domEvents.filter((e) => e.events.touchstart !== undefined)[0];
    sliderEvent.mock('touchstart', touchEventFactory('touchstart', 'right', 0));
    sliderEvent.mock('touchmove', touchEventFactory('touchmove', 'right', 15));
    sliderEvent.mock('touchend', touchEventFactory('touchend', 'right', 30));
    position = sliderm.getPosition();
    expect(position).toBe(8);

    queue(() => {
      position = sliderm.getPosition();
      expect(position).toBe(8);
    }, 2000);

    jest.runAllTimers();
  });

  test('Turn off the touch module.', () => {
    sliderm = new Sliderm('.sliderm', {
      touch: false,
    });
    expect(horizontal(300, 200, 100)).toEqual([false, false, false]);
    expect(sliderm.getPosition()).toBe(1);
  });

  test('Incorrect posture to swipe right.', () => {
    sliderm = new Sliderm('.sliderm', {
      touch: true,
      loop: true,
    });

    jest.useFakeTimers();

    position = sliderm.getPosition();
    expect(position).toBe(1);

    const sliderEvent = sliderm.domEvents.filter((e) => e.events.touchstart !== undefined)[0];
    sliderEvent.mock('touchstart', touchEventFactory('touchstart', 'right', 0));
    sliderEvent.mock('touchmove', touchEventFactory('touchmove', 'right', 2));
    sliderEvent.mock('touchend', touchEventFactory('touchend', 'right', 5));
    position = sliderm.getPosition();

    // The distance of swipe is too short, so the position won't be changed.
    expect(position).toBe(1);

    jest.runAllTimers();
  });

  test('A movement below the threshold is a tap, even without a touchmove.', () => {
    sliderm = new Sliderm('.sliderm', { loop: false });
    [5, 8, 9].forEach((distance) => {
      expect(horizontal(300, 300 - distance)).toEqual([false, false]);
      expect(horizontal(300, 300 - distance, 300 - distance)).toEqual([false, false, false]);
      expect(sliderm.getPosition()).toBe(1);
    });
    expect(horizontal(300, 290)).toEqual([false, true]);
    expect(sliderm.getPosition()).toBe(2);
    // Back to where it started: no swipe, and no click either because of the movement.
    expect(horizontal(300, 250, 299)).toEqual([false, true, false]);
    expect(sliderm.getPosition()).toBe(2);
  });

  test('The option threshold is the minimum distance.', () => {
    sliderm = new Sliderm('.sliderm', { _touch: { threshold: 50 } });
    expect(horizontal(300, 260, 251)).toEqual([false, false, false]);
    expect(sliderm.getPosition()).toBe(1);
    horizontal(300, 250);
    expect(sliderm.getPosition()).toBe(2);
  });

  test('A slow movement does not slide, and can still be a click.', () => {
    sliderm = new Sliderm('.sliderm');
    const now = jest.spyOn(Date, 'now');
    now.mockReturnValueOnce(0).mockReturnValueOnce(301);
    expect(horizontal(300, 288)).toEqual([false, false]);
    now.mockRestore();
    expect(sliderm.getPosition()).toBe(1);
  });

  test('The browser scrolls vertically and zooms.', () => {
    // jsdom doesn't know this property.
    const set = jest.spyOn(CSSStyleDeclaration.prototype, 'setProperty');
    sliderm = new Sliderm('.sliderm');
    expect(set).toHaveBeenCalledWith('touch-action', 'pan-y pinch-zoom');
    set.mockRestore();
  });

  test('The directions are the other way around in right-to-left languages.', () => {
    document.querySelector<HTMLElement>('.sliderm__slides').style.direction = 'rtl';
    sliderm = new Sliderm('.sliderm', { loop: false });
    horizontal(200, 300);
    expect(sliderm.getPosition()).toBe(2);
    horizontal(300, 200);
    expect(sliderm.getPosition()).toBe(1);
  });

  test('Elements in a slide that use the movement themselves.', () => {
    const swipe = [300, 250, 200];
    const slide = document.querySelector<HTMLElement>('.sliderm__slide');
    sliderm = new Sliderm('.sliderm', { loop: false });

    // A wide table.
    const size = (width) => ({ configurable: true, value: width });
    Object.defineProperty(slide, 'scrollWidth', size(900));
    Object.defineProperty(slide, 'clientWidth', size(300));
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(2);
    slide.style.overflowX = 'auto';
    expect(horizontal(...swipe)).toEqual([false, false, false]);
    expect(sliderm.getPosition()).toBe(2);
    // It isn't wider than the slide, so there is nothing to scroll.
    Object.defineProperty(slide, 'clientWidth', size(900));
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(3);
    sliderm.slideTo(2);
    slide.style.overflowX = '';

    // Only the elements inside of the container count.
    Object.defineProperty(sliderm.slider, 'scrollWidth', size(900));
    sliderm.slider.style.overflowX = 'auto';
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(3);
    sliderm.slideTo(2);

    // Another slider.
    const prevent = (e) => e.preventDefault();
    slide.addEventListener('touchmove', prevent);
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(2);
    slide.removeEventListener('touchmove', prevent);
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(3);

    Object.assign(slide, { type: 'range' });
    horizontal(...swipe);
    expect(sliderm.getPosition()).toBe(3);
  });

  test('The start of a touch does not delay scrolling.', () => {
    const add = jest.spyOn(Element.prototype, 'addEventListener');
    sliderm = new Sliderm('.sliderm');
    const passive = add.mock.calls
      .filter(([type]) => type.startsWith('touch'))
      .map(([type, , options]) => [type, (options as AddEventListenerOptions)?.passive]);
    add.mockRestore();
    expect(passive).toContainEqual(['touchstart', true]);
    expect(passive).toContainEqual(['touchmove', false]);
  });
});
