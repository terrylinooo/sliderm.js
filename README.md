# ![Sliderm - Slider and Carousel JavaScript Library](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)


Sliderm is a slider & carousel JavaScript library. The packed size of `sliderm.js` is less than 19 KB, lightweight but feature-rich.

- Dependency-free.
- Code quality check passed and fully tested with 100% coverage rate.
- Flexible, easy to extend by writing your own extensions.

## Demo

Try it yourself on [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Features

![Slider DEMO](https://i.imgur.com/TZdRQVb.gifg)

- Design for mobile devices:
    - Multiple breakpoints.
    - Touch to swipe.
    - Preview the edge of the previous and next slide items.
- Autoplay.
- Infinite loop.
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

The HTML makeup is required for intializing sliderm.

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
| `grouping` | `false` | Slides a whole group of columns at once, instead of a single item. |
| `loop` | `true` | Starts over after the last item. |
| `preview` | `false` | Shows the edges of the previous and next items. |
| `breakpoint` | `true` | Reduces the number of columns on narrow screens. |
| `touch` | `true` | Enables swiping on touch devices. |
| `autoplay` | `false` | Slides automatically. |
| `columns` | `4` | The number of visible items. |
| `duration` | `1000` | The duration of the transition, in milliseconds. |
| `spacing` | `10` | The space between the items, in pixels. |
| `align` | `'center'` | The vertical alignment of the items: `'top'`, `'center'` or `'bottom'`. |
| `extensions` | `[]` | Your own modules and components. Each one is a named function. |

The details of a feature are set by an option of the same name with the prefix `_`. Such an object replaces the default one, so specify all of its fields.

| Option | Default |
|---|---|
| `_arrow` | `{ color: '#ffffff', bgColor: '#000000', opacity: 0.5, size: 16, shape: 'circle', bold: 2 }` |
| `_preview` | `{ edge: 40 }` |
| `_spinner` | `{ color: '#1cbbb4' }` |
| `_breakpoint` | `{ columns: { 4: false, 3: 960, 2: 768, 1: 420 } }` |
| `_touch` | `{ threshold: 10, duration: 300 }` |
| `_autoplay` | `{ direction: 'right', duration: 5000 }` |

- `_arrow`: `size` is between 13 and 28, `shape` is `'circle'`, `'square'` or `'none'`, and `bold` is 1, 2 or 3.
- `_breakpoint`: the keys are the numbers of columns, and the values are the screen widths in pixels below which they apply.

## About

Sliderm is developed by [Terry Lin](https://terryl.in). It is released under the **MIT license**.

The author's blog covers [3D and AI research](https://terryl.in/en/blog): hands-on tests of AI tools, AI-driven development, and 3D work with Blender and Three.js.

The author also builds PCDIY. Its [online image tools](https://pcdiy.com/en) help you prepare the pictures for your slides: compress and resize images, convert HEIC to JPG and remove backgrounds. The files are processed on your own device, with no uploads and no sign-up.
