# ![Sliderm - 投影片輪播 JavaScript 函式庫](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | 繁體中文 | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm 是一套投影片輪播（slider、carousel）的 JavaScript 函式庫。`sliderm.js` 約 25 KB（gzip 壓縮後 8 KB），輕量但功能豐富。

- 不依賴任何套件。
- 通過程式碼品質檢查，測試涵蓋 100% 的程式碼行、陳述式與函式。
- 彈性高，可以自行撰寫擴充功能，輕鬆擴充。

## 示範

到[線上試玩頁面](https://terrylinooo.github.io/sliderm.js/)試試各種特效和所有選項，頁面會幫你產生程式碼。[JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/) 上也有示範。

## 功能特色

![輪播示範](https://i.imgur.com/TZdRQVb.gifg)

- 專為行動裝置設計：
    - 多個斷點。
    - 觸控滑動。
    - 預覽上一張和下一張投影片的邊緣。
- 自動播放。
- 無限循環。
- 可以用鍵盤和螢幕閱讀器操作。
- 可以一次切換一整組，或一次切換一個項目。
- 還有更多功能……詳情請見[選項](#選項)。

## 開始使用

安裝

```
npm install sliderm
```

匯入

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

如果你的專案會編譯 Sass，可以改為匯入 `sliderm/src/assets/scss/index.scss`，不必匯入 CSS 檔。

也可以在 HTML 文件中引入 `dist` 目錄裡的檔案，這時 `Sliderm` 會是全域變數。

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## 範例

必須使用以下的 HTML 結構。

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

## 選項

| 選項 | 預設值 | 說明 |
|---|---|---|
| `arrow` | `true` | 顯示箭頭按鈕。 |
| `pagination` | `true` | 顯示分頁圓點。 |
| `spinner` | `true` | 輪播初始化時顯示載入動畫。 |
| `grouping` | `false` | 每次移動的距離：`false` 是一次一個項目，`true` 是一整列。以三欄為例，1 2 3 的下一步是 2 3 4 或 4 5 6。 |
| `loop` | `true` | 播完最後一個項目後，從頭開始。 |
| `preview` | `false` | 顯示上一個和下一個項目的邊緣。 |
| `breakpoint` | `true` | 在較窄的螢幕上減少欄數。 |
| `touch` | `true` | 在觸控裝置上啟用滑動操作。 |
| `autoplay` | `false` | 自動切換投影片。 |
| `columns` | `4` | 可見的項目數量。 |
| `duration` | `1000` | 轉場的持續時間，單位為毫秒。 |
| `spacing` | `10` | 項目之間的間距，單位為像素。 |
| `align` | `'center'` | 項目的垂直對齊方式：`'top'`、`'center'` 或 `'bottom'`。 |
| `effect` | `'slide'` | 投影片的切換方式。`'slide'` 是移動投影片，其他方式請見[特效](#特效)。 |
| `lightbox` | `false` | 以完整尺寸顯示照片，請見 [Lightbox](#lightbox)。 |
| `extensions` | `[]` | 你自己的模組和元件，每一個都是具名函式。 |

除了 CSS 選擇器，也可以傳入 DOM 元素：`new Sliderm(element, options)`。

各項功能的細節，由名稱相同但加上 `_` 前綴的選項設定。沒有填寫的欄位會沿用預設值。

| 選項 | 預設值 |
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

- `_arrow`：`size` 介於 13 到 28 之間，`shape` 是 `'circle'`、`'square'` 或 `'none'`，`bold` 是 1、2 或 3。
- `_pagination`：圓點的邊框顏色，以及目前頁面圓點的邊框顏色。任何 CSS 顏色都可以使用。
- `_breakpoint`：鍵是欄數，值是螢幕寬度（像素），螢幕比這個寬度窄時就會套用該欄數。斷點只會減少 `columns` 的數量。如果設定了 `columns` 欄位，就會取代所有預設的斷點。
- `_touch`：`threshold` 是滑動的最短距離，單位為像素；`duration` 是滑動的最長時間，單位為毫秒。移動距離更短就算是點按，所以會開啟連結。瀏覽器本身會把 10 到 15 像素以內的移動視為點按，因此門檻設得太低，連結會比較難點。
- `_labels`：提供給螢幕閱讀器的文字。如果你的網站不是英文，請翻譯這些字串。

## 特效

預設的切換方式是移動投影片（`effect: 'slide'`），你也可以改用 118 種特效之一。特效放在獨立的檔案裡，用不到的人不必載入。

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| 分類 | 特效 |
|---|---|
| 3D 物件 | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| 移動 | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| 碎片 | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| 形狀 | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| 著色器特效（WebGL） | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D 照片（WebGL） | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- 使用 WebGL 的特效需要每張投影片都有圖片，其他特效則適用於任何內容。
- 特效無法與 `preview` 同時使用，這時投影片會照一般方式移動。
- 深度類特效會把照片變成 3D 場景，隨著滑鼠或手機的移動而變化。請為圖片加上深度圖，白色代表近，黑色代表遠：`<img src="photo.jpg" data-depth="photo-depth.jpg">`。iPhone 未經授權不會提供動作資料，所以照片在 iPhone 上會自己移動。有多欄時，照片只有在切換過程中才有深度效果。
- 來自其他網站的圖片需要加上 `crossorigin` 屬性，並取得該網站的許可。如果某個特效無法使用，會以 `fade` 代替。
- 偏好減少動態效果的使用者不會看到任何特效。

### 多欄

每張投影片各自切換，一張接著一張。設定 `grouping: true` 時，會全部換成新的投影片。

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| 欄位 | 預設值 | 說明 |
|---|---|---|
| `target` | `'slide'` | `'slide'` 讓每張投影片各自切換，`'row'` 則把整列當成一張圖片來切換。 |
| `stagger` | `0.4` | 最後一張投影片比第一張晚多久開始，以占 `duration` 的比例表示：從 `0`（全部同時）到 `0.9`。 |

## Lightbox

以完整尺寸顯示照片。這是一個擴充功能，有自己的指令碼和 CSS 檔。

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

| 欄位 | 預設值 | 說明 |
|---|---|---|
| `trigger` | `'image'` | 開啟 Lightbox 的方式：`'image'` 是點擊照片的任何位置，`'button'` 是點擊照片右下角的按鈕。 |
| `caption` | `true` | 顯示 `data-caption` 的文字，或投影片中 `<figcaption>` 的文字。 |

- Lightbox 會使用每張投影片的第一張圖片。要指定較大的檔案，可以使用 `<img src="small.jpg" data-full="large.jpg">`，或讓圖片連結到該檔案。
- 如果照片是通往其他頁面的連結，請使用 `trigger: 'button'`。使用 `'image'` 時，點擊會開啟 Lightbox，而不是連結。
- 可以用方向鍵、Escape 鍵和滑動手勢操作。關閉後，輪播會停在同一張照片。
- 會觸發 `lightbox.open` 和 `lightbox.close` 事件。按鈕文字可以用 `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }` 翻譯。

## 方法

| 方法 | 說明 |
|---|---|
| `slideTo(page)` | 移動到指定頁面，頁碼從 1 開始。`'>'` 是下一頁，`'<'` 是上一頁。指定的頁面不存在時會忽略。 |
| `getPosition()` | 回傳目前的頁碼。 |
| `on(event, handler)` | 加入事件監聽器。 |
| `off(event, handler)` | 移除一個事件監聽器；如果省略處理函式，則移除該事件的所有監聽器。 |
| `getOption(name)` | 回傳選項的值，例如 `'columns'` 或 `'arrow.size'`。`columns` 是符合目前螢幕的欄數。 |
| `updateOption(name, value)` | 變更選項。如果是與版面配置有關的選項，投影片會重新排列：`columns`、`grouping`、`loop`、`preview`、`preview.edge`、`breakpoint`、`breakpoint.columns`、`spacing` 和 `align`。 |
| `destroy()` | 移除 Sliderm 加入的所有內容，並還原原本的 HTML。之後再呼叫這些方法不會有任何作用。 |

調整視窗大小後，只要使用者沒有移動輪播，原本排在第一張的投影片仍會顯示在畫面上。

## 樣式

每張投影片的寬度都相同，而且只取決於 `columns`。Sliderm 會設定投影片的 `flex`、`min-width`、`max-width`、`box-sizing`、水平方向的 `margin` 以及 `padding`，所以請改為設定投影片內部元素的樣式，並用 `spacing` 選項調整間距。比投影片寬的內容不會把投影片撐開：圖片、影片和 iframe 會縮小，過長的單字會換行；至於其他內容，例如很寬的表格，請放進設有 `overflow-x: auto` 的元素裡。觸控這類元素時會捲動該元素，不會移動輪播。

## 事件

| 事件 | 說明 |
|---|---|
| `slide.start` | 輪播開始移動。 |
| `slide.end` | 輪播已經停止。如果移動途中被下一次移動打斷，只會觸發一次。 |
| `breakpoint.changed` | 欄數已經改變。 |
| `destroy` | 輪播即將銷毀。 |

## 無障礙

- 箭頭和分頁都是有名稱的按鈕，目前頁面會以 `aria-current` 標示。
- 只有可見範圍內的投影片會納入 Tab 鍵順序，並提供給螢幕閱讀器。用來填補循環空隙的複本則不會。
- 輪播的名稱來自 `_labels.carousel`。在你的 `sliderm` 元素上設定 `aria-label`，就能取一個更貼切的名稱。
- 如果使用者偏好減少動態效果，投影片移動時不會有轉場，也不會自動移動。投影片中有元素取得焦點時，自動播放也會暫停等待。
- 如果隱藏的投影片中有元素取得焦點，或是成為 `#photo-5` 這類連結的目標，輪播就會移動到那裡。在你自己的程式碼中，請使用 `slideTo()`，不要使用 `scrollIntoView()`。
- 如果擁有焦點的投影片被移出畫面，焦點會移到投影片容器，這樣下一次按 Tab 鍵時就會從可見的投影片繼續。

複本是用 `cloneNode()` 建立的，不會複製事件監聽器。如果你的投影片需要監聽器，請在 `sliderm` 元素上加入一個。使用者在複本的表單欄位中輸入的內容不會送出，所以含有表單欄位的投影片請使用 `loop: false` 和 `preview: false`。

## 從 1.x 升級

大多數專案只需要替換檔案。以下是有變動的地方：

- 向左滑動會到下一張投影片，向右滑動會到上一張。以前的方向相反。
- 箭頭和分頁圓點從 `<div>` 改為 `<button>` 元素。類別名稱不變，但如果你的 CSS 依賴標籤名稱，請檢查一下。請使用相同版本的 `sliderm.css`。
- `destory()` 現在改名為 `destroy()`，`destory` 事件改名為 `destroy`。舊名稱仍然可用，但已棄用。
- 每個輪播都有自己的選項和擴充功能。請分別傳給每個需要的輪播。
- 預設的斷點不會再增加 `columns` 的數量。舉例來說，以前 `columns: 2` 在 900 像素寬的螢幕上會變成 3 欄。
- `slide.end` 會在輪播停止時觸發，而不是在開始時。
- 循環回到開頭時，`getPosition()` 會立即回傳新的頁碼，所以數字不會超出範圍。
- `slideTo()` 會忽略不存在的頁面。
- 投影片數量少於 `columns`，或只有一組投影片的輪播不會移動。
- 投影片的複本沒有 `id` 和 `name` 屬性。
- 位置在 `transform` 樣式中以百分比設定，而不是像素。
- 過寬的內容不會再把投影片撐開。請見[樣式](#樣式)。
- 如果擴充功能取代了內建的 `transform` 模組，收到的會是 `'calc(-100% + 80px)'` 這類 CSS 長度，而不是數字。`sliderm.go('transform', -100)` 的單位仍然是像素。
- 如果擴充功能取代了內建的 `slide` 模組，第三個參數可能是 `'stop'` 或 `'layout'`，代表直接到該位置，不要轉場。為 1.x 撰寫的模組已經無法得知投影片的位置：使用 `preview` 時，兩側會各多一份複本；投影片數量少於 `columns` 時，則不會有複本。請交給 `sliderm.getPage()` 計算：`sliderm.go('transform', page.axis(page.cell(position)))`。
- 欄數改變時，會再次呼叫負責排列投影片的模組，例如 `clone`。在那之前，會先移除類別名稱為 `sliderm__slide--clone` 或 `sliderm__slide--empty` 的元素。
- Sliderm 以 TypeScript 撰寫，套件已包含型別。`src` 裡的檔案現在是 `.ts` 檔，所以請匯入 `sliderm`，不要匯入 `sliderm/src/...`。
- `sliderm.js` 是為支援 ES 模組的瀏覽器建置的，不支援 Internet Explorer。

## 關於

Sliderm 由 [Terry Lin](https://terryl.in) 開發，以 **MIT 授權條款**釋出。

作者的部落格分享 [3D 與 AI 研究](https://terryl.in/zh-tw/blog)：AI 工具實測、AI 驅動開發，以及使用 Blender 和 Three.js 的 3D 創作。

作者也開發了 PCDIY，其中的[線上圖片工具](https://pcdiy.com/zh-tw)可以幫你準備投影片要用的圖片：壓縮圖片、調整圖片尺寸、HEIC 轉 JPG，以及去背。檔案都在你自己的裝置上處理，不必上傳，也不必註冊。
