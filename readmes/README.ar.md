# ![Sliderm - مكتبة JavaScript لعارض الشرائح والكاروسيل](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | العربية | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

مكتبة Sliderm هي مكتبة JavaScript لإنشاء عارض شرائح (slider) وكاروسيل (carousel). يبلغ حجم الملف `sliderm.js` نحو 25 كيلوبايت (8 كيلوبايت بعد الضغط بصيغة gzip)، فهي خفيفة لكنها غنية بالميزات.

- بلا أي اعتماديات.
- اجتازت فحص جودة الشيفرة، مع اختبارات تغطي 100% من الأسطر والتعليمات والدوال.
- مرنة وسهلة التوسيع بكتابة إضافاتك الخاصة.

## عرض تجريبي

جرّب التأثيرات وجميع الخيارات في [ساحة التجربة](https://terrylinooo.github.io/sliderm.js/)، وهي تكتب الشيفرة نيابةً عنك. يتوفر أيضًا عرض تجريبي على [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## الميزات

![عرض تجريبي لعارض الشرائح](https://i.imgur.com/TZdRQVb.gifg)

- تصميم ملائم للأجهزة المحمولة:
    - نقاط توقف متعددة.
    - التنقل بالسحب باللمس.
    - إظهار حافة الشريحة السابقة والشريحة التالية.
- تشغيل تلقائي.
- تكرار لا نهائي.
- قابل للاستخدام بلوحة المفاتيح وقارئ الشاشة.
- تمرير مجموعة كاملة من الشرائح دفعة واحدة أو شريحة واحدة في كل مرة.
- والمزيد... راجع [الخيارات](#الخيارات) لمعرفة التفاصيل.

## البدء

التثبيت

```
npm install sliderm
```

الاستيراد

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

إذا كان مشروعك يُصرِّف Sass، فيمكنك استيراد `sliderm/src/assets/scss/index.scss` بدلًا من ملف CSS.

أو ضمِّن ملفات المجلد `dist` في مستند HTML، وعندئذٍ يصبح `Sliderm` متاحًا كمتغير عام.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## أمثلة

بنية HTML هذه مطلوبة.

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

## الخيارات

| الخيار | القيمة الافتراضية | الوصف |
|---|---|---|
| `arrow` | `true` | يعرض أزرار الأسهم. |
| `pagination` | `true` | يعرض نقاط ترقيم الصفحات. |
| `spinner` | `true` | يعرض مؤشر تحميل أثناء تهيئة عارض الشرائح. |
| `grouping` | `false` | مقدار التمرير: القيمة `false` تعني شريحة واحدة في كل مرة، والقيمة `true` تعني الصف كاملًا. مع ثلاثة أعمدة، تتحول 1 2 3 إلى 2 3 4 أو 4 5 6. |
| `loop` | `true` | يبدأ من جديد بعد الشريحة الأخيرة. |
| `preview` | `false` | يُظهر حافتي الشريحتين السابقة والتالية. |
| `breakpoint` | `true` | يقلل عدد الأعمدة على الشاشات الضيقة. |
| `touch` | `true` | يفعّل السحب على الأجهزة التي تعمل باللمس. |
| `autoplay` | `false` | يمرر الشرائح تلقائيًا. |
| `columns` | `4` | عدد الشرائح الظاهرة. |
| `duration` | `1000` | مدة الانتقال بالمللي ثانية. |
| `spacing` | `10` | المسافة بين الشرائح بالبكسل. |
| `align` | `'center'` | المحاذاة العمودية للشرائح: `'top'` أو `'center'` أو `'bottom'`. |
| `effect` | `'slide'` | طريقة تبديل الشرائح. القيمة `'slide'` تحركها، وللقيم الأخرى راجع [التأثيرات](#التأثيرات). |
| `lightbox` | `false` | يعرض الصور بالحجم الكامل، راجع [Lightbox](#lightbox). |
| `extensions` | `[]` | وحداتك ومكوناتك الخاصة. كل منها دالة لها اسم. |

بدلًا من محدِّد CSS، يمكنك أيضًا تمرير عنصر DOM: `new Sliderm(element, options)`.

تُضبط تفاصيل كل ميزة بخيار يحمل الاسم نفسه مسبوقًا بالبادئة `_`. الحقول التي لا تذكرها تحتفظ بقيمها الافتراضية.

| الخيار | القيمة الافتراضية |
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

- الخيار `_arrow`: قيمة `size` بين 13 و28، وقيمة `shape` هي `'circle'` أو `'square'` أو `'none'`، وقيمة `bold` هي 1 أو 2 أو 3.
- الخيار `_pagination`: لون إطار النقاط، ولون إطار نقطة الصفحة الحالية. يصلح أي لون في CSS.
- الخيار `_breakpoint`: المفاتيح هي أعداد الأعمدة، والقيم هي عروض الشاشة بالبكسل التي تُطبَّق هذه الأعداد عندما يقل العرض عنها. نقاط التوقف تقلل عدد `columns` فقط. إذا ضبطت الحقل `columns`، فإنه يحل محل جميع نقاط التوقف الافتراضية.
- الخيار `_touch`: الحقل `threshold` هو أدنى مسافة للسحب بالبكسل، والحقل `duration` هو أقصى مدة له بالمللي ثانية. الحركة الأقصر من ذلك تُعد نقرة، ولذلك تفتح الرابط. تتعامل المتصفحات نفسها مع مسافة 10 إلى 15 بكسل على أنها نقرة، ولذلك فإن تقليل الحد كثيرًا عن ذلك يجعل النقر على الروابط أصعب.
- الخيار `_labels`: النصوص المخصصة لقارئات الشاشة. ترجمها إذا لم يكن موقعك بالإنجليزية.

## التأثيرات

بدّل الشرائح بأحد التأثيرات البالغ عددها 118 بدلًا من تحريكها، وهو السلوك الافتراضي (`effect: 'slide'`). التأثيرات موجودة في ملف مستقل، فلا يضطر إلى تحميلها من لا يستخدمها.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| المجموعة | التأثيرات |
|---|---|
| مجسمات ثلاثية الأبعاد | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| حركات | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| قِطع | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| أشكال | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| تأثيرات التظليل (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| صور ثلاثية الأبعاد (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- تحتاج تأثيرات WebGL إلى صورة في كل شريحة. أما التأثيرات الأخرى فتعمل مع أي محتوى.
- لا تعمل التأثيرات مع `preview`، وفي هذه الحالة تتحرك الشرائح كالمعتاد.
- تحوّل تأثيرات العمق الصورة إلى مشهد ثلاثي الأبعاد يتبع حركة الفأرة أو حركة الهاتف. أضف إلى الصورة خريطة عمق، حيث الأبيض قريب والأسود بعيد: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. لا تتيح أجهزة iPhone بيانات الحركة دون إذن، ولذلك تتحرك الصورة عليها من تلقاء نفسها. ومع وجود عدة أعمدة، لا يظهر عمق الصور إلا أثناء تبدلها.
- تحتاج الصور القادمة من موقع آخر إلى السمة `crossorigin` وإلى إذن ذلك الموقع. وإذا تعذر استخدام تأثير ما، يحل محله `fade`.
- لا تظهر أي تأثيرات للمستخدمين الذين يفضلون تقليل الحركة.

### عدة أعمدة

تتبدل كل شريحة على حدة، واحدة تلو الأخرى. ومع `grouping: true` تحل شرائح جديدة محلها جميعًا.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| الحقل | القيمة الافتراضية | الوصف |
|---|---|---|
| `target` | `'slide'` | القيمة `'slide'` تبدّل كل شريحة على حدة، والقيمة `'row'` تبدّل الصف كاملًا كصورة واحدة. |
| `stagger` | `0.4` | مقدار تأخر بدء الشريحة الأخيرة عن الأولى، كجزء من `duration`: من `0` (كلها معًا) إلى `0.9`. |

## Lightbox

اعرض الصور بالحجم الكامل. هذه إضافة لها ملف سكربت وملف CSS خاصان بها.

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

| الحقل | القيمة الافتراضية | الوصف |
|---|---|---|
| `trigger` | `'image'` | ما الذي يفتح Lightbox: القيمة `'image'` تعني النقر في أي مكان على الصورة، والقيمة `'button'` تعني زرًا في زاويتها السفلية اليمنى. |
| `caption` | `true` | يعرض نص `data-caption`، أو نص `<figcaption>` الموجود في الشريحة. |

- تُستخدم الصورة الأولى في كل شريحة. حدد ملفًا أكبر باستخدام `<img src="small.jpg" data-full="large.jpg">`، أو اجعل الصورة رابطًا إليه.
- إذا كانت الصور روابط إلى صفحات أخرى، فاستخدم `trigger: 'button'`. أما مع `'image'` فإن النقر يفتح Lightbox بدلًا من الرابط.
- يمكن التحكم به بمفاتيح الأسهم ومفتاح Escape والسحب. وبعد إغلاقه يعرض عارض الشرائح الصورة نفسها.
- تُطلق هذه الإضافة الحدثين `lightbox.open` و`lightbox.close`. ترجم نصوص أزرارها باستخدام `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## الدوال

| الدالة | الوصف |
|---|---|
| `slideTo(page)` | تنتقل إلى صفحة محددة، ويبدأ الترقيم من 1. القيمة `'>'` تعني الصفحة التالية، والقيمة `'<'` تعني السابقة. ويجري تجاهل الصفحة غير الموجودة. |
| `getPosition()` | تُرجع رقم الصفحة الحالية. |
| `on(event, handler)` | تضيف مستمعًا لحدث. |
| `off(event, handler)` | تزيل مستمعًا لحدث، أو جميع مستمعيه إذا لم تحدد دالة المعالجة. |
| `getOption(name)` | تُرجع قيمة خيار، مثل `'columns'` أو `'arrow.size'`. وقيمة `columns` هي العدد المناسب للشاشة الحالية. |
| `updateOption(name, value)` | تغيّر خيارًا. ويُعاد ترتيب الشرائح إذا كان الخيار متعلقًا بتخطيطها: `columns` و`grouping` و`loop` و`preview` و`preview.edge` و`breakpoint` و`breakpoint.columns` و`spacing` و`align`. |
| `destroy()` | تزيل كل ما أضافته Sliderm وتعيد HTML الأصلي. ولا تفعل الدوال شيئًا بعد ذلك. |

بعد تغيير حجم النافذة، يظل عارض الشرائح يعرض الشريحة التي كانت الأولى قبل ذلك، ما دام المستخدم لم يحركه.

## الأنماط

لجميع الشرائح العرض نفسه، وهو يعتمد على `columns` فقط. تضبط Sliderm للشرائح `flex` و`min-width` و`max-width` و`box-sizing` و`margin` الأفقي و`padding`، لذا نسّق العناصر الموجودة داخل الشرائح بدلًا منها، واستخدم الخيار `spacing` للمسافة بينها. المحتوى الأعرض من الشريحة لا يمددها: تُصغَّر الصور ومقاطع الفيديو وعناصر iframe، وتُكسر الكلمات الطويلة على عدة أسطر، أما أي شيء آخر، مثل جدول عريض، فضعه في عنصر له `overflow-x: auto`. والسحب باللمس على هذا العنصر يمرر محتواه ولا يحرك عارض الشرائح.

## الأحداث

| الحدث | الوصف |
|---|---|
| `slide.start` | بدأ عارض الشرائح بالتحرك. |
| `slide.end` | توقف عارض الشرائح. يُطلق هذا الحدث مرة واحدة فقط إذا قاطعت الحركة التالية الحركة الجارية. |
| `breakpoint.changed` | تغيّر عدد الأعمدة. |
| `destroy` | عارض الشرائح على وشك أن يُزال. |

## إمكانية الوصول

- الأسهم ونقاط ترقيم الصفحات أزرار لها أسماء، والصفحة الحالية مميزة بالسمة `aria-current`.
- الشرائح الموجودة في المنطقة الظاهرة هي وحدها ضمن ترتيب التنقل بمفتاح Tab والمتاحة لقارئات الشاشة. أما النسخ التي تملأ الفراغات عند التكرار فليست كذلك.
- يأخذ عارض الشرائح اسمه من `_labels.carousel`. أضف `aria-label` إلى عنصر `sliderm` لديك لتمنحه اسمًا أفضل.
- إذا كان المستخدم يفضل تقليل الحركة، فإن الشرائح تتبدل دون انتقال متحرك، ولا تتحرك من تلقاء نفسها. كما ينتظر التشغيل التلقائي ما دام التركيز على عنصر داخل إحدى الشرائح.
- إذا انتقل التركيز إلى عنصر في شريحة مخفية، أو كان هذا العنصر هدفًا لرابط مثل `#photo-5`، ينتقل عارض الشرائح إليه. وفي شيفرتك، استخدم `slideTo()` بدلًا من `scrollIntoView()`.
- إذا خرجت الشريحة التي عليها التركيز من المنطقة الظاهرة، ينتقل التركيز إلى حاوية الشرائح، لكي تتابع الضغطة التالية على مفتاح Tab التنقل في الشرائح الظاهرة.

تُنشأ النسخ باستخدام `cloneNode()`، وهي لا تنسخ مستمعي الأحداث. إذا كانت شرائحك تحتاج إليها، فأضف مستمعًا واحدًا إلى عنصر `sliderm`. ما يكتبه المستخدمون في حقل نموذج داخل نسخة لا يُرسل، لذا استخدم `loop: false` و`preview: false` للشرائح التي تحتوي على حقول نماذج.

## الترقية من 1.x

يكفي في معظم المشاريع استبدال الملفات. وهذا ما تغيّر:

- السحب إلى اليسار ينتقل إلى الشريحة التالية، والسحب إلى اليمين ينتقل إلى السابقة. وكان الأمر معكوسًا من قبل.
- أصبحت الأسهم ونقاط ترقيم الصفحات عناصر `<button>` بدلًا من `<div>`. لم تتغير أسماء الفئات، لكن راجع ملفات CSS لديك إذا كانت تعتمد على أسماء الوسوم. واستخدم ملف `sliderm.css` من الإصدار نفسه.
- أصبح اسم الدالة `destory()` الآن `destroy()`، وأصبح اسم الحدث `destory` الآن `destroy`. ما زالت الأسماء القديمة تعمل، لكنها مهملة (deprecated).
- لكل عارض شرائح خياراته وإضافاته الخاصة. مررها إلى كل عارض شرائح يحتاج إليها.
- لم تعد نقاط التوقف الافتراضية تزيد عدد `columns`. فمثلًا، كان `columns: 2` يتحول إلى 3 أعمدة على شاشة عرضها 900 بكسل.
- يُطلق الحدث `slide.end` عندما يتوقف عارض الشرائح، لا عندما يبدأ بالتحرك.
- تُرجع الدالة `getPosition()` الصفحة الجديدة فورًا عندما يبدأ التكرار من جديد، ولذلك لا يخرج الرقم أبدًا عن النطاق.
- تتجاهل الدالة `slideTo()` الصفحة غير الموجودة.
- لا يتحرك عارض الشرائح إذا كان عدد شرائحه أقل من `columns`، أو إذا كانت فيه مجموعة واحدة فقط.
- لا تحمل نسخ الشرائح السمتين `id` و`name`.
- يُضبط الموضع كنسبة مئوية في النمط `transform` بدلًا من البكسل.
- لم يعد المحتوى العريض يمدد الشريحة. راجع [الأنماط](#الأنماط).
- إذا كانت إضافة ما تستبدل الوحدة المدمجة `transform`، فإنها تتلقى طولًا بصيغة CSS مثل `'calc(-100% + 80px)'` بدلًا من رقم. وما زال الاستدعاء `sliderm.go('transform', -100)` يعني البكسل.
- إذا كانت إضافة ما تستبدل الوحدة المدمجة `slide`، فقد يكون الوسيط الثالث `'stop'` أو `'layout'`، ومعناه الانتقال إلى الموضع دون انتقال متحرك. لم تعد الوحدة المكتوبة للإصدار 1.x تعرف أماكن الشرائح: فمع `preview` توجد نسخة إضافية في كل جانب، ولا توجد نسخ إذا كان عدد الشرائح أقل من `columns`. دع `sliderm.getPage()` تحسب الموضع: `sliderm.go('transform', page.axis(page.cell(position)))`.
- تُستدعى الوحدات المسؤولة عن ترتيب الشرائح، مثل `clone`، مرة أخرى عندما يتغير عدد الأعمدة. وقبل ذلك تُزال العناصر التي تحمل اسم الفئة `sliderm__slide--clone` أو `sliderm__slide--empty`.
- كُتبت Sliderm بلغة TypeScript، وتتضمن الحزمة الأنواع. أصبحت الملفات في `src` الآن ملفات `.ts`، لذا استورد `sliderm` بدلًا من `sliderm/src/...`.
- بُني الملف `sliderm.js` للمتصفحات التي تدعم وحدات ES. ولا يُدعم Internet Explorer.

## حول المشروع

يطوّر [Terry Lin](https://terryl.in) مكتبة Sliderm، وهي متاحة بموجب **رخصة MIT**.

تتناول مدونة المؤلف [أبحاث الذكاء الاصطناعي والتصميم ثلاثي الأبعاد](https://terryl.in/ar/blog): تجارب عملية لأدوات الذكاء الاصطناعي، والتطوير المعتمد على الذكاء الاصطناعي، وأعمال ثلاثية الأبعاد باستخدام Blender وThree.js.

موقع PCDIY هو أيضًا من تطوير المؤلف. تساعدك [أدوات الصور أونلاين](https://pcdiy.com) فيه على تجهيز صور شرائحك: ضغط الصور وتغيير حجمها، وتحويل HEIC إلى JPG، وإزالة الخلفية. تُعالَج الملفات على جهازك، دون رفعها ودون تسجيل.
