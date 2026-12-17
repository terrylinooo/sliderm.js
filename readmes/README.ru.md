# ![Sliderm — JavaScript-библиотека для слайдеров и каруселей](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | Русский | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm — JavaScript-библиотека для создания слайдеров и каруселей. Файл `sliderm.js` занимает около 25 КБ (8 КБ в gzip): библиотека лёгкая, но богатая возможностями.

- Без зависимостей.
- Проверка качества кода пройдена, тесты покрывают 100% строк, инструкций и функций.
- Гибкость: возможности легко расширить, написав собственные расширения.

## Демо

Попробуйте эффекты и все параметры в [песочнице](https://terrylinooo.github.io/sliderm.js/): она сама напишет за вас код. Есть также демо на [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Возможности

![Демонстрация слайдера](https://i.imgur.com/TZdRQVb.gifg)

- Создан с учётом мобильных устройств:
    - Несколько контрольных точек.
    - Перелистывание свайпом.
    - Видны края предыдущего и следующего слайдов.
- Автопрокрутка.
- Бесконечный цикл.
- Управление с клавиатуры и поддержка скринридеров.
- Прокрутка целыми группами или по одному слайду.
- и многое другое… подробности смотрите в разделе [«Параметры»](#параметры).

## Начало работы

Установка

```
npm install sliderm
```

Импорт

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Если в вашем проекте компилируется Sass, вместо CSS-файла можно импортировать `sliderm/src/assets/scss/index.scss`.

Или подключите файлы из каталога `dist` в HTML-документе. Тогда `Sliderm` будет доступен как глобальная переменная.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Примеры

Такая структура HTML обязательна.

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

## Параметры

| Параметр | По умолчанию | Описание |
|---|---|---|
| `arrow` | `true` | Показывает кнопки со стрелками. |
| `pagination` | `true` | Показывает точки пагинации. |
| `spinner` | `true` | Показывает индикатор загрузки, пока слайдер инициализируется. |
| `grouping` | `false` | Шаг прокрутки: `false` — по одному слайду, `true` — сразу весь ряд. При трёх колонках после 1 2 3 будет 2 3 4 или 4 5 6. |
| `loop` | `true` | После последнего слайда начинает сначала. |
| `preview` | `false` | Показывает края предыдущего и следующего слайдов. |
| `breakpoint` | `true` | Уменьшает количество колонок на узких экранах. |
| `touch` | `true` | Включает свайпы на сенсорных устройствах. |
| `autoplay` | `false` | Прокручивает слайды автоматически. |
| `columns` | `4` | Количество видимых слайдов. |
| `duration` | `1000` | Длительность перехода в миллисекундах. |
| `spacing` | `10` | Расстояние между слайдами в пикселях. |
| `align` | `'center'` | Вертикальное выравнивание слайдов: `'top'`, `'center'` или `'bottom'`. |
| `effect` | `'slide'` | Способ смены слайдов. `'slide'` сдвигает их, об остальных вариантах читайте в разделе [«Эффекты»](#эффекты). |
| `lightbox` | `false` | Показывает фотографии в полном размере, см. [Lightbox](#lightbox). |
| `extensions` | `[]` | Ваши собственные модули и компоненты. Каждый из них — именованная функция. |

Вместо CSS-селектора можно передать DOM-элемент: `new Sliderm(element, options)`.

Тонкая настройка каждой функции задаётся одноимённым параметром с префиксом `_`. Пропущенные поля сохраняют значения по умолчанию.

| Параметр | По умолчанию |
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

- `_arrow`: `size` — от 13 до 28, `shape` — `'circle'`, `'square'` или `'none'`, а `bold` — 1, 2 или 3.
- `_pagination`: цвет рамки точек и отдельно — точки текущей страницы. Подойдёт любой цвет CSS.
- `_breakpoint`: ключи — количество колонок, значения — ширина экрана в пикселях, ниже которой оно применяется. Контрольные точки могут только уменьшить число `columns`. Если задать поле `columns`, оно заменит все контрольные точки по умолчанию.
- `_touch`: `threshold` — минимальная длина свайпа в пикселях, `duration` — его максимальная длительность в миллисекундах. Более короткое движение считается касанием и поэтому открывает ссылку. Сами браузеры считают касанием движение до 10–15 пикселей, поэтому при гораздо меньшем пороге попасть по ссылке будет труднее.
- `_labels`: тексты для скринридеров. Переведите их, если ваш сайт не на английском языке.

## Эффекты

Слайды можно не сдвигать, как это происходит по умолчанию (`effect: 'slide'`), а менять с помощью одного из 118 эффектов. Эффекты вынесены в отдельный файл, поэтому тем, кому они не нужны, загружать их не придётся.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Группа | Эффекты |
|---|---|
| 3D-объекты | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Движение | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Фрагменты | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Фигуры | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Шейдерные эффекты (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D-фотографии (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Для эффектов с WebGL в каждом слайде должно быть изображение. Остальные работают с любым содержимым.
- Эффекты несовместимы с `preview`: в этом случае слайды сдвигаются как обычно.
- Эффекты глубины превращают фотографию в 3D-сцену, которая следует за мышью или движением телефона. Добавьте к изображению карту глубины, где белое — близко, а чёрное — далеко: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. На iPhone данные о движении недоступны без разрешения, поэтому там фотография движется сама. Если колонок несколько, глубина у фотографий появляется только во время смены.
- Для изображений с другого сайта нужны атрибут `crossorigin` и разрешение этого сайта. Если эффект нельзя применить, вместо него используется `fade`.
- Пользователи, у которых включено уменьшение движения, эффектов не видят.

### Несколько колонок

Слайды меняются по отдельности, один за другим. С `grouping: true` все они заменяются новыми.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Поле | По умолчанию | Описание |
|---|---|---|
| `target` | `'slide'` | `'slide'` меняет каждый слайд по отдельности, `'row'` меняет весь ряд как единое изображение. |
| `stagger` | `0.4` | Насколько позже первого слайда начинает меняться последний, в долях от `duration`: от `0` (все сразу) до `0.9`. |

## Lightbox

Показывает фотографии в полном размере. Это расширение с отдельными скриптом и CSS-файлом.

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

| Поле | По умолчанию | Описание |
|---|---|---|
| `trigger` | `'image'` | Что открывает Lightbox: `'image'` — щелчок в любом месте фотографии, `'button'` — кнопка в её правом нижнем углу. |
| `caption` | `true` | Показывает текст из `data-caption` или из элемента `<figcaption>` в слайде. |

- Используется первое изображение каждого слайда. Укажите файл большего размера с помощью `<img src="small.jpg" data-full="large.jpg">` или сделайте изображение ссылкой на него.
- Если фотографии служат ссылками на другие страницы, используйте `trigger: 'button'`. При значении `'image'` щелчок откроет Lightbox, а не ссылку.
- Управлять можно клавишами со стрелками, клавишей Escape и свайпами. После закрытия слайдер показывает ту же фотографию.
- Расширение генерирует события `lightbox.open` и `lightbox.close`. Переведите подписи кнопок с помощью `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Методы

| Метод | Описание |
|---|---|
| `slideTo(page)` | Переходит к странице, нумерация начинается с 1. `'>'` — следующая, `'<'` — предыдущая. Несуществующая страница игнорируется. |
| `getPosition()` | Возвращает номер текущей страницы. |
| `on(event, handler)` | Добавляет обработчик события. |
| `off(event, handler)` | Удаляет обработчик события или все обработчики, если он не указан. |
| `getOption(name)` | Возвращает значение параметра, например `'columns'` или `'arrow.size'`. Для `columns` это количество, подходящее для текущего экрана. |
| `updateOption(name, value)` | Изменяет параметр. Слайды раскладываются заново, если параметр влияет на раскладку: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` и `align`. |
| `destroy()` | Удаляет всё, что добавил Sliderm, и восстанавливает исходный HTML. После этого методы ничего не делают. |

После изменения размера окна слайдер по-прежнему показывает тот слайд, который был первым до этого, пока пользователь не прокрутит слайдер.

## Стили

Все слайды одинаковой ширины, и она зависит только от `columns`. Sliderm сам задаёт для слайдов `flex`, `min-width`, `max-width`, `box-sizing`, горизонтальный `margin` и `padding`, поэтому стилизуйте элементы внутри слайдов, а для промежутков между ними используйте параметр `spacing`. Содержимое шире слайда его не растягивает: изображения, видео и элементы iframe уменьшаются, длинные слова переносятся, а всё остальное, например широкую таблицу, поместите в элемент с `overflow-x: auto`. Жест по такому элементу прокручивает его, а не слайдер.

## События

| Событие | Описание |
|---|---|
| `slide.start` | Слайдер начинает прокрутку. |
| `slide.end` | Слайдер остановился. Если движение прервано следующим, событие генерируется только один раз. |
| `breakpoint.changed` | Количество колонок изменилось. |
| `destroy` | Слайдер сейчас будет уничтожен. |

## Доступность

- Стрелки и точки пагинации — это кнопки с названиями, а текущая страница отмечена атрибутом `aria-current`.
- Только слайды в видимой области участвуют в обходе клавишей Tab и доступны скринридерам. Копии, которые заполняют пустоты при бесконечном цикле, — нет.
- Название слайдера берётся из `_labels.carousel`. Чтобы дать ему более подходящее, задайте `aria-label` для вашего элемента `sliderm`.
- Если пользователь включил уменьшение движения, слайды сменяются без перехода и не прокручиваются сами. Автопрокрутка также приостанавливается, пока фокус находится внутри слайда.
- Если фокус получает элемент в скрытом слайде или на такой элемент ведёт ссылка вида `#photo-5`, слайдер переходит к нему. В своём коде используйте `slideTo()` вместо `scrollIntoView()`.
- Если слайд с фокусом уходит из видимой области, фокус получает контейнер слайдов, чтобы следующее нажатие Tab продолжило обход с видимых слайдов.

Копии создаются методом `cloneNode()`, который не копирует обработчики событий. Если они нужны вашим слайдам, добавьте один обработчик на элемент `sliderm`. Данные, введённые в поле формы внутри копии, не отправляются, поэтому для слайдов с полями форм используйте `loop: false` и `preview: false`.

## Обновление с версии 1.x

В большинстве проектов достаточно заменить файлы. Вот что изменилось:

- Свайп влево переходит к следующему слайду, а свайп вправо — к предыдущему. Раньше было наоборот.
- Стрелки и точки пагинации теперь элементы `<button>`, а не `<div>`. Имена классов прежние, но проверьте свой CSS, если он опирается на имена тегов. Используйте `sliderm.css` той же версии.
- `destory()` теперь называется `destroy()`, а событие `destory` — `destroy`. Старые имена ещё работают, но считаются устаревшими.
- У каждого слайдера свои параметры и расширения. Передавайте их каждому слайдеру, которому они нужны.
- Контрольные точки по умолчанию больше не увеличивают число `columns`. Раньше, например, `columns: 2` на экране шириной 900 пикселей превращалось в 3 колонки.
- `slide.end` генерируется, когда слайдер остановился, а не когда он начинает движение.
- `getPosition()` сразу возвращает новую страницу, когда цикл начинается заново, поэтому номер никогда не выходит за пределы диапазона.
- `slideTo()` игнорирует несуществующую страницу.
- Слайдер, в котором слайдов меньше, чем `columns`, или всего одна группа, не прокручивается.
- У копий слайдов нет атрибутов `id` и `name`.
- Положение задаётся в стиле `transform` в процентах, а не в пикселях.
- Широкое содержимое больше не растягивает слайд. См. раздел [«Стили»](#стили).
- Если расширение заменяет встроенный модуль `transform`, он получает вместо числа значение длины CSS, например `'calc(-100% + 80px)'`. `sliderm.go('transform', -100)` по-прежнему означает пиксели.
- Если расширение заменяет встроенный модуль `slide`, третьим аргументом может быть `'stop'` или `'layout'`: это значит, что перейти нужно без анимации перехода. Модуль, написанный для 1.x, больше не знает, где находятся слайды: с `preview` с каждой стороны на одну копию больше, а если слайдов меньше, чем `columns`, копий нет вовсе. Поручите расчёт методу `sliderm.getPage()`: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Модули, отвечающие за расположение слайдов, например `clone`, вызываются снова при изменении количества колонок. Перед этим удаляются элементы с классом `sliderm__slide--clone` или `sliderm__slide--empty`.
- Sliderm написан на TypeScript, и типы входят в пакет. Файлы в `src` теперь имеют расширение `.ts`, поэтому импортируйте `sliderm`, а не `sliderm/src/...`.
- `sliderm.js` собран для браузеров с поддержкой ES-модулей. Internet Explorer не поддерживается.

## О проекте

Sliderm разрабатывает [Terry Lin](https://terryl.in). Библиотека распространяется по **лицензии MIT**.

Блог автора посвящён темам [3D и исследования ИИ](https://terryl.in/ru/blog): практические тесты ИИ-инструментов, разработка с помощью ИИ и работа с 3D в Blender и Three.js.

Ещё один проект автора — PCDIY. Его [онлайн-инструменты для изображений](https://pcdiy.com) помогут подготовить картинки для слайдов: сжать изображение, изменить его размер, конвертировать HEIC в JPG и удалить фон. Файлы обрабатываются на вашем устройстве, без загрузки на сервер и без регистрации.
