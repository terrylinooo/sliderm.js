/**
 * The tests that need a real layout, which jsdom doesn't have. They are run by run.js, or by
 * opening index.html in any browser. The files in the directory `dist` are tested.
 */
const wait = (time) => {
  const start = (resolve) => {
    setTimeout(resolve, time);
  };
  return new Promise(start);
};
const results = [];

const check = (name, received, expected) => {
  const [a, b] = [received, expected].map((value) => JSON.stringify(value));
  results.push(a === b ? `ok   ${name}` : `FAIL ${name}: ${a} instead of ${b}`);
};

const link = (i) => `<a id="s${i}" href="#x${i}" style="display:block;height:50px">${i}</a>`;

/**
 * Create a slider in a page of its own, with the given width.
 */
const open = async (width, options, setup = {}) => {
  const { count = 6, content = link, css = '', attr = '', tag = 'div' } = setup;
  const frame = document.createElement('iframe');
  const contents = Array.from({ length: count }, (_, i) => content(i + 1));
  const slides = contents
    .map((html, i) => `<div class="sliderm__slide" data-n="${i + 1}">${html}</div>`)
    .join('');
  frame.style.cssText = `width: ${width}px; height: 300px; border: 0`;
  frame.srcdoc = `<!doctype html><html ${attr}>
    <link rel="stylesheet" href="../../dist/css/sliderm.css">
    <link rel="stylesheet" href="../../dist/css/sliderm-lightbox.css"><style>body{margin:0}${css}</style>
    <${tag}><div class="sliderm"><div class="sliderm__slider">
    <div class="sliderm__slides">${slides}</div></div></div></${tag}>
    <script src="../../dist/js/sliderm.js"></script>
    <script src="../../dist/js/sliderm-effects.js"></script>
    <script src="../../dist/js/sliderm-lightbox.js"></script></html>`;
  document.body.append(frame);
  await new Promise((resolve) => {
    frame.onload = resolve;
  });
  const page = frame.contentWindow;
  const extensions = [page.SlidermEffects, page.SlidermLightbox];
  const slider = new page.Sliderm('.sliderm', { duration: 100, extensions, ...options });

  /**
   * The slides that are completely visible, and whether the first one is at the very start.
   */
  const visible = () => {
    const box = page.document.querySelector('.sliderm__slider');
    const { left, right } = box.getBoundingClientRect();
    const style = page.getComputedStyle(slider.slider);
    const start = left + Number.parseFloat(style.paddingLeft);
    const end = right - Number.parseFloat(style.paddingRight);
    const shown = Array.from(page.document.querySelectorAll('.sliderm__slide'))
      .map((node) => [node.dataset.n, node.getBoundingClientRect()])
      .filter(([, rect]) => rect.left > start - 1 && rect.right < end + 1);
    return shown.map(([n]) => n).join('');
  };
  return { frame, page, slider, visible, close: () => frame.remove() };
};

