/* The playground on the home page. */
(() => {
  const { Sliderm, SlidermEffects, SlidermLightbox } = window;
  const $ = (selector) => document.querySelector(selector);

  const photos = {
    kitten: ['Kitten', 'A kitten with blue eyes on a couch'],
    forest: ['Forest', 'A path through a forest in autumn'],
    lighthouse: ['Lighthouse', 'A lighthouse on rocks at sunset'],
    lake: ['Lake', 'A turquoise lake below snowy mountains'],
    street: ['Street', 'A city street seen from above'],
    waterfall: ['Waterfall', 'A waterfall between mossy rocks'],
  };
  // Where the groups of the effects start in the list of names.
  const groups = {
    '3D objects': 'cube',
    Movements: 'fade',
    Pieces: 'shatter',
    Shapes: 'iris',
    'Shader effects': 'ripple',
    '3D photos': 'depth',
  };
  const showcase = ['cube', 'burn', 'depth-orbit', 'heart', 'shatter', 'ripple', 'coverflow', 'curl'];

  const slides = (path) =>
    Object.entries(photos)
      .map(([file, [title, alt]]) => `
    <div class="sliderm__slide">
      <figure><img src="${path}${file}.jpg" data-depth="${path}${file}-depth.jpg" data-caption="${title}" alt="${alt}"></figure>
    </div>`)
      .join('');
  const wrap = (name, content) =>
    `<div class="sliderm ${name}"><div class="sliderm__slider"><div class="sliderm__slides">${content}</div></div></div>`;

  // Ask the library for its default options, so that they are never out of date here.
  const sample = document.createElement('div');
  sample.innerHTML = wrap('', '<div class="sliderm__slide"></div>');
  const probe = new Sliderm(sample.firstChild, { breakpoint: false });
  const defaults = { ...JSON.parse(JSON.stringify(probe.options)), breakpoint: true };
  probe.destroy();
  delete defaults.extensions;

  const state = {
    columns: 1,
    spacing: 10,
    grouping: false,
    breakpoint: true,
    effect: 'slide',
    duration: 1200,
    target: 'slide',
    stagger: 0.4,
    loop: true,
    arrow: true,
    autoplay: false,
    lightbox: 'button',
    pagination: true,
    color: '#aaaaaa',
    activeColor: '#7fffd4',
  };

  // A link can contain settings.
  new URLSearchParams(window.location.hash.slice(1)).forEach((value, key) => {
    if (key === 'effect' ? SlidermEffects.names.includes(value) : key in state) {
      const type = typeof state[key];
      const number = Number(value);
      if (type === 'number') {
        state[key] = Number.isFinite(number) ? number : state[key];
      } else {
        state[key] = type === 'boolean' ? value === 'true' : value;
      }
    }
  });
  state.columns = Math.min(Math.max(Math.round(state.columns), 1), 4);
  const isLinked = window.location.hash.length > 1;

  const getOptions = () => {
    const { target, stagger, color, activeColor, lightbox, ...rest } = state;
    return {
      ...rest,
      lightbox: Boolean(lightbox),
      _pagination: { color, activeColor },
      _effect: { target, stagger },
      _lightbox: { trigger: lightbox || 'image' },
    };
  };

  /* The wordmark: the tile is on the letter of the current slide. */
  const mark = $('#mark');
  mark.innerHTML = `<i></i>${[...'Sliderm'].map((c) => `<span aria-hidden="true">${c}</span>`).join('')}`;
  const letters = [...mark.querySelectorAll('span')];
  let letter = letters.length - 1;
  const moveTile = (step = 0) => {
    letter = (letter + step + letters.length) % letters.length;
    const { offsetLeft, offsetWidth } = letters[letter];
    Object.assign(mark.firstChild.style, {
      width: `${offsetWidth}px`,
      transform: `translateX(${offsetLeft}px)`,
    });
    letters.forEach((node, index) => node.classList.toggle('on', index === letter));
  };
  moveTile();
  window.addEventListener('resize', () => moveTile());
  document.fonts?.ready.then(() => moveTile());

  /* The backdrop has the colors of the current photo. */
  const glows = [...document.querySelectorAll('.glow div')];
  const showGlow = (page) => {
    const index = state.grouping ? (page - 1) * state.columns : page - 1;
    glows.forEach((node, i) => node.classList.toggle('on', i === index % glows.length));
  };

  /* The slider */
  const stage = $('#stage');
  let slider = null;
  let layout = '';
  let isShowing = false;

  const build = () => {
    const current = [state.columns, state.grouping].join();
    const page = slider && layout === current ? slider.getPosition() : 1;
    layout = current;
    slider?.destroy();
    stage.innerHTML = wrap('example', slides('assets/img/'));
    slider = new Sliderm('#stage .example', {
      ...getOptions(),
      extensions: [SlidermEffects, SlidermLightbox],
    });
    const fit = () => stage.style.setProperty('--n', slider.getOption('columns'));
    fit();
    slider.on('breakpoint.changed', fit);
    slider.slideTo(page);
    // The photos are here already, so there is nothing to wait for.
    const root = slider.getRoot();
    root.classList.remove('sliderm--initialize');
    root.querySelector('.sliderm__spinner')?.remove();
    if (isShowing) {
      slider.slider.setAttribute('aria-live', 'off');
    }
    let position = slider.getPosition();
    showGlow(position);
    slider.on('position.changed', () => {
      const next = slider.getPosition();
      if (next !== position) {
        const count = slider.getPage().maximum();
        const isBack = next === position - 1 || (position === 1 && next === count && count > 2);
        position = next;
        showGlow(next);
        moveTile(isBack ? -1 : 1);
      }
    });
  };

  /* The code */
  const format = (value, indent) => {
    if (value && typeof value === 'object') {
      const keys = Object.keys(value);
      const isFlat = keys.every((key) => typeof value[key] !== 'object');
      const parts = keys.map((key) => {
        const name = /^[a-z_]\w*$/i.test(key) || /^\d+$/.test(key) ? key : `'${key}'`;
        return `${name}: ${format(value[key], `${indent}  `)}`;
      });
      const line = `{ ${parts.join(', ')} }`;
      return isFlat && line.length + indent.length < 76
        ? line
        : `{\n${parts.map((part) => `${indent}  ${part},\n`).join('')}${indent}}`;
    }
    return typeof value === 'string' ? `'${value}'` : String(value);
  };

  const getCode = () => {
    const { scope, source } = Object.fromEntries(new FormData($('#format')));
    const options = getOptions();
    const result = {};
    const changed = new Set();
    Object.keys(defaults).forEach((key) => {
      const isGroup = key.startsWith('_');
      const value = isGroup ? { ...defaults[key], ...options[key] } : options[key] ?? defaults[key];
      const isChanged = JSON.stringify(value) !== JSON.stringify(defaults[key]);
      if (isChanged) {
        changed.add(key);
      }
      if (scope === 'all') {
        result[key] = value;
      } else if (isChanged) {
        result[key] = isGroup
          ? Object.fromEntries(Object.entries(value).filter(([name, v]) => v !== defaults[key][name]))
          : value;
      }
    });
    const hasEffect = state.effect !== 'slide';
    const hasLightbox = Boolean(state.lightbox);
    const extensions = [hasEffect && 'SlidermEffects', hasLightbox && 'SlidermLightbox'].filter(Boolean);
    const lines = Object.keys(result).map((key) => [
      `  ${key}: ${format(result[key], '  ')},`,
      changed.has(key),
    ]);
    if (extensions.length) {
      lines.push([`  extensions: [${extensions.join(', ')}],`, true]);
    }
    const call = [["new Sliderm('.example', {", false], ...lines, ['});', false]];
    const depth = state.effect.startsWith('depth');
    const markup = `<div class="sliderm example">
  <div class="sliderm__slider">
    <div class="sliderm__slides">
${[1, 2, 3]
    .map((i) => `      <div class="sliderm__slide"><img src="${i}.jpg"${depth ? ` data-depth="${i}-depth.jpg"` : ''} alt=""></div>`)
    .join('\n')}
    </div>
  </div>
</div>`;
    const plain = (text) => text.split('\n').map((line) => [line, false]);

    if (source === 'npm') {
      return [
        ...plain("import Sliderm from 'sliderm';\nimport 'sliderm/dist/css/sliderm.css';"),
        ...(hasEffect ? plain("import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';") : []),
        ...(hasLightbox
          ? plain("import SlidermLightbox from 'sliderm/dist/js/sliderm-lightbox.js';\nimport 'sliderm/dist/css/sliderm-lightbox.css';")
          : []),
        ['', false],
        ...call,
        ...plain(`\n// The HTML for it:\n${markup.replace(/^/gm, '// ')}`),
      ];
    }
    const cdn = 'https://cdn.jsdelivr.net/npm/sliderm@2/dist';
    return [
      ...plain(`<link rel="stylesheet" href="${cdn}/css/sliderm.css">`),
      ...(hasLightbox ? plain(`<link rel="stylesheet" href="${cdn}/css/sliderm-lightbox.css">`) : []),
      ...plain(`\n${markup}\n\n<script src="${cdn}/js/sliderm.js"></script>`),
      ...(hasEffect ? plain(`<script src="${cdn}/js/sliderm-effects.js"></script>`) : []),
      ...(hasLightbox ? plain(`<script src="${cdn}/js/sliderm-lightbox.js"></script>`) : []),
      ['<script>', false],
      ...call,
      ['</script>', false],
    ];
  };

  const output = $('#output');
  const printCode = () => {
    output.replaceChildren(
      ...getCode().flatMap(([text, isChanged]) => {
        const node = document.createElement(isChanged ? 'mark' : 'span');
        node.textContent = text;
        return [node, '\n'];
      }),
    );
  };

  /* The settings */
  const form = $('#settings');
  const units = { spacing: (v) => `${v} px`, duration: (v) => `${v} ms`, stagger: (v) => v };
  const showSettings = () => {
    [...form.elements].forEach((field) => {
      if (!field.name) {
        return;
      }
      const value = state[field.name];
      if (field.type === 'checkbox') {
        field.checked = value;
      } else if (field.type === 'radio') {
        field.checked = field.value === (value === true ? '1' : String(value || ''));
      } else {
        field.value = value;
      }
      if (field.type === 'range') {
        field.style.setProperty('--v', `${((value - field.min) / (field.max - field.min)) * 100}%`);
        field.nextElementSibling.textContent = units[field.name](value);
      }
    });
    // These only matter with several columns.
    document.querySelectorAll('[data-many]').forEach((node) => {
      node.hidden = state.columns === 1;
    });
    $('#name').textContent = state.effect;
    document.querySelectorAll('#list button').forEach((node) => {
      node.setAttribute('aria-pressed', String(node.dataset.name === state.effect));
    });
    // Bring the current effect into view, but don't scroll the page.
    const list = $('#list');
    const [box, item] = [list, list.querySelector('[aria-pressed="true"]')].map((node) => node.getBoundingClientRect());
    if (item.width && (item.left < box.left || item.right > box.right)) {
      list.scrollTo({ left: list.scrollLeft + item.left - box.left - (box.width - item.width) / 2, behavior: 'smooth' });
    }
    printCode();
  };

  let timer = null;
  const play = () => {
    clearTimeout(timer);
    timer = setTimeout(() => slider.slideTo('>'), 80);
  };
  const update = (values, isPlaying) => {
    Object.assign(state, values);
    build();
    showSettings();
    if (isPlaying) {
      play();
    }
  };
  const save = () => {
    const url = `#${new URLSearchParams(state)}`;
    window.history.replaceState(null, '', url);
  };

  form.addEventListener('input', ({ target }) => {
    const { name, type } = target;
    let { value } = target;
    if (type === 'checkbox') {
      value = target.checked;
    } else if (name === 'grouping') {
      value = Boolean(value);
    } else if (type === 'range' || name === 'columns') {
      value = Number(value);
    }
    const values = { [name]: value };
    if (name === 'columns') {
      // A whole new row looks better with most effects.
      values.grouping = value > 1 && (state.grouping || state.effect !== 'slide');
    }
    update(values, ['grouping', 'target', 'stagger', 'duration'].includes(name));
    save();
  });
  form.addEventListener('submit', (e) => e.preventDefault());

  /* The list of effects */
  const { names } = SlidermEffects;
  const starts = Object.values(groups).map((name) => names.indexOf(name));
  const tabs = ['All', ...Object.keys(groups)];
  $('#tabs').innerHTML = tabs.map((title, i) => `<button type="button" data-tab="${i}" aria-pressed="${!i}">${title}</button>`).join('');
  // The pictures are in one file, ten in a row.
  $('#list').innerHTML = `${['slide', ...names]
    .map((name, i) => `<button type="button" data-name="${name}" aria-pressed="false"><i style="background-position:${((i % 10) / 9) * 100}% ${(Math.floor(i / 10) / 11) * 100}%"></i>${name}</button>`)
    .join('')}<p hidden>No effect has this name.</p>`;
  const thumbs = [...document.querySelectorAll('#list button')];
  let tab = 0;
  const filter = () => {
    const text = $('#search').value.trim().toLowerCase().replace(/\s+/g, '-');
    thumbs.forEach((node, i) => {
      const isInTab = !tab || (i > starts[tab - 1] && i <= (starts[tab] ?? names.length));
      node.hidden = !isInTab || !node.dataset.name.includes(text);
    });
    document.querySelectorAll('#tabs button').forEach((node, i) => node.setAttribute('aria-pressed', String(i === tab)));
    $('#list p').hidden = thumbs.some((node) => !node.hidden);
    $('#list').scrollLeft = 0;
  };
  $('#tabs').addEventListener('click', ({ target }) => {
    if (target.dataset.tab) {
      tab = Number(target.dataset.tab);
      $('#search').value = '';
      filter();
    }
  });

  $('#list').addEventListener('click', ({ target }) => {
    const { name } = target.closest('button')?.dataset ?? {};
    if (name) {
      update({ effect: name, grouping: state.grouping || (name !== 'slide' && state.columns > 1) }, true);
      save();
    }
  });
  $('#search').addEventListener('input', () => {
    tab = 0;
    filter();
  });

  /* A tour of some effects, until someone touches the playground */
  const toggle = $('#show');
  let tour = null;
  let step = 0;
  const next = () => {
    if (!document.hidden) {
      update({ effect: showcase[step % showcase.length] }, true);
      step += 1;
    }
  };
  const setTour = (isOn) => {
    if (isOn === isShowing) {
      return;
    }
    isShowing = isOn;
    clearInterval(tour);
    toggle.textContent = isOn ? 'Stop tour' : 'Play tour';
    if (isOn) {
      next();
      tour = setInterval(next, 3200);
    } else {
      slider?.slider.setAttribute('aria-live', 'polite');
    }
  };
  const canMove = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  toggle.hidden = !canMove;
  toggle.textContent = 'Play tour';
  toggle.addEventListener('click', () => setTour(!isShowing));
  ['pointerdown', 'keydown', 'focusin'].forEach((name) => {
    document.addEventListener(name, ({ target }) => {
      if (target !== toggle && target.closest?.('#playground')) {
        setTour(false);
      }
    });
  });

  /* Get code */
  const get = $('#get');
  get.addEventListener('click', () => {
    const isOpen = get.getAttribute('aria-expanded') !== 'true';
    get.setAttribute('aria-expanded', String(isOpen));
    get.textContent = isOpen ? 'Hide code' : 'Get code';
    $('#code').hidden = !isOpen;
    if (isOpen) {
      $('#code').scrollIntoView({ block: 'start' });
    }
  });
  $('#format').addEventListener('input', printCode);
  $('#format').addEventListener('submit', (e) => e.preventDefault());
  document.querySelectorAll('[data-copy]').forEach((node) => {
    const label = node.textContent;
    node.addEventListener('click', async () => {
      const source = document.getElementById(node.dataset.copy);
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        node.textContent = 'Copied';
      } catch (err) {
        window.getSelection().selectAllChildren(source);
        node.textContent = 'Press Ctrl+C';
      }
      setTimeout(() => {
        node.textContent = label;
      }, 2000);
    });
  });

  update({});

  /* The photo in 3D */
  $('#depth').innerHTML = wrap('depth-example', slides('assets/img/'));
  const depth = new Sliderm('.depth-example', {
    columns: 1,
    effect: 'depth',
    spacing: 0,
    duration: 1400,
    pagination: false,
    extensions: [SlidermEffects],
  });
  depth.slideTo(3);
  if (canMove && !isLinked) {
    setTimeout(() => setTour(true), 900);
  }
})();
