# ![Sliderm - 슬라이더 및 캐러셀 JavaScript 라이브러리](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | 한국어 | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm은 슬라이더와 캐러셀을 위한 JavaScript 라이브러리입니다. `sliderm.js`는 약 25 KB(gzip 압축 시 8 KB)로 가볍지만 기능은 풍부합니다.

- 의존성이 없습니다.
- 코드 품질 검사를 통과했으며, 테스트가 라인, 구문, 함수를 100% 커버합니다.
- 유연한 구조로, 직접 확장 기능을 작성해 쉽게 확장할 수 있습니다.

## 데모

[플레이그라운드](https://terrylinooo.github.io/sliderm.js/)에서 효과와 모든 옵션을 사용해 볼 수 있으며, 코드도 자동으로 작성됩니다. [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/)에도 데모가 있습니다.

## 기능

![슬라이더 데모](https://i.imgur.com/TZdRQVb.gifg)

- 모바일 기기를 위한 디자인:
    - 여러 개의 브레이크포인트.
    - 터치로 스와이프.
    - 이전 항목과 다음 항목의 가장자리 미리 보기.
- 자동 재생.
- 무한 반복.
- 키보드와 스크린 리더로 사용 가능.
- 그룹 단위 또는 한 항목씩 슬라이드.
- 그 밖의 기능은 [옵션](#옵션)에서 자세히 확인하세요.

## 시작하기

설치

```
npm install sliderm
```

가져오기

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

프로젝트에서 Sass를 컴파일한다면 CSS 파일 대신 `sliderm/src/assets/scss/index.scss`를 가져올 수 있습니다.

또는 `dist` 디렉터리의 파일을 HTML 문서에 포함하세요. 그러면 `Sliderm`을 전역 변수로 사용할 수 있습니다.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## 예제

다음 HTML 구조가 필요합니다.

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

## 옵션

| 옵션 | 기본값 | 설명 |
|---|---|---|
| `arrow` | `true` | 화살표 버튼을 표시합니다. |
| `pagination` | `true` | 페이지네이션 점을 표시합니다. |
| `spinner` | `true` | 슬라이더를 초기화하는 동안 스피너를 표시합니다. |
| `grouping` | `false` | 한 번에 슬라이드하는 양입니다. `false`는 한 항목씩, `true`는 한 행 전체입니다. 열이 세 개이면 1 2 3 다음은 각각 2 3 4, 4 5 6이 됩니다. |
| `loop` | `true` | 마지막 항목 다음에 처음부터 다시 시작합니다. |
| `preview` | `false` | 이전 항목과 다음 항목의 가장자리를 보여 줍니다. |
| `breakpoint` | `true` | 좁은 화면에서 열 개수를 줄입니다. |
| `touch` | `true` | 터치 기기에서 스와이프를 사용할 수 있게 합니다. |
| `autoplay` | `false` | 자동으로 슬라이드합니다. |
| `columns` | `4` | 화면에 보이는 항목의 개수입니다. |
| `duration` | `1000` | 전환 시간(밀리초)입니다. |
| `spacing` | `10` | 항목 사이의 간격(픽셀)입니다. |
| `align` | `'center'` | 항목의 세로 정렬입니다. `'top'`, `'center'`, `'bottom'` 중 하나입니다. |
| `effect` | `'slide'` | 슬라이드를 전환하는 방식입니다. `'slide'`는 슬라이드를 이동시킵니다. 다른 값은 [효과](#효과)를 참고하세요. |
| `lightbox` | `false` | 사진을 전체 크기로 보여 줍니다. [Lightbox](#lightbox)를 참고하세요. |
| `extensions` | `[]` | 직접 만든 모듈과 컴포넌트입니다. 각각 이름이 있는 함수여야 합니다. |

CSS 선택자 대신 DOM 요소를 전달할 수도 있습니다: `new Sliderm(element, options)`.

각 기능의 세부 설정은 같은 이름 앞에 `_`를 붙인 옵션으로 지정합니다. 생략한 필드는 기본값을 유지합니다.

| 옵션 | 기본값 |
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

- `_arrow`: `size`는 13에서 28 사이이고, `shape`는 `'circle'`, `'square'`, `'none'` 중 하나이며, `bold`는 1, 2, 3 중 하나입니다.
- `_pagination`: 점의 테두리 색과 현재 페이지 점의 테두리 색입니다. 모든 CSS 색상을 사용할 수 있습니다.
- `_breakpoint`: 키는 열 개수이고, 값은 픽셀 단위의 화면 너비입니다. 화면이 이 너비보다 좁으면 해당 열 개수가 적용됩니다. 브레이크포인트는 `columns`의 개수를 줄이기만 합니다. `columns` 필드를 설정하면 기본 브레이크포인트가 모두 대체됩니다.
- `_touch`: `threshold`는 스와이프로 인식하는 최소 거리(픽셀)이고, `duration`은 스와이프의 최대 시간(밀리초)입니다. 이보다 짧게 움직이면 탭으로 처리되어 링크가 열립니다. 브라우저 자체도 10~15픽셀까지의 움직임을 탭으로 처리하므로, 이 거리를 훨씬 짧게 설정하면 링크를 탭하기 어려워집니다.
- `_labels`: 스크린 리더용 텍스트입니다. 사이트가 영어가 아니라면 번역하세요.

## 효과

기본 동작(`effect: 'slide'`)은 슬라이드를 이동시키는 것이지만, 그 대신 118가지 효과 중 하나로 슬라이드를 전환할 수 있습니다. 효과는 별도의 파일에 들어 있으므로, 사용하지 않는다면 불러올 필요가 없습니다.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| 그룹 | 효과 |
|---|---|
| 3D 오브젝트 | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| 움직임 | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| 조각 | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| 도형 | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| 셰이더 효과(WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D 사진(WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- WebGL 효과를 사용하려면 각 슬라이드에 이미지가 있어야 합니다. 다른 효과는 어떤 콘텐츠에서나 작동합니다.
- 효과는 `preview`와 함께 사용할 수 없습니다. 함께 사용하면 슬라이드가 평소처럼 이동합니다.
- 깊이 효과는 사진을 마우스나 휴대폰의 움직임을 따라가는 3D 장면으로 바꿉니다. 이미지에 깊이 맵을 추가하세요. 흰색은 가까운 곳, 검은색은 먼 곳입니다: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhone은 권한이 없으면 움직임 정보를 제공하지 않으므로, iPhone에서는 사진이 저절로 움직입니다. 열이 여러 개이면 사진이 전환되는 동안에만 깊이가 나타납니다.
- 다른 사이트의 이미지에는 `crossorigin` 속성과 해당 사이트의 허용이 필요합니다. 효과를 사용할 수 없으면 `fade`로 대체됩니다.
- 동작 줄이기를 설정한 사용자에게는 효과가 표시되지 않습니다.

### 여러 열

각 슬라이드가 하나씩 차례로 전환됩니다. `grouping: true`를 사용하면 모두 새로운 슬라이드로 바뀝니다.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| 필드 | 기본값 | 설명 |
|---|---|---|
| `target` | `'slide'` | `'slide'`는 슬라이드를 하나씩 따로 전환하고, `'row'`는 행 전체를 한 장의 그림처럼 전환합니다. |
| `stagger` | `0.4` | 첫 번째 슬라이드보다 마지막 슬라이드가 얼마나 늦게 시작하는지를 `duration`에 대한 비율로 지정합니다. `0`(모두 동시에)부터 `0.9`까지입니다. |

## Lightbox

사진을 전체 크기로 보여 줍니다. 별도의 스크립트와 CSS 파일로 제공되는 확장 기능입니다.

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

| 필드 | 기본값 | 설명 |
|---|---|---|
| `trigger` | `'image'` | Lightbox를 여는 방법입니다. `'image'`는 사진의 아무 곳이나 클릭하면 열리고, `'button'`은 사진 오른쪽 아래의 버튼으로 열립니다. |
| `caption` | `true` | `data-caption`의 텍스트 또는 슬라이드 안에 있는 `<figcaption>`의 텍스트를 표시합니다. |

- 각 슬라이드의 첫 번째 이미지를 사용합니다. 더 큰 파일을 보여 주려면 `<img src="small.jpg" data-full="large.jpg">`처럼 지정하거나, 이미지에 그 파일로 연결되는 링크를 거세요.
- 사진이 다른 페이지로 연결되는 링크라면 `trigger: 'button'`을 사용하세요. `'image'`를 사용하면 클릭했을 때 링크 대신 Lightbox가 열립니다.
- 화살표 키, Escape 키, 스와이프로 조작할 수 있습니다. Lightbox를 닫으면 슬라이더에도 같은 사진이 표시됩니다.
- `lightbox.open`과 `lightbox.close` 이벤트를 발생시킵니다. 버튼 텍스트는 `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`로 번역하세요.

## 메서드

| 메서드 | 설명 |
|---|---|
| `slideTo(page)` | 지정한 페이지로 슬라이드합니다. 페이지 번호는 1부터 시작합니다. `'>'`는 다음 페이지, `'<'`는 이전 페이지입니다. 존재하지 않는 페이지는 무시됩니다. |
| `getPosition()` | 현재 페이지 번호를 반환합니다. |
| `on(event, handler)` | 이벤트 리스너를 추가합니다. |
| `off(event, handler)` | 이벤트 리스너를 제거합니다. 핸들러를 생략하면 모두 제거합니다. |
| `getOption(name)` | 옵션 값을 반환합니다. 예: `'columns'`, `'arrow.size'`. `columns`는 현재 화면에 맞는 열 개수입니다. |
| `updateOption(name, value)` | 옵션을 변경합니다. 레이아웃과 관련된 옵션(`columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing`, `align`)이면 슬라이드가 다시 배치됩니다. |
| `destroy()` | Sliderm이 추가한 것을 모두 제거하고 원래 HTML로 되돌립니다. 그 이후에는 메서드를 호출해도 아무 일도 일어나지 않습니다. |

화면 크기가 바뀌어도 사용자가 슬라이더를 움직이지 않는 한, 이전에 첫 번째로 보이던 슬라이드가 계속 표시됩니다.

## 스타일

모든 슬라이드의 너비는 같으며, `columns`에 의해서만 결정됩니다. 슬라이드의 `flex`, `min-width`, `max-width`, `box-sizing`, 좌우 `margin`, `padding`은 Sliderm이 설정하므로, 스타일은 슬라이드 안의 요소에 적용하고 슬라이드 사이의 간격에는 `spacing` 옵션을 사용하세요. 슬라이드보다 넓은 콘텐츠가 있어도 슬라이드는 늘어나지 않습니다. 이미지, 동영상, iframe은 축소되고 긴 단어는 줄바꿈됩니다. 넓은 표와 같은 그 밖의 콘텐츠는 `overflow-x: auto`를 지정한 요소 안에 넣으세요. 이런 요소를 터치해 움직이면 그 요소가 스크롤되고 슬라이더는 움직이지 않습니다.

## 이벤트

| 이벤트 | 설명 |
|---|---|
| `slide.start` | 슬라이더가 움직이기 시작할 때 발생합니다. |
| `slide.end` | 슬라이더가 멈췄을 때 발생합니다. 움직이는 도중에 다음 움직임이 시작되면 한 번만 발생합니다. |
| `breakpoint.changed` | 열 개수가 바뀌었을 때 발생합니다. |
| `destroy` | 슬라이더가 제거되기 직전에 발생합니다. |

## 접근성

- 화살표와 페이지네이션은 이름이 있는 버튼이며, 현재 페이지는 `aria-current`로 표시됩니다.
- 보이는 영역의 슬라이드만 탭 순서에 포함되고 스크린 리더로 읽을 수 있습니다. 반복할 때 빈 곳을 채우는 복제본은 포함되지 않습니다.
- 슬라이더의 이름은 `_labels.carousel`로 지정됩니다. 더 알맞은 이름을 붙이려면 `sliderm` 요소에 `aria-label`을 설정하세요.
- 사용자가 동작 줄이기를 설정한 경우 슬라이드는 전환 효과 없이 이동하며, 저절로 움직이지 않습니다. 또한 슬라이드 안의 요소에 포커스가 있는 동안에는 자동 재생이 대기합니다.
- 숨겨진 슬라이드 안의 요소가 포커스를 받거나 `#photo-5`와 같은 링크의 대상이 되면 슬라이더가 그 위치로 이동합니다. 직접 작성한 코드에서는 `scrollIntoView()` 대신 `slideTo()`를 사용하세요.
- 포커스가 있는 슬라이드가 화면 밖으로 이동하면 슬라이드 컨테이너가 포커스를 받습니다. 따라서 다음에 Tab 키를 누르면 보이는 슬라이드에서 이어집니다.

복제본은 `cloneNode()`로 만들어지며, 이 메서드는 이벤트 리스너를 복사하지 않습니다. 슬라이드에 이벤트 리스너가 필요하다면 `sliderm` 요소에 리스너를 하나 추가하세요. 복제본의 양식 필드에 사용자가 입력한 내용은 제출되지 않으므로, 양식 필드가 있는 슬라이드에는 `loop: false`와 `preview: false`를 사용하세요.

## 1.x에서 업그레이드하기

대부분의 프로젝트에서는 파일만 교체하면 됩니다. 변경 사항은 다음과 같습니다.

- 왼쪽으로 스와이프하면 다음 슬라이드로, 오른쪽으로 스와이프하면 이전 슬라이드로 이동합니다. 이전에는 반대였습니다.
- 화살표와 페이지네이션 점이 `<div>` 대신 `<button>` 요소로 바뀌었습니다. 클래스 이름은 그대로이지만, CSS가 태그 이름에 의존한다면 확인하세요. `sliderm.css`는 같은 버전의 파일을 사용하세요.
- `destory()`는 `destroy()`로, `destory` 이벤트는 `destroy`로 이름이 바뀌었습니다. 이전 이름도 여전히 작동하지만 더 이상 권장되지 않습니다(deprecated).
- 슬라이더마다 옵션과 확장 기능이 따로 적용됩니다. 필요한 슬라이더마다 각각 전달하세요.
- 기본 브레이크포인트가 더 이상 `columns`의 개수를 늘리지 않습니다. 예를 들어 이전에는 너비가 900픽셀인 화면에서 `columns: 2`가 3열로 바뀌었습니다.
- `slide.end`는 슬라이더가 움직이기 시작할 때가 아니라 멈췄을 때 발생합니다.
- `getPosition()`은 반복이 처음으로 돌아가는 동안에도 새 페이지를 바로 반환하므로, 번호가 범위를 벗어나지 않습니다.
- `slideTo()`는 존재하지 않는 페이지를 무시합니다.
- 슬라이드가 `columns`보다 적거나 그룹이 하나뿐인 슬라이더는 움직이지 않습니다.
- 슬라이드의 복제본에는 `id` 속성과 `name` 속성이 없습니다.
- 위치는 `transform` 스타일에 픽셀이 아닌 백분율로 설정됩니다.
- 넓은 콘텐츠가 더 이상 슬라이드를 늘리지 않습니다. [스타일](#스타일)을 참고하세요.
- 확장 기능이 내장 모듈 `transform`을 대체하는 경우, 숫자 대신 `'calc(-100% + 80px)'`와 같은 CSS 길이를 전달받습니다. `sliderm.go('transform', -100)`은 여전히 픽셀을 의미합니다.
- 확장 기능이 내장 모듈 `slide`를 대체하는 경우, 세 번째 인수가 `'stop'` 또는 `'layout'`일 수 있습니다. 이는 전환 효과 없이 이동하라는 뜻입니다. 1.x용으로 작성된 모듈은 더 이상 슬라이드의 위치를 알 수 없습니다. `preview`를 사용하면 양쪽에 복제본이 하나씩 더 생기고, 슬라이드가 `columns`보다 적으면 복제본이 없기 때문입니다. 위치 계산은 `sliderm.getPage()`에 맡기세요: `sliderm.go('transform', page.axis(page.cell(position)))`.
- `clone`처럼 슬라이드 배치를 담당하는 모듈은 열 개수가 바뀌면 다시 호출됩니다. 그 전에 클래스 이름이 `sliderm__slide--clone` 또는 `sliderm__slide--empty`인 요소는 제거됩니다.
- Sliderm은 TypeScript로 작성되었으며, 패키지에 타입이 포함되어 있습니다. `src`의 파일은 이제 `.ts` 파일이므로 `sliderm/src/...` 대신 `sliderm`을 가져오세요.
- `sliderm.js`는 ES 모듈을 지원하는 브라우저용으로 빌드되었습니다. Internet Explorer는 지원하지 않습니다.

## 소개

Sliderm은 [Terry Lin](https://terryl.in)이 개발했으며, **MIT 라이선스**로 배포됩니다.

제작자의 블로그에서는 [3D 및 AI 연구](https://terryl.in/ko/blog)를 다룹니다. AI 도구 실사용 테스트, AI 기반 개발, Blender와 Three.js를 활용한 3D 작업에 관한 글이 있습니다.

제작자는 PCDIY도 만들고 있습니다. PCDIY의 [온라인 이미지 도구](https://pcdiy.com/ko)를 사용하면 이미지 압축과 크기 조절, HEIC JPG 변환, 배경 제거로 슬라이드에 넣을 이미지를 준비할 수 있습니다. 파일은 사용자의 기기에서 처리되며, 업로드도 회원가입도 필요 없습니다.