const tests = {
  'The content and other styles do not change the width of a slide': async () => {
    const contents = {
      'fixed width': (i) => `<div style="width:500px">${i}</div>`,
      nowrap: (i) => `<p style="white-space:nowrap">${i} ${'title '.repeat(30)}</p>`,
      word: (i) => `<h2>${i}${'long'.repeat(30)}</h2>`,
      iframe: () => '<iframe width="560" height="50"></iframe>',
    };
    const styles = {
      margin: '.sliderm__slide{margin:0 7px}',
      'max-width': '.sliderm__slide{max-width:50px}',
      'min-width': '.sliderm__slide{min-width:450px}',
      border: '.sliderm__slide{border:5px solid;box-sizing:content-box}',
      gap: '.sliderm__slides{gap:20px;justify-content:center;border:3px solid}',
    };
    const cases = [
      ...Object.keys(contents).map((name) => [name, { content: contents[name] }]),
      ...Object.keys(styles).map((name) => [name, { css: styles[name] }]),
    ];
    for (let i = 0; i < cases.length; i += 1) {
      const [name, setup] = cases[i];
      // eslint-disable-next-line no-await-in-loop
      const { slider, visible, close } = await open(700, { columns: 2, duration: 0 }, setup);
      const seen = [visible()];
      slider.slideTo(4);
      seen.push(visible());
      slider.slideTo(6);
      seen.push(visible());
      check(name, seen, ['12', '45', '61']);
      close();
    }
  },

  'Resizing in both directions': async () => {
    const { frame, page, slider, visible } = await open(
      1200,
      { columns: 3, grouping: true, duration: 0 },
      { count: 9 },
    );
    slider.slideTo(2);
    const seen = [visible()];
    const widths = [700, 400, 700, 1200];
    for (let i = 0; i < widths.length; i += 1) {
      frame.style.width = `${widths[i]}px`;
      await wait(100); // eslint-disable-line no-await-in-loop
      seen.push(visible());
    }
    check('The first slide of the page stays', seen, ['456', '34', '4', '34', '456']);
    page.document.querySelector('.sliderm').style.width = '333px';
    check('Only the container changes', visible(), '456');
  },

  'The focus and link targets': async () => {
    const { page, slider, visible } = await open(1200, { columns: 3 });
    const box = page.document.querySelector('.sliderm__slider');
    const state = () => [visible(), slider.getPosition(), box.scrollLeft];

    slider.slideTo('>');
    page.document.querySelector('#s4').focus();
    await wait(400);
    check('Focus a slide that is arriving', state(), ['234', 2, 0]);

    page.document.querySelector('#s6').focus();
    await wait(400);
    check('Focus a hidden slide', state(), ['612', 6, 0]);
    check('It keeps the focus', page.document.activeElement.id, 's6');

    slider.slideTo(2);
    await wait(400);
    check('The focus leaves a hidden slide', page.document.activeElement === slider.slider, true);
    check('without scrolling', state(), ['234', 2, 0]);

    page.document.querySelector('#s6').scrollIntoView();
    await wait(400);
    check('scrollIntoView', [visible().includes('6'), box.scrollLeft], [true, 0]);
  },

  'A required field in a hidden slide': async () => {
    const setup = { tag: 'form', count: 3, content: (i) => `<input id="f${i}" required>` };
    for (let columns = 1; columns <= 2; columns += 1) {
      const options = { columns, loop: false, duration: 600 };
      // eslint-disable-next-line no-await-in-loop
      const { page, slider, visible, close } = await open(800, options, setup);
      for (let i = 1; i <= columns; i += 1) {
        page.document.querySelector(`#f${i}`).value = 'x';
      }
      page.document.querySelector('form').requestSubmit();
      await wait(1000); // eslint-disable-line no-await-in-loop
      check(
        `${columns} columns`,
        [page.document.activeElement.id, slider.getPosition(), visible()],
        [`f${columns + 1}`, 2, ['2', '23'][columns - 1]],
      );
      close();
    }
  },

  'Smooth scrolling': async () => {
    const css = '*{scroll-behavior:smooth}';
    const { page, slider, visible } = await open(1200, { columns: 3, duration: 400 }, { css });
    const field = page.document.querySelector('#s5');
    field.focus({ preventScroll: true });
    field.scrollIntoView({ behavior: 'smooth', block: 'center' });
    await wait(900);
    check('The focus', [page.document.activeElement.id, visible()], ['s5', '561']);
    field.blur();
    for (let i = 0; i < 2; i += 1) {
      slider.slideTo(1);
      await wait(600); // eslint-disable-line no-await-in-loop
      // The frame has no address of its own, but the link works, also for the second time.
      const anchor = page.document.createElement('a');
      anchor.href = 'about:srcdoc#s5';
      page.document.body.append(anchor);
      anchor.click();
      await wait(900); // eslint-disable-line no-await-in-loop
      check('A link to a slide', [page.location.hash, visible()], ['#s5', '561']);
    }
  },

  'Changing the preview while sliding': async () => {
    const options = { columns: 3, duration: 400 };
    const css = '.sliderm__slides{transition:all 0s}';
    const { slider, visible } = await open(1200, options, { css });
    slider.slideTo('<');
    await wait(100);
    slider.updateOption('preview', true);
    await wait(600);
    check('on', visible(), '612');
    slider.slideTo('>');
    await wait(100);
    slider.updateOption('preview.edge', 90);
    await wait(600);
    check('edge', visible(), '123');
  },

  'An element that is added to the page later': async () => {
    for (let i = 0; i < 2; i += 1) {
      const attr = ['', 'dir="rtl"'][i];
      // eslint-disable-next-line no-await-in-loop
      const { page, slider, visible, close } = await open(1200, {}, { attr });
      const root = slider.getRoot();
      slider.destroy();
      root.remove();
      const later = new page.Sliderm(root, { columns: 3, preview: true, duration: 100 });
      later.slideTo(2);
      await wait(100); // eslint-disable-line no-await-in-loop
      page.document.body.append(root);
      await wait(300); // eslint-disable-line no-await-in-loop
      const isRtl = root.classList.contains('sliderm--rtl');
      check(attr || 'ltr', [visible(), isRtl], ['234', i === 1]);
      close();
    }
  },

  'Right-to-left': async () => {
    const { page, slider, visible } = await open(1200, { columns: 3 }, { attr: 'dir="rtl"' });
    const box = page.document.querySelector('.sliderm__slider');
    slider.slideTo('>');
    await wait(300);
    check('Next', visible(), '234');
    page.document.querySelector('#s6').focus();
    await wait(400);
    check('Focus a hidden slide', [visible(), box.scrollLeft], ['612', 0]);
  },

  Touch: async () => {
    if (typeof Touch === 'undefined') {
      results.push('skip This browser has no touch events.');
      return;
    }
    const { page, slider } = await open(400, {});
    const target = page.document.querySelector('#s1');
    const send = (type, clientX) => {
      const touch = new page.Touch({ identifier: 1, target, clientX, clientY: 20 });
      const touches = type === 'touchend' ? [] : [touch];
      const options = { changedTouches: [touch], touches, bubbles: true, cancelable: true };
      const event = new page.TouchEvent(type, options);
      target.dispatchEvent(event);
      return event.defaultPrevented;
    };
    // Browsers withhold short movements, so there is no touchmove.
    const tap = (distance) => {
      slider.slideTo(1);
      send('touchstart', 200);
      return [send('touchend', 200 - distance), slider.getPosition()];
    };
    check('0px is a tap', tap(0), [false, 1]);
    check('5px is a tap', tap(5), [false, 1]);
    check('9px is a tap', tap(9), [false, 1]);
    check('12px is a swipe', tap(12), [true, 2]);
    check('-12px is a swipe', tap(-12), [true, 6]);
    check('50px is a swipe', tap(50), [true, 2]);
  },

  'Vertical scrolling': async () => {
    const { page, slider } = await open(400, {});
    check('touch-action', page.getComputedStyle(slider.slider).touchAction, 'pan-y pinch-zoom');
  },

  'A quick loop': async () => {
    const { page, slider, visible } = await open(900, { columns: 2, preview: true, duration: 300 });
    const box = page.document.querySelector('.sliderm__slider').getBoundingClientRect();
    let blanks = 0;
    for (let i = 0; i < 20; i += 1) {
      slider.slideTo('>');
      await wait(40); // eslint-disable-line no-await-in-loop
      const rects = Array.from(slider.slider.children).map((node) => node.getBoundingClientRect());
      const isFilled = rects[0].left < box.left + 1 && rects.pop().right > box.right - 1;
      blanks += isFilled ? 0 : 1;
    }
    await wait(500);
    check('Never blank', [blanks, slider.getPosition(), visible()], [0, 3, '34']);
  },

  Effects: async () => {
    const picture = `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="red"/></svg>',
    )}`;
    const photo = (i) => `<img src="${picture}" data-depth="${picture}"><p id="p${i}">${i}</p>`;
    /* eslint-disable no-await-in-loop */
    const { names } = window.SlidermEffects;
    const needWebGL = names.slice(names.indexOf('ripple'));
    const cases = [
      ...names.map((name) => [name, true]),
      ...['cube', 'star', 'shatter', 'burn', 'depth'].map((name) => [name, false]),
    ];
    for (let i = 0; i < cases.length; i += 1) {
      const [effect, hasPhotos] = cases[i];
      const content = hasPhotos ? photo : link;
      const { page, slider, visible, close } = await open(400, { columns: 1, effect }, { content });
      const log = [];
      slider.on('slide.start', () => log.push('start'));
      slider.on('slide.end', () => log.push('end'));
      const stages = () => page.document.querySelectorAll('[inert]').length;
      slider.slideTo('<');
      const painted = page.document.querySelectorAll('[inert] canvas').length;
      const state = [stages(), slider.getPosition(), log.join()];
      slider.slideTo('>');
      slider.slideTo('>');
      await wait(250);
      const title = `${effect} with ${hasPhotos ? 'photos' : 'text'}`;
      check(`${title} starts`, state, [1, 6, 'start']);
      check(`${title} ends`, [stages(), visible(), log.join()], [0, '2', 'start,start,start,end']);
      check(`${title} uses WebGL`, painted, hasPhotos && needWebGL.includes(effect) ? 1 : 0);
      slider.slideTo('>');
      slider.destroy();
      const left = page.document.querySelectorAll('[inert], canvas, [style]:not(a)').length;
      check(`${title} leaves nothing`, left, 0);
      close();
    }
    /* eslint-enable no-await-in-loop */
  },

  'Effects with round corners': async () => {
    const picture = `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="red"/></svg>',
    )}`;
    const content = () =>
      `<img src="${picture}" style="display:block;width:100%;border-radius:10% / 20px">`;
    const run = async (effect) => {
      const { page, slider, close } = await open(400, { columns: 1, effect }, { content });
      slider.slideTo('>');
      const layer = page.document.querySelector('[inert]');
      const radius = page.getComputedStyle(layer.querySelector(':scope > div')).borderRadius;
      const canvas = layer.querySelector('canvas');
      const { width } = page.document.querySelector('.sliderm__slide img').getBoundingClientRect();
      check(`The stage of ${effect} is round`, radius, `${width / 10}px / 20px`);
      check(
        `The canvas of ${effect} is round`,
        canvas ? page.getComputedStyle(canvas).clipPath.startsWith('path(') : null,
        effect === 'zoom' ? null : true,
      );
      close();
    };
    await run('zoom');
    await run('burn');
    await run('depth');
  },

  'Effects with three columns': async () => {
    const picture = `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="red"/></svg>',
    )}`;
    const content = (i) => `<img src="${picture}"><p>${i}</p>`;
    const places = (nodes) =>
      Array.from(nodes).map((node) => {
        const { left, top, width } = node.getBoundingClientRect();
        return [left, top, width].map(Math.round).join();
      });
    const cases = ['fade', 'burn', 'depth'].flatMap((effect) => [
      [effect, 'slide', ''],
      [effect, 'slide', 'dir="rtl"'],
      [effect, 'row', ''],
    ]);
    const run = async ([effect, target, attr]) => {
      const options = { columns: 3, breakpoint: false, spacing: 20, grouping: true, effect };
      const { page, slider, visible, close } = await open(
        900,
        { ...options, _effect: { target } },
        { content, attr, css: 'img{display:block;width:100%}' },
      );
      const find = (selector) => page.document.querySelectorAll(selector);
      const title = `${effect} for each ${target} ${attr}`;
      const shown = places(find('.sliderm__slides img')).filter((place) => {
        const left = Number.parseFloat(place);
        return left >= 0 && left < 900;
      });
      slider.slideTo('>');
      const copies = places(find('[inert] img'));
      check(`${title} has its areas`, find('[inert] > div').length, target === 'row' ? 1 : 3);
      check(`${title} uses WebGL`, find('[inert] canvas').length, effect === 'fade' ? 0 : 1);
      check(
        `${title} is where the slides are`,
        [...new Set(copies)].sort((a, b) => a.localeCompare(b)),
        shown.sort((a, b) => a.localeCompare(b)),
      );
      await wait(250);
      check(`${title} ends`, [find('[inert]').length, visible()], [0, '456']);
      close();
    };
    await cases.reduce((previous, item) => previous.then(() => run(item)), Promise.resolve());
  },

  Lightbox: async () => {
    const picture = `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="red"/></svg>',
    )}`;
    const content = (i) => `<img src="${picture}" alt="${i}">`;
    const css = 'img{display:block;height:150px}';
    const run = async ([trigger, columns, effect, attr]) => {
      const options = { columns, breakpoint: false, spacing: 20, lightbox: true, effect };
      const { page, slider, visible, close } = await open(
        900,
        { ...options, _lightbox: { trigger } },
        { content, css, attr },
      );
      const { document: doc } = page;
      const title = `Lightbox with ${trigger}, ${columns} columns, ${effect} ${attr}`;
      await wait(200);
      const images = () =>
        Array.from(doc.querySelectorAll('.sliderm__slides img'))
          .map((image) => image.getBoundingClientRect())
          .filter(({ left, right }) => left >= 0 && right <= 900);
      const at = (x, y) => doc.elementFromPoint(x, y).classList.contains('sliderm__zoom');
      const { left, top, right, bottom } = images().pop();
      check(`${title}, center`, at((left + right) / 2, (top + bottom) / 2), trigger === 'image');
      check(`${title}, corner`, at(right - 30, bottom - 30), true);

      // The last column is a cloned slide here.
      slider.slideTo(6);
      await wait(250);
      const last = images().sort((a, b) => a.left - b.left)[attr ? 0 : columns - 1];
      doc.elementFromPoint(last.right - 30, last.bottom - 30).click();
      const dialog = doc.querySelector('dialog');
      const alt = () => dialog.querySelector('img').alt;
      check(`${title}, opened`, [dialog.open, alt()], [true, columns === 1 ? '6' : '2']);
      check(`${title}, focus`, dialog.contains(doc.activeElement), true);
      dialog.querySelector('.sliderm__lightbox-next').click();
      dialog.querySelector('.sliderm__lightbox-next').click();
      const photo = alt();
      dialog.close();
      await wait(50);
      check(`${title}, same photo`, visible().includes(photo), true);
      check(`${title}, focus is back`, doc.activeElement.className.includes('zoom'), true);
      slider.destroy();
      check(`${title}, destroyed`, doc.querySelectorAll('dialog, button, [style]').length, 0);
      close();
    };
    const cases = [
      ['image', 1, 'slide', ''],
      ['button', 1, 'depth', ''],
      ['image', 3, 'slide', ''],
      ['button', 3, 'flip', ''],
      ['button', 3, 'slide', 'dir="rtl"'],
    ];
    await cases.reduce((previous, item) => previous.then(() => run(item)), Promise.resolve());
  },

  'Colors of the pagination': async () => {
    const run = async (options, expected) => {
      const { page, close } = await open(900, { columns: 1, ...options });
      const dots = Array.from(page.document.querySelectorAll('.sliderm__pagination'));
      const colors = dots.slice(0, 2).map((dot) => page.getComputedStyle(dot).borderTopColor);
      check(`Pagination ${JSON.stringify(options)}`, colors, expected);
      close();
    };
    await run({}, ['rgb(0, 160, 160)', 'rgb(170, 170, 170)']);
    await run({ _pagination: { color: 'red' } }, ['rgb(0, 160, 160)', 'rgb(255, 0, 0)']);
    await run({ _pagination: { color: '#fff', activeColor: '#ffc857' } }, [
      'rgb(255, 200, 87)',
      'rgb(255, 255, 255)',
    ]);
  },

  Destroying: async () => {
    const { page, slider } = await open(1200, { columns: 3, autoplay: true, preview: true });
    const root = page.document.querySelector('.sliderm');
    slider.slideTo('<');
    slider.destroy();
    const { className } = root;
    const left = root.querySelectorAll('[style]:not(a), [aria-hidden], [tabindex], button').length;
    check('The original HTML is back', [className, left, root.children.length], ['sliderm', 0, 1]);
  },
};

const run = async () => {
  const names = Object.keys(tests);
  for (let i = 0; i < names.length; i += 1) {
    results.push(`# ${names[i]}`);
    try {
      await tests[names[i]](); // eslint-disable-line no-await-in-loop
    } catch (err) {
      results.push(`FAIL ${err.stack}`);
    }
  }
  const failed = results.filter((line) => line.startsWith('FAIL')).length;
  const passed = results.filter((line) => line.startsWith('ok')).length;
  results.push(`DONE: ${passed} passed, ${failed} failed`);
  const report = results.join('\n');
  document.querySelector('#result').textContent = report;
  if (window.location.protocol === 'http:') {
    fetch('/result', { method: 'POST', body: report }).catch(() => {});
  }
};

run().catch(() => {});
