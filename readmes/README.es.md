# ![Sliderm - Biblioteca JavaScript de sliders y carruseles](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Español | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm es una biblioteca JavaScript para crear sliders y carruseles. `sliderm.js` pesa unos 25 KB (8 KB con gzip): es ligera, pero muy completa.

- Sin dependencias.
- Supera los controles de calidad del código, con pruebas que cubren el 100% de las líneas, sentencias y funciones.
- Flexible y fácil de ampliar con sus propias extensiones.

## Demo

Pruebe los efectos y todas las opciones en el [playground](https://terrylinooo.github.io/sliderm.js/), que escribe el código por usted. También hay una demo en [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Características

![Demo del slider](https://i.imgur.com/TZdRQVb.gifg)

- Diseñado para dispositivos móviles:
    - Varios breakpoints.
    - Deslizamiento táctil.
    - Vista previa del borde de los elementos anterior y siguiente.
- Reproducción automática.
- Bucle infinito.
- Se puede usar con el teclado y con un lector de pantalla.
- Desplazamiento por grupos o de un solo elemento.
- Y mucho más: consulte las [opciones](#opciones) para ver los detalles.

## Primeros pasos

Instalación

```
npm install sliderm
```

Importación

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Si su proyecto compila Sass, puede importar `sliderm/src/assets/scss/index.scss` en lugar del archivo CSS.

También puede incluir los archivos del directorio `dist` en su documento HTML. En ese caso, `Sliderm` está disponible como variable global.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Ejemplos

Esta estructura HTML es obligatoria.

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

## Opciones

| Opción | Valor predeterminado | Descripción |
|---|---|---|
| `arrow` | `true` | Muestra los botones de flecha. |
| `pagination` | `true` | Muestra los puntos de paginación. |
| `spinner` | `true` | Muestra un indicador de carga mientras se inicializa el slider. |
| `grouping` | `false` | Cuánto se desplaza: `false` es un elemento cada vez y `true` es la fila completa. Con tres columnas, 1 2 3 pasa a ser 2 3 4 o 4 5 6. |
| `loop` | `true` | Vuelve a empezar después del último elemento. |
| `preview` | `false` | Muestra los bordes de los elementos anterior y siguiente. |
| `breakpoint` | `true` | Reduce el número de columnas en pantallas estrechas. |
| `touch` | `true` | Permite deslizar con el dedo en dispositivos táctiles. |
| `autoplay` | `false` | Se desplaza automáticamente. |
| `columns` | `4` | El número de elementos visibles. |
| `duration` | `1000` | La duración de la transición, en milisegundos. |
| `spacing` | `10` | El espacio entre los elementos, en píxeles. |
| `align` | `'center'` | La alineación vertical de los elementos: `'top'`, `'center'` o `'bottom'`. |
| `effect` | `'slide'` | Cómo se cambian las diapositivas. `'slide'` las desplaza; para los demás valores, consulte [Efectos](#efectos). |
| `lightbox` | `false` | Muestra las fotos a tamaño completo; consulte [Lightbox](#lightbox). |
| `extensions` | `[]` | Sus propios módulos y componentes. Cada uno es una función con nombre. |

En lugar de un selector CSS, también puede pasar un elemento del DOM: `new Sliderm(element, options)`.

Los detalles de una función se configuran con una opción del mismo nombre y el prefijo `_`. Los campos que omita conservan sus valores predeterminados.

| Opción | Valor predeterminado |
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

- `_arrow`: `size` está entre 13 y 28, `shape` es `'circle'`, `'square'` o `'none'`, y `bold` es 1, 2 o 3.
- `_pagination`: los colores del borde de los puntos y del punto de la página actual. Se admite cualquier color CSS.
- `_breakpoint`: las claves son los números de columnas, y los valores son los anchos de pantalla en píxeles por debajo de los cuales se aplican. Solo reducen el número de `columns`. Si define el campo `columns`, este reemplaza todos los breakpoints predeterminados.
- `_touch`: `threshold` es la distancia mínima de un deslizamiento en píxeles y `duration` es su duración máxima en milisegundos. Un movimiento más corto es un toque, por lo que abre un enlace. Los propios navegadores consideran un toque los movimientos de 10 a 15 píxeles, así que con un umbral mucho más bajo resulta más difícil tocar los enlaces.
- `_labels`: los textos para lectores de pantalla. Tradúzcalos si su sitio no está en inglés.

## Efectos

Cambie las diapositivas con uno de los 118 efectos en lugar de desplazarlas, que es el comportamiento predeterminado (`effect: 'slide'`). Los efectos están en un archivo aparte, de modo que quien no los use no tiene que cargarlos.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Grupo | Efectos |
|---|---|
| Objetos 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Movimientos | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Fragmentos | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Formas | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Efectos con shaders (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Fotos 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Los efectos con WebGL necesitan una imagen en cada diapositiva. Los demás funcionan con cualquier contenido.
- Los efectos no funcionan junto con `preview`. En ese caso, las diapositivas se desplazan como de costumbre.
- Los efectos de profundidad convierten una foto en una escena 3D que sigue el ratón o el movimiento del teléfono. Añada a la imagen un mapa de profundidad, en el que el blanco es cerca y el negro es lejos: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. Los iPhone no comunican el movimiento sin un permiso, así que en ellos la foto se mueve sola. Con varias columnas, las fotos solo tienen profundidad mientras cambian.
- Las imágenes de otro sitio necesitan el atributo `crossorigin` y el permiso de ese sitio. Si un efecto no se puede usar, se reemplaza por `fade`.
- Los usuarios que prefieren el movimiento reducido no ven ningún efecto.

### Varias columnas

Cada diapositiva cambia por separado, una tras otra. Con `grouping: true`, todas se reemplazan por otras nuevas.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Campo | Valor predeterminado | Descripción |
|---|---|---|
| `target` | `'slide'` | `'slide'` cambia cada diapositiva por separado; `'row'` cambia la fila completa como una sola imagen. |
| `stagger` | `0.4` | Cuánto más tarde empieza la última diapositiva respecto a la primera, como fracción de `duration`: de `0` (todas a la vez) a `0.9`. |

## Lightbox

Muestre las fotos a tamaño completo. Es una extensión con su propio script y su propio archivo CSS.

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

| Campo | Valor predeterminado | Descripción |
|---|---|---|
| `trigger` | `'image'` | Qué abre el lightbox: `'image'` es un clic en cualquier parte de la foto; `'button'` es un botón en su esquina inferior derecha. |
| `caption` | `true` | Muestra el texto de `data-caption` o del `<figcaption>` de la diapositiva. |

- Usa la primera imagen de cada diapositiva. Indique un archivo más grande con `<img src="small.jpg" data-full="large.jpg">`, o enlace la imagen a él.
- Si las fotos son enlaces a otras páginas, use `trigger: 'button'`. Con `'image'`, un clic abre el lightbox en lugar del enlace.
- Se puede usar con las teclas de flecha, la tecla Escape y deslizamientos. Al cerrarlo, el slider muestra la misma foto.
- Emite los eventos `lightbox.open` y `lightbox.close`. Traduzca sus botones con `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Métodos

| Método | Descripción |
|---|---|
| `slideTo(page)` | Se desplaza a una página, empezando por la 1. `'>'` es la siguiente y `'<'` es la anterior. Si la página no existe, se ignora. |
| `getPosition()` | Devuelve el número de la página actual. |
| `on(event, handler)` | Añade un listener de eventos. |
| `off(event, handler)` | Elimina un listener de eventos, o todos si omite el handler. |
| `getOption(name)` | Devuelve una opción, por ejemplo `'columns'` o `'arrow.size'`. `columns` es el número que corresponde a la pantalla actual. |
| `updateOption(name, value)` | Cambia una opción. Las diapositivas se reorganizan si la opción afecta a su disposición: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` y `align`. |
| `destroy()` | Elimina todo lo que Sliderm ha añadido y restaura el HTML original. Después, los métodos no hacen nada. |

Tras un cambio de tamaño, el slider sigue mostrando la diapositiva que antes era la primera, siempre que el usuario no lo mueva.

## Estilos

Todas las diapositivas tienen el mismo ancho, que depende solo de `columns`. Sliderm define `flex`, `min-width`, `max-width`, `box-sizing`, el `margin` horizontal y el `padding` de las diapositivas, así que aplique los estilos a los elementos que contienen y use la opción `spacing` para el espacio entre ellas. El contenido más ancho que una diapositiva no la ensancha: las imágenes, los vídeos y los iframes se reducen, y las palabras largas se dividen; cualquier otro contenido, como una tabla ancha, colóquelo en un elemento con `overflow-x: auto`. Al deslizar el dedo sobre un elemento así, se desplaza su contenido y no se mueve el slider.

## Eventos

| Evento | Descripción |
|---|---|
| `slide.start` | El slider empieza a desplazarse. |
| `slide.end` | El slider se ha detenido. Se emite una sola vez si el siguiente movimiento interrumpe al anterior. |
| `breakpoint.changed` | El número de columnas ha cambiado. |
| `destroy` | El slider está a punto de destruirse. |

## Accesibilidad

- Las flechas y la paginación son botones con nombre, y la página actual está marcada con `aria-current`.
- Solo las diapositivas del área visible están en el orden de tabulación y disponibles para los lectores de pantalla. Las copias que rellenan los huecos de un bucle no lo están.
- El nombre del slider procede de `_labels.carousel`. Defina un `aria-label` en su elemento `sliderm` para darle un nombre mejor.
- Si el usuario prefiere el movimiento reducido, las diapositivas se mueven sin transición y nunca por sí solas. La reproducción automática también espera mientras algo dentro de una diapositiva tiene el foco.
- Si algo dentro de una diapositiva oculta recibe el foco, o si es el destino de un enlace como `#photo-5`, el slider se desplaza hasta allí. Desde su propio código, use `slideTo()` en lugar de `scrollIntoView()`.
- Si la diapositiva que tiene el foco sale de la vista, el foco pasa al contenedor de diapositivas, para que la siguiente pulsación de la tecla Tab continúe en las diapositivas visibles.

Las copias se crean con `cloneNode()`, que no copia los listeners de eventos. Si sus diapositivas los necesitan, añada un solo listener al elemento `sliderm`. Lo que los usuarios escriben en un campo de formulario de una copia no se envía, así que use `loop: false` y `preview: false` para las diapositivas con campos de formulario.

## Actualizar desde 1.x

En la mayoría de los proyectos basta con reemplazar los archivos. Esto es lo que ha cambiado:

- Deslizar hacia la izquierda lleva a la diapositiva siguiente, y hacia la derecha, a la anterior. Antes era al revés.
- Las flechas y los puntos de paginación son elementos `<button>` en lugar de `<div>`. Los nombres de clase son los mismos, pero revise su CSS si depende de los nombres de las etiquetas. Use el `sliderm.css` de la misma versión.
- `destory()` ahora se llama `destroy()`, y el evento `destory` se llama `destroy`. Los nombres antiguos siguen funcionando, pero están obsoletos.
- Cada slider tiene sus propias opciones y extensiones. Páselas a todos los sliders que las necesiten.
- Los breakpoints predeterminados ya no aumentan el número de `columns`. Por ejemplo, `columns: 2` se convertía en 3 columnas en una pantalla de 900 píxeles.
- `slide.end` se emite cuando el slider se ha detenido, no cuando empieza a moverse.
- `getPosition()` devuelve la página nueva de inmediato cuando un bucle vuelve a empezar, por lo que el número nunca está fuera de rango.
- `slideTo()` ignora las páginas que no existen.
- Un slider con menos diapositivas que `columns`, o con un solo grupo, no se mueve.
- Las copias de las diapositivas no tienen los atributos `id` y `name`.
- La posición se define como porcentaje en el estilo `transform`, en lugar de en píxeles.
- El contenido ancho ya no ensancha las diapositivas. Consulte [Estilos](#estilos).
- Si una extensión reemplaza el módulo integrado `transform`, recibe una longitud CSS como `'calc(-100% + 80px)'` en lugar de un número. `sliderm.go('transform', -100)` sigue expresándose en píxeles.
- Si una extensión reemplaza el módulo integrado `slide`, su tercer argumento puede ser `'stop'` o `'layout'`: ir a la posición sin transición. Un módulo escrito para 1.x ya no sabe dónde están las diapositivas: con `preview` hay una copia más a cada lado, y no hay copias si hay menos diapositivas que `columns`. Deje que `sliderm.getPage()` lo calcule: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Los módulos que organizan las diapositivas, como `clone`, se vuelven a llamar cuando cambia el número de columnas. Antes de eso se eliminan los elementos con el nombre de clase `sliderm__slide--clone` o `sliderm__slide--empty`.
- Sliderm está escrito en TypeScript, y el paquete incluye los tipos. Los archivos de `src` ahora son `.ts`, así que importe `sliderm` en lugar de `sliderm/src/...`.
- `sliderm.js` está compilado para navegadores compatibles con módulos ES. Internet Explorer no es compatible.

## Acerca de

Sliderm está desarrollado por [Terry Lin](https://terryl.in). Se publica bajo la **licencia MIT**.

El blog de Terry Lin trata sobre [investigación en IA y 3D](https://terryl.in/es/blog): pruebas prácticas de herramientas de IA, desarrollo impulsado por IA y trabajos 3D con Blender y Three.js.

Terry Lin también desarrolla PCDIY. Sus [herramientas de imágenes online](https://pcdiy.com) le ayudan a preparar las imágenes de sus diapositivas: comprimir y redimensionar imágenes, convertir HEIC a JPG y quitar fondos. Los archivos se procesan en su propio dispositivo, sin subirlos y sin registrarse.
