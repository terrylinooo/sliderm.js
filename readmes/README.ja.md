# ![Sliderm - スライダー／カルーセル JavaScript ライブラリ](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | 日本語 | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm は、スライダーとカルーセルのための JavaScript ライブラリです。`sliderm.js` は約 25 KB（gzip 圧縮時 8 KB）と軽量ながら、機能は豊富です。

- 依存ライブラリなし。
- コード品質チェックに合格し、テストは行・文・関数を 100% カバー。
- 柔軟な設計で、独自の拡張機能を書いて簡単に拡張可能。

## デモ

[プレイグラウンド](https://terrylinooo.github.io/sliderm.js/)では、エフェクトとすべてのオプションを試すことができ、コードも自動で生成されます。[JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/) にもデモがあります。

## 特長

![スライダーのデモ](https://i.imgur.com/TZdRQVb.gifg)

- モバイル端末向けの設計：
    - 複数のブレークポイント。
    - タッチ操作でスワイプ。
    - 前後のアイテムの端をプレビュー表示。
- 自動再生。
- 無限ループ。
- キーボードとスクリーンリーダーで操作可能。
- グループ単位でも、1 つずつでもスライド可能。
- その他の機能について、詳しくは[オプション](#オプション)をご覧ください。

## はじめに

インストール

```
npm install sliderm
```

インポート

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

プロジェクトで Sass をコンパイルしている場合は、CSS ファイルの代わりに `sliderm/src/assets/scss/index.scss` をインポートできます。

または、`dist` ディレクトリのファイルを HTML ドキュメントで読み込みます。この場合、`Sliderm` はグローバル変数として利用できます。

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## 使用例

次の HTML 構造が必要です。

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

## オプション

| オプション | デフォルト値 | 説明 |
|---|---|---|
| `arrow` | `true` | 矢印ボタンを表示します。 |
| `pagination` | `true` | ページネーションのドットを表示します。 |
| `spinner` | `true` | スライダーの初期化中にスピナーを表示します。 |
| `grouping` | `false` | 一度にスライドする量。`false` は 1 アイテムずつ、`true` は 1 行分です。3 カラムの場合、1 2 3 の次はそれぞれ 2 3 4、4 5 6 になります。 |
| `loop` | `true` | 最後のアイテムの次は最初に戻ります。 |
| `preview` | `false` | 前後のアイテムの端を表示します。 |
| `breakpoint` | `true` | 狭い画面でカラム数を減らします。 |
| `touch` | `true` | タッチデバイスでのスワイプを有効にします。 |
| `autoplay` | `false` | 自動でスライドします。 |
| `columns` | `4` | 表示するアイテムの数。 |
| `duration` | `1000` | トランジションの時間（ミリ秒）。 |
| `spacing` | `10` | アイテム間の余白（ピクセル）。 |
| `align` | `'center'` | アイテムの垂直方向の配置。`'top'`、`'center'`、`'bottom'` のいずれかです。 |
| `effect` | `'slide'` | スライドの切り替え方法。`'slide'` はスライドを移動させます。その他は[エフェクト](#エフェクト)をご覧ください。 |
| `lightbox` | `false` | 写真をフルサイズで表示します。[Lightbox](#lightbox) をご覧ください。 |
| `extensions` | `[]` | 独自のモジュールとコンポーネント。それぞれ名前付き関数で指定します。 |

CSS セレクターの代わりに DOM 要素を渡すこともできます：`new Sliderm(element, options)`。

各機能の詳細は、同じ名前の先頭に `_` を付けたオプションで設定します。省略したフィールドにはデフォルト値が使われます。

| オプション | デフォルト値 |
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

- `_arrow`：`size` は 13～28、`shape` は `'circle'`、`'square'`、`'none'` のいずれか、`bold` は 1、2、3 のいずれかです。
- `_pagination`：ドットの枠線の色と、現在のページのドットの枠線の色です。CSS の色であれば何でも使えます。
- `_breakpoint`：キーはカラム数、値は画面幅（ピクセル）で、画面幅がその値を下回ると適用されます。ブレークポイントは `columns` の数を減らすだけで、増やすことはありません。`columns` フィールドを設定すると、デフォルトのブレークポイントはすべて置き換えられます。
- `_touch`：`threshold` はスワイプと判定する最小距離（ピクセル）、`duration` はスワイプの最大時間（ミリ秒）です。それより短い動きはタップとみなされ、リンクが開きます。ブラウザー自体も 10～15 ピクセルまでの動きをタップとして扱うため、この距離を大幅に小さくするとリンクをタップしにくくなります。
- `_labels`：スクリーンリーダー向けのテキストです。サイトが英語でない場合は翻訳してください。

## エフェクト

デフォルトの動作（`effect: 'slide'`）ではスライドが移動しますが、代わりに 118 種類のエフェクトのいずれかで切り替えることができます。エフェクトは別ファイルになっているため、使わない場合は読み込む必要がありません。

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| グループ | エフェクト |
|---|---|
| 3D オブジェクト | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| 動き | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| 分割 | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| 図形 | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| シェーダーエフェクト（WebGL） | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D 写真（WebGL） | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- WebGL のエフェクトには、各スライドに画像が必要です。その他のエフェクトはどのようなコンテンツでも使えます。
- エフェクトは `preview` と併用できません。併用した場合、スライドは通常どおり移動します。
- 奥行きのあるエフェクトは、写真を 3D シーンに変え、マウスやスマートフォンの動きに追従させます。画像には深度マップを追加してください。白が手前、黒が奥です：`<img src="photo.jpg" data-depth="photo-depth.jpg">`。iPhone では許可がないと端末の動きを取得できないため、写真は自動で動きます。複数カラムの場合、写真に奥行きが付くのは切り替え中だけです。
- 別のサイトの画像には、`crossorigin` 属性とそのサイトの許可が必要です。エフェクトを使用できない場合は、`fade` に置き換えられます。
- 「動きを減らす」設定を有効にしているユーザーには、エフェクトは表示されません。

### 複数カラム

スライドは 1 枚ずつ順番に切り替わります。`grouping: true` の場合は、すべてが新しいスライドに入れ替わります。

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| フィールド | デフォルト値 | 説明 |
|---|---|---|
| `target` | `'slide'` | `'slide'` はスライドを 1 枚ずつ個別に、`'row'` は行全体を 1 枚の画像として切り替えます。 |
| `stagger` | `0.4` | 最初のスライドに対する最後のスライドの開始の遅れ。`duration` に対する割合を `0`（すべて同時）から `0.9` で指定します。 |

## Lightbox

写真をフルサイズで表示します。専用のスクリプトと CSS ファイルを持つ拡張機能です。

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

| フィールド | デフォルト値 | 説明 |
|---|---|---|
| `trigger` | `'image'` | Lightbox を開く方法。`'image'` は写真のどこをクリックしても開き、`'button'` は写真の右下のボタンで開きます。 |
| `caption` | `true` | `data-caption` のテキスト、またはスライド内の `<figcaption>` のテキストを表示します。 |

- 各スライドの最初の画像が使われます。より大きなファイルを表示するには、`<img src="small.jpg" data-full="large.jpg">` のように指定するか、画像にそのファイルへのリンクを設定します。
- 写真が他のページへのリンクになっている場合は、`trigger: 'button'` を使ってください。`'image'` では、クリックするとリンク先ではなく Lightbox が開きます。
- 矢印キー、Escape キー、スワイプで操作できます。閉じた後は、スライダーにも同じ写真が表示されます。
- `lightbox.open` と `lightbox.close` のイベントを発行します。ボタンのテキストは `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }` で翻訳できます。

## メソッド

| メソッド | 説明 |
|---|---|
| `slideTo(page)` | 指定したページへスライドします。ページ番号は 1 から始まります。`'>'` は次のページ、`'<'` は前のページです。存在しないページは無視されます。 |
| `getPosition()` | 現在のページ番号を返します。 |
| `on(event, handler)` | イベントリスナーを追加します。 |
| `off(event, handler)` | イベントリスナーを削除します。ハンドラーを省略すると、すべて削除します。 |
| `getOption(name)` | オプションの値を返します（例：`'columns'`、`'arrow.size'`）。`columns` は現在の画面に合わせたカラム数です。 |
| `updateOption(name, value)` | オプションを変更します。レイアウトに関わるオプション（`columns`、`grouping`、`loop`、`preview`、`preview.edge`、`breakpoint`、`breakpoint.columns`、`spacing`、`align`）の場合は、スライドが再配置されます。 |
| `destroy()` | Sliderm が追加したものをすべて削除し、元の HTML に戻します。以降、メソッドを呼び出しても何も起こりません。 |

リサイズしても、ユーザーがスライダーを動かさない限り、それまで先頭にあったスライドが引き続き表示されます。

## スタイル

すべてのスライドは同じ幅で、その幅は `columns` だけで決まります。スライドの `flex`、`min-width`、`max-width`、`box-sizing`、左右の `margin`、`padding` は Sliderm が設定するため、スタイルはスライド内の要素に指定し、スライド間の余白には `spacing` オプションを使ってください。スライドより幅の広いコンテンツがあっても、スライドは広がりません。画像、動画、iframe は縮小され、長い単語は折り返されます。幅の広い表など、それ以外のものは `overflow-x: auto` を指定した要素に入れてください。そのような要素をタッチで操作すると要素自体がスクロールし、スライダーは動きません。

## イベント

| イベント | 説明 |
|---|---|
| `slide.start` | スライダーが動き始めたとき。 |
| `slide.end` | スライダーが停止したとき。動きの途中で次の動きが始まった場合は、1 回だけ発行されます。 |
| `breakpoint.changed` | カラム数が変わったとき。 |
| `destroy` | スライダーが破棄される直前。 |

## アクセシビリティ

- 矢印とページネーションは名前の付いたボタンで、現在のページには `aria-current` が付きます。
- タブ順序に含まれ、スクリーンリーダーで読み上げられるのは、表示領域内のスライドだけです。ループの隙間を埋めるための複製は対象外です。
- スライダーの名前には `_labels.carousel` が使われます。より適切な名前を付けるには、`sliderm` 要素に `aria-label` を設定してください。
- ユーザーが「動きを減らす」設定を有効にしている場合、スライドはトランジションなしで切り替わり、自動では動きません。また、スライド内の要素にフォーカスがある間は、自動再生も待機します。
- 非表示のスライド内の要素がフォーカスを受け取った場合や、`#photo-5` のようなリンクのターゲットになった場合、スライダーはその位置へ移動します。独自のコードから移動させる場合は、`scrollIntoView()` ではなく `slideTo()` を使ってください。
- フォーカスのあるスライドが表示領域の外へ移動すると、スライドのコンテナーがフォーカスを受け取ります。そのため、次に Tab キーを押すと、表示中のスライドから続けて移動できます。

複製は `cloneNode()` で作成されるため、イベントリスナーはコピーされません。スライドにイベントリスナーが必要な場合は、`sliderm` 要素に 1 つ追加してください。複製のフォームフィールドにユーザーが入力した内容は送信されないため、フォームフィールドを含むスライドでは `loop: false` と `preview: false` を使ってください。

## 1.x からのアップグレード

ほとんどのプロジェクトでは、ファイルを置き換えるだけで済みます。変更点は次のとおりです。

- 左にスワイプすると次のスライド、右にスワイプすると前のスライドへ移動します。以前は逆でした。
- 矢印とページネーションのドットは、`<div>` ではなく `<button>` 要素になりました。クラス名は同じですが、CSS がタグ名に依存している場合は確認してください。`sliderm.css` は同じバージョンのものを使ってください。
- `destory()` は `destroy()` に、イベント `destory` は `destroy` に名前が変わりました。古い名前も引き続き使えますが、非推奨です。
- オプションと拡張機能は、スライダーごとに独立しています。必要とするスライダーそれぞれに渡してください。
- デフォルトのブレークポイントによって `columns` の数が増えることはなくなりました。以前は、たとえば `columns: 2` が幅 900 ピクセルの画面で 3 カラムになっていました。
- `slide.end` は、スライダーが動き始めたときではなく、停止したときに発行されます。
- `getPosition()` は、ループが最初に戻る途中でもすぐに新しいページを返すため、番号が範囲外になることはありません。
- `slideTo()` は存在しないページを無視します。
- スライドの数が `columns` より少ないスライダーや、グループが 1 つしかないスライダーは動きません。
- スライドの複製には `id` 属性と `name` 属性が付きません。
- 位置は `transform` スタイルに、ピクセルではなくパーセントで設定されます。
- 幅の広いコンテンツによってスライドが広がることはなくなりました。[スタイル](#スタイル)をご覧ください。
- 拡張機能で組み込みモジュール `transform` を置き換えている場合、数値ではなく `'calc(-100% + 80px)'` のような CSS の長さが渡されます。`sliderm.go('transform', -100)` は引き続きピクセルを意味します。
- 拡張機能で組み込みモジュール `slide` を置き換えている場合、第 3 引数に `'stop'` または `'layout'` が渡されることがあります。これは、トランジションなしで移動することを意味します。1.x 向けに書かれたモジュールでは、スライドの位置を正しく把握できなくなりました。`preview` を使うと両側に複製が 1 つずつ増え、スライドの数が `columns` より少ない場合は複製が作られないためです。位置の計算は `sliderm.getPage()` に任せてください：`sliderm.go('transform', page.axis(page.cell(position)))`。
- `clone` など、スライドの配置を担うモジュールは、カラム数が変わると再度呼び出されます。その前に、クラス名が `sliderm__slide--clone` または `sliderm__slide--empty` の要素は削除されます。
- Sliderm は TypeScript で書かれており、パッケージには型定義が含まれています。`src` 内のファイルは `.ts` ファイルになったため、`sliderm/src/...` ではなく `sliderm` をインポートしてください。
- `sliderm.js` は ES モジュールに対応したブラウザー向けにビルドされています。Internet Explorer には対応していません。

## Sliderm について

Sliderm は [Terry Lin](https://terryl.in) が開発し、**MIT ライセンス**で公開しています。

作者のブログでは、[3D と AI の研究](https://terryl.in/ja/blog)を扱っています。AI ツールの実践的な検証、AI 駆動開発、Blender と Three.js を使った 3D 制作などの記事があります。

作者は PCDIY も開発しています。PCDIY の[オンライン画像ツール](https://pcdiy.com/ja)は、画像の圧縮やリサイズ、HEIC から JPG への変換、背景の削除など、スライド用の画像の準備に役立ちます。ファイルはお使いの端末上で処理され、アップロードも会員登録も不要です。
