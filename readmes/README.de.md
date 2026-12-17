# ![Sliderm – JavaScript-Bibliothek für Slider und Karussells](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | Deutsch | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm ist eine JavaScript-Bibliothek für Slider und Karussells. `sliderm.js` ist etwa 25 KB groß (8 KB mit gzip): schlank und trotzdem reich an Funktionen.

- Keine Abhängigkeiten.
- Geprüfte Codequalität mit Tests, die 100 % der Zeilen, Anweisungen und Funktionen abdecken.
- Flexibel und mit eigenen Erweiterungen leicht ausbaubar.

## Demo

Probieren Sie die Effekte und alle Optionen im [Playground](https://terrylinooo.github.io/sliderm.js/) aus, der den Code für Sie schreibt. Eine weitere Demo finden Sie auf [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Funktionen

![Slider-Demo](https://i.imgur.com/TZdRQVb.gifg)

- Für Mobilgeräte ausgelegt:
    - Mehrere Breakpoints.
    - Wischen per Touch.
    - Vorschau auf den Rand des vorherigen und des nächsten Slides.
- Automatische Wiedergabe.
- Endlosschleife.
- Mit Tastatur und Screenreader bedienbar.
- Slides gruppenweise oder einzeln weiterschieben.
- und mehr ... Einzelheiten finden Sie unter [Optionen](#optionen).

## Erste Schritte

Installieren

```
npm install sliderm
```

Importieren

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Wenn Ihr Projekt Sass kompiliert, können Sie statt der CSS-Datei `sliderm/src/assets/scss/index.scss` importieren.

Oder binden Sie die Dateien aus dem Verzeichnis `dist` in Ihr HTML-Dokument ein. `Sliderm` steht dann als globale Variable zur Verfügung.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Beispiele

Diese HTML-Struktur ist erforderlich.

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

## Optionen

| Option | Standardwert | Beschreibung |
|---|---|---|
| `arrow` | `true` | Zeigt die Pfeilschaltflächen an. |
| `pagination` | `true` | Zeigt die Punkte der Seitennavigation an. |
| `spinner` | `true` | Zeigt einen Ladeindikator an, während der Slider initialisiert wird. |
| `grouping` | `false` | Wie weit geschoben wird: `false` schiebt jeweils um ein Element weiter, `true` um die ganze Zeile. Bei drei Spalten wird aus 1 2 3 entweder 2 3 4 oder 4 5 6. |
| `loop` | `true` | Beginnt nach dem letzten Element wieder von vorn. |
| `preview` | `false` | Zeigt die Ränder des vorherigen und des nächsten Elements. |
| `breakpoint` | `true` | Verringert die Anzahl der Spalten auf schmalen Bildschirmen. |
| `touch` | `true` | Ermöglicht das Wischen auf Touch-Geräten. |
| `autoplay` | `false` | Schiebt die Slides automatisch weiter. |
| `columns` | `4` | Die Anzahl der sichtbaren Elemente. |
| `duration` | `1000` | Die Dauer des Übergangs in Millisekunden. |
| `spacing` | `10` | Der Abstand zwischen den Elementen in Pixeln. |
| `align` | `'center'` | Die vertikale Ausrichtung der Elemente: `'top'`, `'center'` oder `'bottom'`. |
| `effect` | `'slide'` | Wie die Slides gewechselt werden. `'slide'` verschiebt sie, die übrigen Werte finden Sie unter [Effekte](#effekte). |
| `lightbox` | `false` | Zeigt die Fotos in voller Größe, siehe [Lightbox](#lightbox). |
| `extensions` | `[]` | Ihre eigenen Module und Komponenten. Jede Erweiterung ist eine benannte Funktion. |

Statt eines CSS-Selektors können Sie auch ein DOM-Element übergeben: `new Sliderm(element, options)`.

Die Details einer Funktion legen Sie mit einer gleichnamigen Option mit dem Präfix `_` fest. Felder, die Sie weglassen, behalten ihre Standardwerte.

| Option | Standardwert |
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

- `_arrow`: `size` liegt zwischen 13 und 28, `shape` ist `'circle'`, `'square'` oder `'none'`, und `bold` ist 1, 2 oder 3.
- `_pagination`: die Rahmenfarben der Punkte und des Punkts der aktuellen Seite. Jede CSS-Farbe ist möglich.
- `_breakpoint`: Die Schlüssel sind die Spaltenanzahlen, die Werte sind die Bildschirmbreiten in Pixeln, unterhalb derer sie gelten. Breakpoints verringern die Anzahl in `columns` nur. Wenn Sie das Feld `columns` setzen, ersetzt es alle Standard-Breakpoints.
- `_touch`: `threshold` ist die Mindeststrecke einer Wischgeste in Pixeln, `duration` ihre Höchstdauer in Millisekunden. Eine kürzere Bewegung gilt als Tippen und öffnet daher einen Link. Browser werten 10 bis 15 Pixel selbst noch als Tippen, deshalb lassen sich Links bei einem deutlich niedrigeren Schwellenwert schwerer antippen.
- `_labels`: die Texte für Screenreader. Übersetzen Sie sie, wenn Ihre Website nicht auf Englisch ist.

## Effekte

Wechseln Sie die Slides mit einem von 118 Effekten, statt sie zu verschieben, was die Voreinstellung ist (`effect: 'slide'`). Die Effekte liegen in einer eigenen Datei, sodass niemand sonst sie laden muss.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Gruppe | Effekte |
|---|---|
| 3D-Objekte | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Bewegungen | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Teilstücke | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Formen | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Shader-Effekte (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D-Fotos (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Die Effekte mit WebGL benötigen in jedem Slide ein Bild. Die übrigen funktionieren mit beliebigen Inhalten.
- Die Effekte funktionieren nicht zusammen mit `preview`. Die Slides werden dann wie gewohnt verschoben.
- Die Tiefeneffekte machen aus einem Foto eine 3D-Szene, die der Maus oder der Bewegung eines Smartphones folgt. Geben Sie beim Bild eine Tiefenkarte an, Weiß ist nah und Schwarz ist fern: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhones geben die Bewegung nicht ohne Erlaubnis preis, deshalb bewegt sich das Foto dort von selbst. Bei mehreren Spalten haben die Fotos nur während des Wechsels Tiefe.
- Bilder von einer anderen Website benötigen das Attribut `crossorigin` und die Erlaubnis dieser Website. Wenn ein Effekt nicht verwendet werden kann, wird er durch `fade` ersetzt.
- Wer reduzierte Bewegung bevorzugt, sieht keine Effekte.

### Mehrere Spalten

Jeder Slide wechselt für sich, einer nach dem anderen. Mit `grouping: true` werden alle durch neue ersetzt.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Feld | Standardwert | Beschreibung |
|---|---|---|
| `target` | `'slide'` | `'slide'` wechselt jeden Slide für sich, `'row'` wechselt die ganze Zeile wie ein einziges Bild. |
| `stagger` | `0.4` | Wie viel später der letzte Slide gegenüber dem ersten beginnt, als Anteil von `duration`: `0` (alle gleichzeitig) bis `0.9`. |

## Lightbox

Zeigen Sie die Fotos in voller Größe. Die Lightbox ist eine Erweiterung mit eigenem Skript und eigener CSS-Datei.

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

| Feld | Standardwert | Beschreibung |
|---|---|---|
| `trigger` | `'image'` | Was die Lightbox öffnet: `'image'` ist ein Klick auf eine beliebige Stelle des Fotos, `'button'` ist eine Schaltfläche in seiner rechten unteren Ecke. |
| `caption` | `true` | Zeigt den Text von `data-caption` oder des `<figcaption>` im Slide an. |

- Verwendet wird das erste Bild jedes Slides. Eine größere Datei geben Sie mit `<img src="small.jpg" data-full="large.jpg">` an, oder Sie verlinken das Bild damit.
- Wenn die Fotos Links zu anderen Seiten sind, verwenden Sie `trigger: 'button'`. Mit `'image'` öffnet ein Klick die Lightbox statt des Links.
- Sie lässt sich mit den Pfeiltasten, der Escape-Taste und Wischgesten bedienen. Nach dem Schließen zeigt der Slider dasselbe Foto.
- Sie löst die Events `lightbox.open` und `lightbox.close` aus. Die Schaltflächen übersetzen Sie mit `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Methoden

| Methode | Beschreibung |
|---|---|
| `slideTo(page)` | Wechselt zu einer Seite, gezählt ab 1. `'>'` ist die nächste und `'<'` die vorherige. Eine Seite, die es nicht gibt, wird ignoriert. |
| `getPosition()` | Gibt die Nummer der aktuellen Seite zurück. |
| `on(event, handler)` | Fügt einen Event-Listener hinzu. |
| `off(event, handler)` | Entfernt einen Event-Listener oder alle, wenn Sie den Handler weglassen. |
| `getOption(name)` | Gibt eine Option zurück, zum Beispiel `'columns'` oder `'arrow.size'`. `columns` ist die Anzahl, die zum aktuellen Bildschirm passt. |
| `updateOption(name, value)` | Ändert eine Option. Die Slides werden neu angeordnet, wenn die Option ihr Layout betrifft: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` und `align`. |
| `destroy()` | Entfernt alles, was Sliderm hinzugefügt hat, und stellt das ursprüngliche HTML wieder her. Danach bewirken die Methoden nichts mehr. |

Nach einer Größenänderung zeigt der Slider weiterhin den Slide an, der zuvor der erste war, solange der Slider nicht vom Benutzer bewegt wird.

## Styles

Alle Slides sind gleich breit, und die Breite hängt nur von `columns` ab. Sliderm setzt `flex`, `min-width`, `max-width`, `box-sizing`, das horizontale `margin` und das `padding` der Slides. Gestalten Sie deshalb stattdessen die Elemente darin, und verwenden Sie für den Abstand dazwischen die Option `spacing`. Inhalte, die breiter als ein Slide sind, dehnen ihn nicht: Bilder, Videos und iframes werden verkleinert, lange Wörter werden umbrochen, und alles andere, etwa eine breite Tabelle, setzen Sie in ein Element mit `overflow-x: auto`. Wer ein solches Element per Touch bewegt, scrollt seinen Inhalt und nicht den Slider.

## Events

| Event | Beschreibung |
|---|---|
| `slide.start` | Der Slider beginnt, sich zu bewegen. |
| `slide.end` | Der Slider ist zum Stillstand gekommen. Das Event wird nur einmal ausgelöst, wenn eine Bewegung durch die nächste unterbrochen wird. |
| `breakpoint.changed` | Die Anzahl der Spalten hat sich geändert. |
| `destroy` | Der Slider wird gleich zerstört. |

## Barrierefreiheit

- Die Pfeile und die Seitennavigation sind Schaltflächen mit Namen, und die aktuelle Seite ist mit `aria-current` gekennzeichnet.
- Nur die Slides im sichtbaren Bereich sind in der Tab-Reihenfolge und für Screenreader zugänglich. Die Kopien, die die Lücken einer Schleife füllen, sind es nicht.
- Der Slider erhält seinen Namen aus `_labels.carousel`. Setzen Sie ein `aria-label` auf Ihr `sliderm`-Element, um ihm einen besseren Namen zu geben.
- Bei bevorzugter reduzierter Bewegung wechseln die Slides ohne Übergang und nicht von selbst. Die automatische Wiedergabe wartet außerdem, solange etwas in einem Slide den Fokus hat.
- Wenn etwas in einem verborgenen Slide den Fokus erhält oder das Ziel eines Links wie `#photo-5` ist, bewegt sich der Slider dorthin. Verwenden Sie in Ihrem eigenen Code `slideTo()` statt `scrollIntoView()`.
- Wenn der Slide mit dem Fokus aus dem sichtbaren Bereich geschoben wird, erhält der Slide-Container den Fokus, damit es mit der nächsten Tab-Taste in den sichtbaren Slides weitergeht.

Die Kopien werden mit `cloneNode()` erstellt, das keine Event-Listener kopiert. Wenn Ihre Slides welche benötigen, fügen Sie dem `sliderm`-Element einen einzigen Listener hinzu. Eingaben in ein Formularfeld einer Kopie werden nicht abgeschickt. Verwenden Sie deshalb `loop: false` und `preview: false` für Slides mit Formularfeldern.

## Umstieg von 1.x

Bei den meisten Projekten genügt es, die Dateien zu ersetzen. Folgendes hat sich geändert:

- Wischen nach links führt zum nächsten Slide, Wischen nach rechts zum vorherigen. Bisher war es umgekehrt.
- Die Pfeile und die Punkte der Seitennavigation sind jetzt `<button>`-Elemente statt `<div>`. Ihre Klassennamen sind gleich geblieben, prüfen Sie aber Ihr CSS, falls es sich auf die Tag-Namen stützt. Verwenden Sie die `sliderm.css` derselben Version.
- `destory()` heißt jetzt `destroy()`, und das Event `destory` heißt `destroy`. Die alten Namen funktionieren noch, sind aber veraltet.
- Jeder Slider hat seine eigenen Optionen und Erweiterungen. Übergeben Sie sie jedem Slider, der sie benötigt.
- Die Standard-Breakpoints erhöhen die Anzahl in `columns` nicht mehr. Aus `columns: 2` wurden zum Beispiel auf einem 900 Pixel breiten Bildschirm 3 Spalten.
- `slide.end` wird ausgelöst, wenn der Slider zum Stillstand gekommen ist, und nicht, wenn er startet.
- `getPosition()` gibt die neue Seite sofort zurück, während eine Schleife von vorn beginnt. Die Nummer liegt also nie außerhalb des gültigen Bereichs.
- `slideTo()` ignoriert eine Seite, die es nicht gibt.
- Ein Slider mit weniger Slides als `columns` oder mit nur einer Gruppe bewegt sich nicht.
- Die Kopien der Slides haben keine Attribute `id` und `name`.
- Die Position wird im Style `transform` als Prozentwert statt in Pixeln gesetzt.
- Breite Inhalte dehnen einen Slide nicht mehr. Siehe [Styles](#styles).
- Wenn eine Erweiterung das eingebaute Modul `transform` ersetzt, erhält sie statt einer Zahl eine CSS-Länge wie `'calc(-100% + 80px)'`. `sliderm.go('transform', -100)` bedeutet weiterhin Pixel.
- Wenn eine Erweiterung das eingebaute Modul `slide` ersetzt, kann ihr drittes Argument `'stop'` oder `'layout'` sein: ohne Übergang dorthin wechseln. Ein für 1.x geschriebenes Modul weiß nicht mehr, wo sich die Slides befinden: Mit `preview` gibt es auf jeder Seite eine Kopie mehr, und bei weniger Slides als `columns` gibt es keine Kopien. Überlassen Sie die Berechnung `sliderm.getPage()`: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Die Module für die Anordnung der Slides, etwa `clone`, werden erneut aufgerufen, wenn sich die Anzahl der Spalten ändert. Elemente mit dem Klassennamen `sliderm__slide--clone` oder `sliderm__slide--empty` werden vorher entfernt.
- Sliderm ist in TypeScript geschrieben, und das Paket enthält die Typen. Die Dateien in `src` sind jetzt `.ts`-Dateien, importieren Sie also `sliderm` statt `sliderm/src/...`.
- `sliderm.js` ist für Browser gebaut, die ES-Module unterstützen. Internet Explorer wird nicht unterstützt.

## Über das Projekt

Sliderm wird von [Terry Lin](https://terryl.in) entwickelt und steht unter der **MIT-Lizenz**.

Im Blog von Terry Lin geht es um [3D- und KI-Forschung](https://terryl.in/de/blog): Praxistests von KI-Tools, KI-gestützte Entwicklung und 3D-Arbeiten mit Blender und Three.js.

Auch PCDIY stammt von Terry Lin. Die [Tools zur Online-Bildbearbeitung](https://pcdiy.com) helfen Ihnen, die Bilder für Ihre Slides vorzubereiten: Bilder komprimieren und ihre Größe ändern, HEIC in JPG umwandeln und Hintergründe entfernen. Die Dateien werden auf Ihrem eigenen Gerät verarbeitet, ohne Upload und ohne Registrierung.
