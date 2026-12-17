# ![Sliderm - Slider and Carousel JavaScript Library](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

English | [繁體中文](readmes/README.zh-tw.md) | [简体中文](readmes/README.zh-cn.md) | [日本語](readmes/README.ja.md) | [한국어](readmes/README.ko.md) | [Français](readmes/README.fr.md) | [Deutsch](readmes/README.de.md) | [Español](readmes/README.es.md) | [Português](readmes/README.pt.md) | [Italiano](readmes/README.it.md) | [Русский](readmes/README.ru.md) | [Türkçe](readmes/README.tr.md) | [العربية](readmes/README.ar.md) | [Tiếng Việt](readmes/README.vi.md) | [Bahasa Indonesia](readmes/README.id.md)

Sliderm is a slider & carousel JavaScript library. `sliderm.js` is about 25 KB (8 KB gzipped), lightweight but feature-rich.

- Dependency-free.
- Code quality check passed, with tests that cover 100% of the lines, statements and functions.
- Flexible, easy to extend by writing your own extensions.

## Demo

Try the effects and all options in the [playground](https://terrylinooo.github.io/sliderm.js/), which writes the code for you. There is also a demo on [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Features

![Slider DEMO](https://i.imgur.com/TZdRQVb.gifg)

- Design for mobile devices:
    - Multiple breakpoints.
    - Touch to swipe.
    - Preview the edge of the previous and next slide items.
- Autoplay.
- Infinite loop.
- Usable with a keyboard and a screen reader.
- Slide grouping items or single one.
- and more... check out the [options](#options) for more details.

## Getting started

Install

```
npm install sliderm
```

Import

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

If your project compiles Sass, you can import `sliderm/src/assets/scss/index.scss` instead of the CSS file.

Or include the files of the `dist` directory in your HTML document. `Sliderm` is then available as a global variable.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Examples

This HTML structure is required.

#### HTML

```html
<div class="sliderm your-class-name">
  <div class="sliderm__slider">
    <div class="sliderm__slides">
        <div class="sliderm__slide"><img src="./demo/1.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/2.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/3.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/4.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/5.jpg" /></div>
    </div>
  </div>
</div>
```

#### JavaScript

```javascript
const sliderm = new Sliderm('.your-class-name', {
  arrow: true,
  pagination: true,
  grouping: false,
  loop: true,
  preview: false,
  columns: 4,
  duration: 1000,
  spacing: 10,
  align: 'center',
});

sliderm.on('slide.start', () => {
  console.log('Just starting to slide!');
});

sliderm.on('slide.end', () => {
  console.log('The slider is stopped.');
});
```

## Options

| Option | Default | Description |
|---|---|---|
| `arrow` | `true` | Displays the arrow buttons. |
| `pagination` | `true` | Displays the pagination dots. |
| `spinner` | `true` | Displays a spinner while the slider is initializing. |
| `grouping` | `false` | How far to slide: `false` is one item at a time, `true` is the whole row. With three columns, 1 2 3 becomes 2 3 4 or 4 5 6. |
| `loop` | `true` | Starts over after the last item. |
| `preview` | `false` | Shows the edges of the previous and next items. |
| `breakpoint` | `true` | Reduces the number of columns on narrow screens. |
| `touch` | `true` | Enables swiping on touch devices. |
| `autoplay` | `false` | Slides automatically. |
| `columns` | `4` | The number of visible items. |
| `duration` | `1000` | The duration of the transition, in milliseconds. |
| `spacing` | `10` | The space between the items, in pixels. |
| `align` | `'center'` | The vertical alignment of the items: `'top'`, `'center'` or `'bottom'`. |
| `effect` | `'slide'` | How to change the slides. `'slide'` moves them, see [Effects](#effects) for the others. |
| `lightbox` | `false` | Shows the photos in full size, see [Lightbox](#lightbox). |
| `extensions` | `[]` | Your own modules and components. Each one is a named function. |

Instead of a CSS selector, you can also pass a DOM element: `new Sliderm(element, options)`.

The details of a feature are set by an option of the same name with the prefix `_`. The fields you leave out keep their default values.

| Option | Default |
|---|---|
| `_arrow` | `{ color: '#ffffff', bgColor: '#000000', opacity: 0.5, size: 16, shape: 'circle', bold: 2 }` |
| `_pagination` | `{ color: '#aaaaaa', activeColor: '#00a0a0' }` |
| `_preview` | `{ edge: 40 }` |
| `_spinner` | `{ color: '#1cbbb4' }` |
| `_breakpoint` | `{ columns: { 4: false, 3: 960, 2: 768, 1: 420 } }` |
| `_touch` | `{ threshold: 10, duration: 300 }` |
| `_autoplay` | `{ direction: 'right', duration: 5000 }` |
| `_effect` | `{ target: 'slide', stagger: 0.4 }` |
| `_lightbox` | `{ trigger: 'image', caption: true }` |
| `_labels` | `{ carousel: 'Carousel', slide: 'Slide {index} of {total}', previous: 'Previous slide', next: 'Next slide', pagination: 'Pagination', page: 'Go to page {index}' }` |

- `_arrow`: `size` is between 13 and 28, `shape` is `'circle'`, `'square'` or `'none'`, and `bold` is 1, 2 or 3.
- `_pagination`: the border colors of the dots, and of the dot of the current page. Any CSS color works.
- `_breakpoint`: the keys are the numbers of columns, and the values are the screen widths in pixels below which they apply. They only reduce the number of `columns`. If you set the `columns` field, it replaces all of the default breakpoints.
- `_touch`: `threshold` is the minimum distance of a swipe in pixels, and `duration` is its maximum duration in milliseconds. A shorter movement is a tap, so it opens a link. Browsers treat 10 to 15 pixels as a tap themselves, so a much lower threshold makes links harder to tap.
- `_labels`: the texts for screen readers. Translate them if your site is not in English.

## Effects

Change the slides with one of 118 effects instead of moving them, which is the default (`effect: 'slide'`). The effects are in a file of their own, so nobody else has to load them.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Group | Effects |
|---|---|
| 3D objects | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Movements | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Pieces | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Shapes | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Shader effects (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D photos (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- The effects with WebGL need an image in each slide. The others work with any content.
- The effects don't work together with `preview`. The slides move as usual then.
- The effects with depth turn a photo into a 3D scene that follows the mouse or the movement of a phone. Add a depth map to the image, white is near and black is far: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhones don't tell the movement without a permission, so the photo moves by itself there. With several columns, the photos only have depth while they change.
- Images from another site need the attribute `crossorigin` and the permission of that site. If an effect can't be used, it's replaced by `fade`.
- Users who prefer reduced motion don't see any effects.

### Several columns

Each slide changes on its own, one after another. With `grouping: true`, they are all replaced by new ones.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Field | Default | Description |
|---|---|---|
| `target` | `'slide'` | `'slide'` changes each slide on its own, `'row'` changes the whole row as one picture. |
| `stagger` | `0.4` | How much later the last slide starts than the first one, as a part of `duration`: `0` (all at once) to `0.9`. |

## Lightbox

Show the photos in full size. It's an extension with a script and a CSS file of its own.

```js
import Sliderm from 'sliderm';
import SlidermLightbox from 'sliderm/dist/js/sliderm-lightbox.js';
import 'sliderm/dist/css/sliderm-lightbox.css';

new Sliderm('#example', {
  lightbox: true,
  _lightbox: { trigger: 'button' },
  extensions: [SlidermLightbox],
});
```

| Field | Default | Description |
|---|---|---|
| `trigger` | `'image'` | What opens the lightbox: `'image'` is a click anywhere on the photo, `'button'` is a button in its bottom right corner. |
| `caption` | `true` | Displays the text of `data-caption`, or of the `<figcaption>` in the slide. |

- It uses the first image of each slide. Set a larger file with `<img src="small.jpg" data-full="large.jpg">`, or link the image to it.
- If the photos are links to other pages, use `trigger: 'button'`. With `'image'`, a click opens the lightbox instead of the link.
- It can be used with the arrow keys, the Escape key and swipes. The slider shows the same photo after it has been closed.
- It emits the events `lightbox.open` and `lightbox.close`. Translate its buttons with `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Methods

| Method | Description |
|---|---|
| `slideTo(page)` | Slides to a page, starting from 1. `'>'` is the next one and `'<'` is the previous one. A page that doesn't exist is ignored. |
| `getPosition()` | Returns the number of the current page. |
| `on(event, handler)` | Adds an event listener. |
| `off(event, handler)` | Removes an event listener, or all of them if you leave out the handler. |
| `getOption(name)` | Returns an option, for example `'columns'` or `'arrow.size'`. `columns` is the number that fits the current screen. |
| `updateOption(name, value)` | Changes an option. The slides are rearranged if it's about their layout: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` and `align`. |
| `destroy()` | Removes everything Sliderm has added and puts the original HTML back. The methods do nothing afterwards. |

After a resize, the slider still displays the slide that was the first one before, as long as the user doesn't move it.

## Styles

Every slide has the same width, which depends only on `columns`. Sliderm sets `flex`, `min-width`, `max-width`, `box-sizing`, the horizontal `margin` and the `padding` of the slides, so style the elements inside of them instead, and use the option `spacing` for the space in between. Content that is wider than a slide doesn't stretch it: images, videos and iframes are scaled down, long words are wrapped, and for anything else, such as a wide table, put it in an element with `overflow-x: auto`. Touching such an element scrolls it, and doesn't move the slider.

## Events

| Event | Description |
|---|---|
| `slide.start` | The slider starts to slide. |
| `slide.end` | The slider has stopped. It's emitted only once if a movement is interrupted by the next one. |
| `breakpoint.changed` | The number of columns has changed. |
| `destroy` | The slider is about to be destroyed. |

## Accessibility

- The arrows and the pagination are buttons with names, and the current page is marked with `aria-current`.
- Only the slides in the visible area are in the tab order and available to screen readers. The copies that fill the gaps of a loop are not.
- The slider is named by `_labels.carousel`. Set an `aria-label` on your `sliderm` element to give it a better name.
- The slides move without a transition, and not by themselves, if the user prefers reduced motion. Autoplay also waits while something in a slide has the focus.
- If something in a hidden slide gets the focus, or if it's the target of a link such as `#photo-5`, the slider moves there. From your own code, use `slideTo()` instead of `scrollIntoView()`.
- If the slide with the focus is moved away, the slide container gets the focus, so that the next Tab key continues in the visible slides.

The copies are made with `cloneNode()`, which doesn't copy event listeners. If your slides need them, add one listener to the `sliderm` element. What users type into a form field of a copy isn't submitted, so use `loop: false` and `preview: false` for slides with form fields.

## Upgrading from 1.x

Most projects only need to replace the files. These things have changed:

- Swiping left goes to the next slide, and swiping right to the previous one. It was the other way around.
- The arrows and the pagination dots are `<button>` elements instead of `<div>`. Their class names are the same, but check your CSS if it relies on the tag names. Use the `sliderm.css` of the same version.
- `destory()` is now called `destroy()`, and the event `destory` is called `destroy`. The old names still work, but they are deprecated.
- Each slider has its own options and extensions. Pass them to every slider that needs them.
- The default breakpoints don't increase the number of `columns` anymore. For example, `columns: 2` became 3 columns on a 900-pixel screen.
- `slide.end` is emitted when the slider has stopped, not when it starts.
- `getPosition()` returns the new page right away while a loop starts over, so the number is never out of range.
- `slideTo()` ignores a page that doesn't exist.
- A slider with fewer slides than `columns`, or with only one group, doesn't move.
- The copies of the slides have no `id` and `name` attributes.
- The position is set as a percentage in the `transform` style, instead of pixels.
- Wide content doesn't stretch a slide anymore. See [Styles](#styles).
- If an extension replaces the built-in module `transform`, it gets a CSS length such as `'calc(-100% + 80px)'` instead of a number. `sliderm.go('transform', -100)` still means pixels.
- If an extension replaces the built-in module `slide`, its third argument can be `'stop'` or `'layout'`: go there without a transition. A module written for 1.x doesn't know where the slides are anymore: with `preview` there is one more copy on each side, and there are no copies if there are fewer slides than `columns`. Let `sliderm.getPage()` calculate it: `sliderm.go('transform', page.axis(page.cell(position)))`.
- The modules for the arrangement of the slides, such as `clone`, are called again when the number of columns changes. Elements with the class name `sliderm__slide--clone` or `sliderm__slide--empty` are removed before that.
- Sliderm is written in TypeScript, and the package includes the types. The files in `src` are `.ts` files now, so import `sliderm` instead of `sliderm/src/...`.
- `sliderm.js` is built for browsers that support ES modules. Internet Explorer is not supported.

## About

Sliderm is developed by [Terry Lin](https://terryl.in). It is released under the **MIT license**.

The author's blog covers [3D and AI research](https://terryl.in/en/blog): hands-on tests of AI tools, AI-driven development, and 3D work with Blender and Three.js.

The author also builds PCDIY. Its [online image tools](https://pcdiy.com/en) help you prepare the pictures for your slides: compress and resize images, convert HEIC to JPG and remove backgrounds. The files are processed on your own device, with no uploads and no sign-up.
