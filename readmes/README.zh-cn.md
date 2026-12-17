# ![Sliderm - 幻灯片轮播 JavaScript 库](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | 简体中文 | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm 是一个幻灯片轮播（slider、carousel）JavaScript 库。`sliderm.js` 大约 25 KB（gzip 压缩后 8 KB），体积轻巧，功能丰富。

- 零依赖。
- 已通过代码质量检查，测试覆盖 100% 的代码行、语句和函数。
- 灵活，可以自行编写扩展，轻松增加功能。

## 演示

在[在线演练场](https://terrylinooo.github.io/sliderm.js/)中可以试用各种特效和全部选项，并自动生成代码。[JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/) 上也有一个演示。

## 特性

![轮播演示](https://i.imgur.com/TZdRQVb.gifg)

- 为移动设备设计：
    - 支持多个断点。
    - 触摸滑动。
    - 预览上一张和下一张幻灯片的边缘。
- 自动播放。
- 无限循环。
- 支持键盘和屏幕阅读器。
- 可以整组切换，也可以逐项切换。
- 还有更多功能……详见[选项](#选项)。

## 快速上手

安装

```
npm install sliderm
```

导入

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

如果你的项目会编译 Sass，可以导入 `sliderm/src/assets/scss/index.scss` 来代替 CSS 文件。

也可以在 HTML 文档中引入 `dist` 目录下的文件，此时 `Sliderm` 可作为全局变量使用。

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## 示例

必须使用下面的 HTML 结构。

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

## 选项

| 选项 | 默认值 | 说明 |
|---|---|---|
| `arrow` | `true` | 显示箭头按钮。 |
| `pagination` | `true` | 显示分页圆点。 |
| `spinner` | `true` | 在轮播初始化期间显示加载动画。 |
| `grouping` | `false` | 每次移动多远：`false` 表示一次一项，`true` 表示一整行。以三列为例，1 2 3 之后是 2 3 4 或 4 5 6。 |
| `loop` | `true` | 到达最后一项后从头开始。 |
| `preview` | `false` | 显示上一项和下一项的边缘。 |
| `breakpoint` | `true` | 在窄屏幕上减少列数。 |
| `touch` | `true` | 在触屏设备上启用滑动操作。 |
| `autoplay` | `false` | 自动切换幻灯片。 |
| `columns` | `4` | 可见项的数量。 |
| `duration` | `1000` | 过渡的时长，单位为毫秒。 |
| `spacing` | `10` | 各项之间的间距，单位为像素。 |
| `align` | `'center'` | 各项的垂直对齐方式：`'top'`、`'center'` 或 `'bottom'`。 |
| `effect` | `'slide'` | 幻灯片的切换方式。`'slide'` 表示移动幻灯片，其他方式参见[特效](#特效)。 |
| `lightbox` | `false` | 以完整尺寸显示照片，参见 [Lightbox](#lightbox)。 |
| `extensions` | `[]` | 你自己的模块和组件，每一个都是具名函数。 |

除了 CSS 选择器，也可以传入 DOM 元素：`new Sliderm(element, options)`。

每项功能的细节通过带 `_` 前缀的同名选项来设置。省略的字段保持默认值。

| 选项 | 默认值 |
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

- `_arrow`：`size` 的范围是 13 到 28，`shape` 可以是 `'circle'`、`'square'` 或 `'none'`，`bold` 可以是 1、2 或 3。
- `_pagination`：圆点的边框颜色，以及当前页圆点的边框颜色。可以使用任意 CSS 颜色。
- `_breakpoint`：键是列数，值是以像素为单位的屏幕宽度，屏幕小于该宽度时采用对应的列数。断点只会减少 `columns` 的数量。一旦设置了 `columns` 字段，它就会替换全部默认断点。
- `_touch`：`threshold` 是滑动的最小距离，单位为像素；`duration` 是滑动的最长时间，单位为毫秒。距离更短的移动算作点击，因此会打开链接。浏览器自身会把 10 到 15 像素的移动当作点击，所以阈值过低会让链接更难点中。
- `_labels`：供屏幕阅读器使用的文本。如果你的网站不是英文的，请翻译这些文本。

## 特效

默认的切换方式是移动幻灯片（`effect: 'slide'`），你也可以换成 118 种特效中的任意一种。特效位于单独的文件中，不用特效的人无需加载。

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| 分组 | 特效 |
|---|---|
| 3D 物体 | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| 运动 | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| 碎片 | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| 形状 | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| 着色器特效（WebGL） | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D 照片（WebGL） | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- WebGL 特效要求每张幻灯片中都有图片，其他特效适用于任何内容。
- 特效不能与 `preview` 一起使用，否则幻灯片会按普通方式移动。
- 深度类特效会把照片变成 3D 场景，跟随鼠标或手机的移动而变化。请给图片加上深度图，白色表示近，黑色表示远：`<img src="photo.jpg" data-depth="photo-depth.jpg">`。iPhone 在未授权时不提供运动数据，因此照片在 iPhone 上会自行移动。显示多列时，照片只在切换过程中才有深度效果。
- 来自其他网站的图片需要 `crossorigin` 属性以及该网站的许可。如果某个特效无法使用，会用 `fade` 代替。
- 偏好减少动态效果的用户不会看到任何特效。

### 多列

每张幻灯片单独切换，一张接一张。设置 `grouping: true` 后，会全部换成新的幻灯片。

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| 字段 | 默认值 | 说明 |
|---|---|---|
| `target` | `'slide'` | `'slide'` 让每张幻灯片单独切换，`'row'` 把整行作为一张图片来切换。 |
| `stagger` | `0.4` | 最后一张幻灯片比第一张晚多久开始，用占 `duration` 的比例表示：从 `0`（同时开始）到 `0.9`。 |

## Lightbox

以完整尺寸显示照片。它是一个扩展，有单独的脚本和 CSS 文件。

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

| 字段 | 默认值 | 说明 |
|---|---|---|
| `trigger` | `'image'` | 打开 Lightbox 的方式：`'image'` 表示点击照片的任意位置，`'button'` 表示点击照片右下角的按钮。 |
| `caption` | `true` | 显示 `data-caption` 的文本，或幻灯片中 `<figcaption>` 的文本。 |

- Lightbox 使用每张幻灯片中的第一张图片。如需指定更大的文件，可以使用 `<img src="small.jpg" data-full="large.jpg">`，或者让图片链接到该文件。
- 如果照片是指向其他页面的链接，请使用 `trigger: 'button'`。使用 `'image'` 时，点击会打开 Lightbox，而不是打开链接。
- 可以用方向键、Escape 键和滑动手势操作。关闭后，轮播会显示同一张照片。
- 它会触发 `lightbox.open` 和 `lightbox.close` 事件。可以用 `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }` 翻译按钮文本。

## 方法

| 方法 | 说明 |
|---|---|
| `slideTo(page)` | 移动到指定页，页码从 1 开始。`'>'` 表示下一页，`'<'` 表示上一页。不存在的页会被忽略。 |
| `getPosition()` | 返回当前页码。 |
| `on(event, handler)` | 添加事件监听器。 |
| `off(event, handler)` | 移除一个事件监听器；如果省略处理函数，则移除该事件的所有监听器。 |
| `getOption(name)` | 返回选项的值，例如 `'columns'` 或 `'arrow.size'`。`columns` 是适合当前屏幕的列数。 |
| `updateOption(name, value)` | 修改选项。如果选项涉及布局，幻灯片会重新排列：`columns`、`grouping`、`loop`、`preview`、`preview.edge`、`breakpoint`、`breakpoint.columns`、`spacing` 和 `align`。 |
| `destroy()` | 移除 Sliderm 添加的所有内容，并恢复原来的 HTML。此后再调用这些方法不会有任何效果。 |

调整窗口大小后，只要用户没有移动轮播，之前排在第一位的幻灯片就仍会显示。

## 样式

所有幻灯片的宽度都相同，并且只取决于 `columns`。Sliderm 会设置幻灯片的 `flex`、`min-width`、`max-width`、`box-sizing`、水平方向的 `margin` 以及 `padding`，因此请给幻灯片内部的元素设置样式，并用 `spacing` 选项控制间距。比幻灯片更宽的内容不会撑开幻灯片：图片、视频和 iframe 会缩小，长单词会换行；其他内容，比如很宽的表格，请放到设置了 `overflow-x: auto` 的元素中。触摸这样的元素会滚动它自身，而不会移动轮播。

## 事件

| 事件 | 说明 |
|---|---|
| `slide.start` | 轮播开始移动。 |
| `slide.end` | 轮播已停止。如果一次移动被下一次移动打断，该事件只触发一次。 |
| `breakpoint.changed` | 列数已改变。 |
| `destroy` | 轮播即将被销毁。 |

## 无障碍

- 箭头和分页都是带有名称的按钮，当前页用 `aria-current` 标记。
- 只有可见区域内的幻灯片才会进入 Tab 键顺序，并可供屏幕阅读器访问。用于填补循环空隙的副本则不会。
- 轮播的名称由 `_labels.carousel` 指定。在 `sliderm` 元素上设置 `aria-label`，可以给它一个更合适的名称。
- 如果用户偏好减少动态效果，幻灯片移动时没有过渡，也不会自动移动。当幻灯片中的某个元素拥有焦点时，自动播放也会等待。
- 如果隐藏的幻灯片中有元素获得焦点，或者该元素是 `#photo-5` 这类链接的目标，轮播会移动到那里。在你自己的代码中，请使用 `slideTo()`，而不是 `scrollIntoView()`。
- 如果拥有焦点的幻灯片被移走，幻灯片容器会获得焦点，这样下次按 Tab 键时会从可见的幻灯片继续。

副本由 `cloneNode()` 创建，它不会复制事件监听器。如果你的幻灯片需要监听器，请在 `sliderm` 元素上添加一个。用户在副本的表单字段中输入的内容不会被提交，因此含有表单字段的幻灯片请使用 `loop: false` 和 `preview: false`。

## 从 1.x 升级

大多数项目只需要替换文件。以下内容有变化：

- 向左滑动切换到下一张幻灯片，向右滑动切换到上一张。以前正好相反。
- 箭头和分页圆点由 `<div>` 改为 `<button>` 元素。它们的类名没有变，但如果你的 CSS 依赖标签名，请检查一下。请使用同一版本的 `sliderm.css`。
- `destory()` 现已更名为 `destroy()`，`destory` 事件更名为 `destroy`。旧名称仍然可用，但已弃用。
- 每个轮播都有自己的选项和扩展。请把它们传给每一个需要的轮播。
- 默认断点不再增加 `columns` 的数量。例如，以前 `columns: 2` 在 900 像素宽的屏幕上会变成 3 列。
- `slide.end` 在轮播停止时触发，而不是在开始时触发。
- 循环回到开头时，`getPosition()` 会立即返回新的页码，因此数值不会超出范围。
- `slideTo()` 会忽略不存在的页。
- 如果幻灯片数量少于 `columns`，或者只有一组，轮播不会移动。
- 幻灯片的副本没有 `id` 和 `name` 属性。
- 位置在 `transform` 样式中用百分比设置，而不是像素。
- 过宽的内容不再撑开幻灯片。参见[样式](#样式)。
- 如果扩展替换了内置模块 `transform`，它接收到的是 `'calc(-100% + 80px)'` 这样的 CSS 长度，而不是数字。`sliderm.go('transform', -100)` 仍然表示像素。
- 如果扩展替换了内置模块 `slide`，它的第三个参数可能是 `'stop'` 或 `'layout'`，表示不经过渡直接到达该位置。为 1.x 编写的模块不再知道幻灯片的位置：使用 `preview` 时，两侧各多一个副本；幻灯片数量少于 `columns` 时，则没有副本。请让 `sliderm.getPage()` 来计算：`sliderm.go('transform', page.axis(page.cell(position)))`。
- 列数改变时，会再次调用负责排列幻灯片的模块，例如 `clone`。在此之前，会先移除类名为 `sliderm__slide--clone` 或 `sliderm__slide--empty` 的元素。
- Sliderm 使用 TypeScript 编写，包中自带类型。`src` 中的文件现在是 `.ts` 文件，因此请导入 `sliderm`，而不是 `sliderm/src/...`。
- `sliderm.js` 面向支持 ES 模块的浏览器构建，不支持 Internet Explorer。

## 关于

Sliderm 由 [Terry Lin](https://terryl.in) 开发，基于 **MIT 许可证**发布。

作者的博客关注 [3D 与 AI 研究](https://terryl.in/zh-cn/blog)：AI 工具实测、AI 驱动开发，以及使用 Blender 和 Three.js 的 3D 创作。

作者还开发了 PCDIY，其中的[在线图片工具](https://pcdiy.com)可以帮你准备幻灯片所需的图片：压缩图片、调整图片大小、HEIC 转 JPG，以及去除背景。文件都在你自己的设备上处理，无需上传，也无需注册。
