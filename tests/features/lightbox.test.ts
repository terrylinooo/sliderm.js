import html from '../fixtures/html';
import Sliderm from '../../src/sliderm';
import lightbox from '../../src/lightbox';
import effects from '../../src/effects';
import type { SlidermOptions } from '../../src/types';

describe('Testing the lightbox...', () => {
  let sliderm: Sliderm = null;
  let resized: () => void = null;

  const create = (options: SlidermOptions = {}, contents: string[] = []) => {
    document.body.innerHTML = html(4);
    document.querySelectorAll('.sliderm__slide').forEach((slide, index) => {
      Object.assign(slide, {
        innerHTML: contents[index] ?? `<img src="${index}.jpg" alt="${index}">`,
      });
    });
    sliderm = new Sliderm('.sliderm', {
      columns: 1,
      lightbox: true,
      extensions: [lightbox],
      ...options,
    });
    return sliderm;
  };
  const dialog = () => document.querySelector('dialog');
  const buttons = () =>
    sliderm.getItems().map((item) => item.querySelector<HTMLElement>('.sliderm__zoom'));
  const shown = () => dialog().querySelector('img').getAttribute('src');
  const find = (name: string) => dialog().querySelector<HTMLElement>(`.sliderm__lightbox-${name}`);
  const press = (key: string) => dialog().dispatchEvent(new KeyboardEvent('keydown', { key }));
  const touch = (type: string, values: object) =>
    dialog().dispatchEvent(Object.assign(new Event(type), values));
  const swipe = (x: number, y = 0, count = 1) => {
    touch('touchstart', { touches: Array(count).fill({ clientX: 0, clientY: 0 }) });
    touch('touchend', { changedTouches: [{ clientX: x, clientY: y }] });
  };

  beforeEach(() => {
    // Everything that jsdom doesn't have.
    Object.assign(HTMLDialogElement.prototype, {
      showModal() {
        this.open = true;
      },
      close() {
        this.open = false;
        this.dispatchEvent(new Event('close'));
      },
    });
    window.ResizeObserver = function ResizeObserver(callback: typeof resized) {
      resized = callback;
      Object.assign(this, { observe: jest.fn(), disconnect: jest.fn() });
    } as never;
  });

  afterEach(() => {
    sliderm?.destroy();
    jest.restoreAllMocks();
    delete window.visualViewport;
  });

  test('It is off by default.', () => {
    create({ lightbox: undefined });
    expect(sliderm.getOption('lightbox')).toBe(false);
    expect(document.querySelector('dialog, .sliderm__zoom')).toBe(null);
  });

  test.each(['image', 'button'] as const)('It can be opened by the %s.', (trigger) => {
    create({ _lightbox: { trigger } });
    const open = jest.fn();
    sliderm.on('lightbox.open', open);
    expect(buttons()[1].className).toBe(`sliderm__zoom sliderm__zoom--${trigger}`);
    expect(buttons()[1].getAttribute('aria-label')).toBe('Enlarge image 2: 1');
    document.querySelector('img').click();
    expect(dialog().open).toBe(false);
    buttons()[1].click();
    expect(dialog().open).toBe(true);
    expect(shown()).toContain('1.jpg');
    expect(find('counter').textContent).toBe('2 / 4');
    expect(open).toHaveBeenCalledTimes(1);
  });

  test('The button is placed on the photo, also on the cloned ones.', () => {
    create({ _lightbox: { trigger: 'button' } });
    const rect = { left: 10, top: 20, width: 300, height: 200 };
    jest
      .spyOn(HTMLImageElement.prototype, 'getBoundingClientRect')
      .mockReturnValue(rect as DOMRect);
    resized();
    const all = document.querySelectorAll<HTMLElement>('.sliderm__zoom');
    expect(all.length).toBe(6);
    all.forEach(({ style }) => expect([style.left, style.top]).toEqual(['310px', '220px']));
    sliderm.destroy();

    create();
    resized();
    const { left, top, width, height } = buttons()[0].style;
    expect([left, top, width, height]).toEqual(['10px', '20px', '300px', '200px']);
  });

  test('The slide is the reference for the position of the button.', () => {
    const original = window.getComputedStyle;
    jest
      .spyOn(window, 'getComputedStyle')
      .mockImplementation((node) => Object.assign(original(node), { position: 'static' }));
    create();
    expect(sliderm.getItems()[0].style.position).toBe('relative');
  });

  test('A cloned slide opens the original photo.', () => {
    create();
    const clones = document.querySelectorAll<HTMLElement>('.sliderm__slide--clone .sliderm__zoom');
    clones[0].click();
    expect(shown()).toContain('3.jpg');
    dialog().close();
    clones[1].click();
    expect(shown()).toContain('0.jpg');
  });

  test('It finds the file and the caption.', () => {
    create({}, [
      '<figure><img src="a.jpg" data-full="full.jpg"><figcaption> Text </figcaption></figure>',
      '<a href="big.PNG?1"><img src="b.jpg" data-caption="Own"></a>',
      '<p>No photo</p>',
      '<a href="page.html"><img src="d.jpg"></a>',
    ]);
    buttons()[0].click();
    expect([shown(), find('caption').textContent]).toEqual(['full.jpg', 'Text']);
    press('ArrowRight');
    expect([shown(), find('caption').textContent]).toEqual(['http://localhost/big.PNG?1', 'Own']);
    press('ArrowRight');
    expect(shown()).toBe('http://localhost/d.jpg');
    expect(find('caption').hidden).toBe(true);
    expect(find('counter').textContent).toBe('3 / 3');
    expect(buttons()[2]).toBe(null);
    sliderm.destroy();

    create({ _lightbox: { caption: false } }, ['<img src="a.jpg" data-caption="Own">', '', '', '']);
    buttons()[0].click();
    expect(find('caption').hidden).toBe(true);
    expect([find('counter').hidden, find('next').hidden]).toEqual([true, true]);
    press('ArrowRight');
    expect(shown()).toContain('a.jpg');
  });

  test('It moves with buttons, keys and swipes.', () => {
    create();
    buttons()[0].click();
    const expectPhoto = (index: number) => expect(shown()).toContain(`${index}.jpg`);
    find('next').click();
    expectPhoto(1);
    find('previous').click();
    press('ArrowLeft');
    expectPhoto(3);
    press('a');
    swipe(-100);
    expectPhoto(0);
    swipe(100);
    expectPhoto(3);
    swipe(-20);
    swipe(-100, 200);
    swipe(-100, 0, 2);
    window.visualViewport = { scale: 2 } as VisualViewport;
    swipe(-100);
    expectPhoto(3);

    sliderm.slider.style.direction = 'rtl';
    window.visualViewport = { scale: 1 } as VisualViewport;
    press('ArrowRight');
    expectPhoto(2);
    swipe(-100);
    expectPhoto(1);
  });

  test('It ends at the last photo without a loop.', () => {
    create({ loop: false });
    buttons()[0].click();
    expect(find('previous').getAttribute('aria-disabled')).toBe('true');
    find('previous').click();
    expect(shown()).toContain('0.jpg');
    for (let i = 0; i < 5; i += 1) {
      find('next').click();
    }
    expect(shown()).toContain('3.jpg');
    expect(find('next').getAttribute('aria-disabled')).toBe('true');
  });

  test('The slider shows the same photo after it has been closed.', () => {
    create();
    const close = jest.fn();
    sliderm.on('lightbox.close', close);
    buttons()[0].click();
    sliderm.slideTo('>');
    expect(sliderm.getPosition()).toBe(1);
    find('next').click();
    find('next').click();
    find('close').click();
    expect(sliderm.getPosition()).toBe(3);
    expect(document.activeElement).toBe(buttons()[2]);
    expect(close).toHaveBeenCalledTimes(1);
    sliderm.slideTo('>');
    expect(sliderm.getPosition()).toBe(4);
  });

  test('A click beside the photo closes it.', () => {
    create();
    buttons()[0].click();
    dialog().querySelector('img').click();
    expect(dialog().open).toBe(true);
    find('figure').click();
    expect(dialog().open).toBe(false);
    buttons()[0].click();
    dialog().click();
    expect(dialog().open).toBe(false);
  });

  test('The page behind it is not scrolled, but it can be zoomed.', () => {
    create();
    const wheel = (ctrlKey: boolean) => {
      const event = new WheelEvent('wheel', { ctrlKey, cancelable: true });
      dialog().dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect([wheel(false), wheel(true)]).toEqual([true, false]);
  });

  test('The texts can be translated.', () => {
    create({ _labels: { enlarge: 'Open {index}', close: 'Bye' } }, ['<img src="a.jpg">']);
    expect(buttons()[0].getAttribute('aria-label')).toBe('Open 1');
    expect(find('close').getAttribute('aria-label')).toBe('Bye');
  });

  test('Nothing is left after destroying it, or if it cannot be used.', () => {
    create({ effect: 'cube', extensions: [effects, lightbox] });
    buttons()[0].click();
    sliderm.destroy();
    expect(document.querySelector('dialog, button, [style]')).toBe(null);

    create({}, ['', '', '', '']);
    expect(dialog()).toBe(null);
    sliderm.destroy();

    const { HTMLDialogElement: original } = window;
    delete window.HTMLDialogElement;
    create();
    expect(document.querySelector('dialog, .sliderm__zoom')).toBe(null);
    window.HTMLDialogElement = original;
  });
});
