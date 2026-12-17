/* The playground on the home page. */
(() => {
  const { Sliderm, SlidermEffects, SlidermLightbox } = window;
  const $ = (selector) => document.querySelector(selector);

  const texts = JSON.parse($('#texts').textContent);
  const images = `${document.documentElement.dataset.root}assets/img/`;
  // Where the groups of the effects start in the list of names.
  const groups = {
    objects: 'cube',
    movements: 'fade',
    pieces: 'shatter',
    shapes: 'iris',
    shaders: 'ripple',
    photos: 'depth',
  };
  const showcase = ['cube', 'burn', 'depth-orbit', 'heart', 'shatter', 'ripple', 'coverflow', 'curl'];

  const slides = (path) =>
    Object.entries(texts.photo)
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

  // A link can contain settings. Only the known ones are used, because they end up in the code.
  const isColor = (value) => /^#[\da-f]{6}$/i.test(value);
  const isNumber = (value) => value !== '' && Number(value) >= 0 && Number(value) <= 10000;
  const isOneOf = (...values) => (value) => values.includes(value);
  const checks = {
    effect: isOneOf('slide', ...SlidermEffects.names),
    target: isOneOf('slide', 'row'),
    lightbox: isOneOf('', 'image', 'button'),
    color: isColor,
    activeColor: isColor,
  };
  const params = new URLSearchParams(window.location.hash.slice(1));
  Object.entries(state).forEach(([key, initial]) => {
    const value = params.get(key);
    if (value === null) {
      return;
    }
    if (typeof initial === 'boolean') {
      state[key] = value === 'true';
    } else if (typeof initial === 'number') {
      state[key] = isNumber(value) ? Number(value) : initial;
    } else if (checks[key](value)) {
      state[key] = value;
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
  document.fonts?.ready.then(() => moveTile()).catch(() => {});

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
    stage.innerHTML = wrap('example', slides(images));
    slider = new Sliderm('#stage .example', {
      ...getOptions(),
      // Not in the code below: these are the texts of this website.
      _labels: texts.labels,
      extensions: [SlidermEffects, SlidermLightbox],
    });
    const fit = () => stage.style.setProperty('--n', slider.getOption('columns'));
    fit();
    slider.on('breakpoint.changed', fit);
    // Without an effect, or the first photo would be visible for a moment.
    slider.go('slide', page, 'stop');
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
        ...plain(`\n// ${texts.html}\n${markup.replace(/^/gm, '// ')}`),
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
  const units = { spacing: (v) => `${v} ${texts.px}`, duration: (v) => `${v} ${texts.ms}`, stagger: (v) => v };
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
  const tabs = ['all', ...Object.keys(groups)].map((name) => texts[name]);
  $('#tabs').innerHTML = tabs.map((title, i) => `<button type="button" data-tab="${i}" aria-pressed="${!i}">${title}</button>`).join('');
  // The pictures are in one file, ten in a row.
  $('#list').innerHTML = `${['slide', ...names]
    .map((name, i) => `<button type="button" data-name="${name}" aria-pressed="false"><i style="background-position:${((i % 10) / 9) * 100}% ${(Math.floor(i / 10) / 11) * 100}%"></i>${name}</button>`)
    .join('')}<p hidden>${texts.none}</p>`;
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
    toggle.textContent = isOn ? texts.stopTour : texts.playTour;
    if (isOn) {
      next();
      tour = setInterval(next, 3200);
    } else {
      slider?.slider.setAttribute('aria-live', 'polite');
    }
  };
  const canMove = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  toggle.hidden = !canMove;
  toggle.textContent = texts.playTour;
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
    get.textContent = isOpen ? texts.hideCode : texts.getCode;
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
        node.textContent = texts.copied;
      } catch (err) {
        window.getSelection().selectAllChildren(source);
        node.textContent = texts.pressCopy;
      }
      setTimeout(() => {
        node.textContent = label;
      }, 2000);
    });
  });

  /* The menu of the languages */
  const menu = $('.languages');
  document.addEventListener('click', ({ target }) => {
    if (!menu.contains(target)) {
      menu.open = false;
    }
  });
  menu.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape') {
      menu.open = false;
      menu.firstElementChild.focus();
    }
  });

  update({});

  /* The photo in 3D */
  $('#depth').innerHTML = wrap('depth-example', slides(images));
  const depth = new Sliderm('.depth-example', {
    columns: 1,
    effect: 'depth',
    spacing: 0,
    duration: 1400,
    pagination: false,
    _labels: texts.labels,
    extensions: [SlidermEffects],
  });
  depth.go('slide', 3, 'stop');
  if (canMove && !isLinked) {
    setTimeout(() => setTour(true), 900);
  }
})();
