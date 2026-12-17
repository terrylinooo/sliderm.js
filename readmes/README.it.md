# ![Sliderm - Libreria JavaScript per slider e caroselli](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | Italiano | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm è una libreria JavaScript per slider e caroselli. `sliderm.js` pesa circa 25 KB (8 KB con gzip): è leggera ma ricca di funzionalità.

- Nessuna dipendenza.
- Controllo di qualità del codice superato, con test che coprono il 100% delle righe, delle istruzioni e delle funzioni.
- Flessibile e facile da estendere: puoi scrivere le tue estensioni.

## Demo

Prova gli effetti e tutte le opzioni nel [playground](https://terrylinooo.github.io/sliderm.js/), che scrive il codice per te. C'è anche una demo su [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Funzionalità

![Demo dello slider](https://i.imgur.com/TZdRQVb.gifg)

- Progettato per i dispositivi mobili:
    - Più breakpoint.
    - Swipe sui dispositivi touch.
    - Anteprima del bordo della slide precedente e di quella successiva.
- Riproduzione automatica.
- Loop infinito.
- Utilizzabile con la tastiera e con uno screen reader.
- Scorrimento di un intero gruppo o di un elemento alla volta.
- e altro ancora... consulta le [opzioni](#opzioni) per maggiori dettagli.

## Per iniziare

Installazione

```
npm install sliderm
```

Importazione

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Se il tuo progetto compila Sass, puoi importare `sliderm/src/assets/scss/index.scss` al posto del file CSS.

In alternativa, includi i file della directory `dist` nel tuo documento HTML. `Sliderm` sarà quindi disponibile come variabile globale.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Esempi

Questa struttura HTML è obbligatoria.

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

## Opzioni

| Opzione | Predefinito | Descrizione |
|---|---|---|
| `arrow` | `true` | Mostra i pulsanti freccia. |
| `pagination` | `true` | Mostra i punti della paginazione. |
| `spinner` | `true` | Mostra un indicatore di caricamento durante l'inizializzazione dello slider. |
| `grouping` | `false` | Di quanto scorrere: `false` è un elemento alla volta, `true` è l'intera riga. Con tre colonne, 1 2 3 diventa 2 3 4 oppure 4 5 6. |
| `loop` | `true` | Ricomincia dall'inizio dopo l'ultimo elemento. |
| `preview` | `false` | Mostra i bordi degli elementi precedente e successivo. |
| `breakpoint` | `true` | Riduce il numero di colonne sugli schermi stretti. |
| `touch` | `true` | Abilita lo swipe sui dispositivi touch. |
| `autoplay` | `false` | Fa scorrere le slide automaticamente. |
| `columns` | `4` | Il numero di elementi visibili. |
| `duration` | `1000` | La durata della transizione, in millisecondi. |
| `spacing` | `10` | Lo spazio tra gli elementi, in pixel. |
| `align` | `'center'` | L'allineamento verticale degli elementi: `'top'`, `'center'` o `'bottom'`. |
| `effect` | `'slide'` | Come cambiare le slide. `'slide'` le sposta; per gli altri valori, vedi [Effetti](#effetti). |
| `lightbox` | `false` | Mostra le foto a grandezza intera, vedi [Lightbox](#lightbox). |
| `extensions` | `[]` | I tuoi moduli e componenti. Ognuno è una funzione con nome. |

Al posto di un selettore CSS puoi passare anche un elemento DOM: `new Sliderm(element, options)`.

I dettagli di una funzionalità si impostano con un'opzione dallo stesso nome e con il prefisso `_`. I campi che ometti mantengono i valori predefiniti.

| Opzione | Predefinito |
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

- `_arrow`: `size` è compreso tra 13 e 28, `shape` è `'circle'`, `'square'` o `'none'`, e `bold` è 1, 2 o 3.
- `_pagination`: i colori del bordo dei punti e del punto della pagina corrente. Va bene qualsiasi colore CSS.
- `_breakpoint`: le chiavi sono i numeri di colonne e i valori sono le larghezze dello schermo in pixel al di sotto delle quali si applicano. I breakpoint possono solo ridurre il numero di `columns`. Se imposti il campo `columns`, sostituisce tutti i breakpoint predefiniti.
- `_touch`: `threshold` è la distanza minima di uno swipe in pixel e `duration` è la sua durata massima in millisecondi. Un movimento più corto è un tocco, quindi apre un link. I browser stessi considerano un tocco i movimenti da 10 a 15 pixel, quindi con una soglia molto più bassa diventa più difficile toccare i link.
- `_labels`: i testi per gli screen reader. Traducili se il tuo sito non è in inglese.

## Effetti

Cambia le slide con uno dei 118 effetti invece di spostarle, che è il comportamento predefinito (`effect: 'slide'`). Gli effetti si trovano in un file separato, così chi non li usa non deve caricarli.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Gruppo | Effetti |
|---|---|
| Oggetti 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Movimenti | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Frammenti | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Forme | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Effetti shader (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Foto 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Gli effetti WebGL richiedono un'immagine in ogni slide. Gli altri funzionano con qualsiasi contenuto.
- Gli effetti non funzionano insieme a `preview`. In quel caso le slide si spostano come al solito.
- Gli effetti di profondità trasformano una foto in una scena 3D che segue il mouse o il movimento di un telefono. Aggiungi all'immagine una mappa di profondità, in cui il bianco è vicino e il nero è lontano: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. Gli iPhone non comunicano il movimento senza un'autorizzazione, quindi lì la foto si muove da sola. Con più colonne, le foto hanno profondità solo durante il cambio.
- Le immagini di un altro sito richiedono l'attributo `crossorigin` e l'autorizzazione di quel sito. Se un effetto non può essere usato, viene sostituito da `fade`.
- Gli utenti che preferiscono il movimento ridotto non vedono alcun effetto.

### Più colonne

Ogni slide cambia per conto proprio, una dopo l'altra. Con `grouping: true` vengono tutte sostituite da slide nuove.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Campo | Predefinito | Descrizione |
|---|---|---|
| `target` | `'slide'` | `'slide'` cambia ogni slide singolarmente, `'row'` cambia l'intera riga come un'unica immagine. |
| `stagger` | `0.4` | Con quanto ritardo parte l'ultima slide rispetto alla prima, come frazione di `duration`: da `0` (tutte insieme) a `0.9`. |

## Lightbox

Mostra le foto a grandezza intera. È un'estensione con uno script e un file CSS propri.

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

| Campo | Predefinito | Descrizione |
|---|---|---|
| `trigger` | `'image'` | Che cosa apre la lightbox: `'image'` è un clic in qualsiasi punto della foto, `'button'` è un pulsante nell'angolo in basso a destra della foto. |
| `caption` | `true` | Mostra il testo di `data-caption` oppure quello dell'elemento `<figcaption>` nella slide. |

- Usa la prima immagine di ogni slide. Imposta un file più grande con `<img src="small.jpg" data-full="large.jpg">`, oppure inserisci l'immagine in un link a quel file.
- Se le foto sono link ad altre pagine, usa `trigger: 'button'`. Con `'image'`, un clic apre la lightbox invece del link.
- Si può usare con i tasti freccia, il tasto Esc e lo swipe. Dopo la chiusura, lo slider mostra la stessa foto.
- Emette gli eventi `lightbox.open` e `lightbox.close`. Traduci i suoi pulsanti con `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Metodi

| Metodo | Descrizione |
|---|---|
| `slideTo(page)` | Scorre fino a una pagina, a partire da 1. `'>'` è la successiva e `'<'` è la precedente. Una pagina che non esiste viene ignorata. |
| `getPosition()` | Restituisce il numero della pagina corrente. |
| `on(event, handler)` | Aggiunge un listener di eventi. |
| `off(event, handler)` | Rimuove un listener di eventi, oppure tutti se ometti l'handler. |
| `getOption(name)` | Restituisce un'opzione, per esempio `'columns'` o `'arrow.size'`. `columns` è il numero adatto allo schermo corrente. |
| `updateOption(name, value)` | Modifica un'opzione. Le slide vengono ridisposte se l'opzione riguarda il loro layout: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` e `align`. |
| `destroy()` | Rimuove tutto ciò che Sliderm ha aggiunto e ripristina l'HTML originale. Dopo, i metodi non hanno più alcun effetto. |

Dopo un ridimensionamento, lo slider mostra ancora la slide che prima era la prima, finché l'utente non lo sposta.

## Stili

Tutte le slide hanno la stessa larghezza, che dipende solo da `columns`. Sliderm imposta `flex`, `min-width`, `max-width`, `box-sizing`, il `margin` orizzontale e il `padding` delle slide, quindi applica gli stili agli elementi al loro interno e usa l'opzione `spacing` per lo spazio tra una slide e l'altra. Un contenuto più largo di una slide non la allarga: immagini, video e iframe vengono rimpiccioliti, le parole lunghe vanno a capo e qualsiasi altro contenuto, come una tabella larga, va inserito in un elemento con `overflow-x: auto`. Toccando un elemento di questo tipo lo si fa scorrere, senza spostare lo slider.

## Eventi

| Evento | Descrizione |
|---|---|
| `slide.start` | Lo slider inizia a scorrere. |
| `slide.end` | Lo slider si è fermato. L'evento viene emesso una sola volta se un movimento è interrotto da quello successivo. |
| `breakpoint.changed` | Il numero di colonne è cambiato. |
| `destroy` | Lo slider sta per essere distrutto. |

## Accessibilità

- Le frecce e la paginazione sono pulsanti con un nome, e la pagina corrente è contrassegnata con `aria-current`.
- Solo le slide nell'area visibile fanno parte dell'ordine di tabulazione e sono disponibili per gli screen reader. Le copie che riempiono gli spazi vuoti di un loop non lo sono.
- Il nome dello slider è dato da `_labels.carousel`. Imposta un `aria-label` sul tuo elemento `sliderm` per dargli un nome migliore.
- Se l'utente preferisce il movimento ridotto, le slide cambiano senza transizione e non scorrono da sole. La riproduzione automatica attende anche finché un elemento di una slide ha il focus.
- Se un elemento in una slide nascosta riceve il focus, o se è la destinazione di un link come `#photo-5`, lo slider si sposta lì. Dal tuo codice, usa `slideTo()` invece di `scrollIntoView()`.
- Se la slide con il focus viene spostata fuori dall'area visibile, il focus passa al contenitore delle slide, in modo che la successiva pressione del tasto Tab prosegua nelle slide visibili.

Le copie vengono create con `cloneNode()`, che non copia i listener di eventi. Se le tue slide ne hanno bisogno, aggiungi un solo listener all'elemento `sliderm`. Ciò che gli utenti scrivono in un campo di un modulo all'interno di una copia non viene inviato, quindi usa `loop: false` e `preview: false` per le slide che contengono campi di moduli.

## Aggiornamento dalla versione 1.x

Nella maggior parte dei progetti basta sostituire i file. Ecco che cosa è cambiato:

- Lo swipe verso sinistra porta alla slide successiva e quello verso destra alla precedente. Prima era il contrario.
- Le frecce e i punti della paginazione sono elementi `<button>` invece di `<div>`. I nomi delle classi sono gli stessi, ma controlla il tuo CSS se si basa sui nomi dei tag. Usa il file `sliderm.css` della stessa versione.
- `destory()` ora si chiama `destroy()` e l'evento `destory` si chiama `destroy`. I vecchi nomi funzionano ancora, ma sono deprecati.
- Ogni slider ha le proprie opzioni ed estensioni. Passale a ogni slider che ne ha bisogno.
- I breakpoint predefiniti non aumentano più il numero di `columns`. Per esempio, `columns: 2` diventava 3 colonne su uno schermo da 900 pixel.
- `slide.end` viene emesso quando lo slider si è fermato, non quando parte.
- `getPosition()` restituisce subito la nuova pagina quando un loop ricomincia, quindi il numero non è mai fuori intervallo.
- `slideTo()` ignora una pagina che non esiste.
- Uno slider con meno slide di `columns`, o con un solo gruppo, non si muove.
- Le copie delle slide non hanno gli attributi `id` e `name`.
- La posizione è impostata in percentuale nello stile `transform`, invece che in pixel.
- Un contenuto largo non allarga più la slide. Vedi [Stili](#stili).
- Se un'estensione sostituisce il modulo integrato `transform`, riceve una lunghezza CSS come `'calc(-100% + 80px)'` invece di un numero. `sliderm.go('transform', -100)` indica ancora i pixel.
- Se un'estensione sostituisce il modulo integrato `slide`, il suo terzo argomento può essere `'stop'` o `'layout'`: in questo caso bisogna spostarsi lì senza transizione. Un modulo scritto per la versione 1.x non sa più dove si trovano le slide: con `preview` c'è una copia in più per lato, e non ci sono copie se le slide sono meno di `columns`. Lascia che sia `sliderm.getPage()` a fare il calcolo: `sliderm.go('transform', page.axis(page.cell(position)))`.
- I moduli per la disposizione delle slide, come `clone`, vengono richiamati quando cambia il numero di colonne. Prima vengono rimossi gli elementi con il nome di classe `sliderm__slide--clone` o `sliderm__slide--empty`.
- Sliderm è scritto in TypeScript e il pacchetto include i tipi. I file in `src` ora sono file `.ts`, quindi importa `sliderm` invece di `sliderm/src/...`.
- `sliderm.js` è compilato per i browser che supportano i moduli ES. Internet Explorer non è supportato.

## Informazioni

Sliderm è sviluppato da [Terry Lin](https://terryl.in). È distribuito con **licenza MIT**.

Il blog di Terry Lin tratta di [ricerca su 3D e AI](https://terryl.in/it/blog): prove pratiche di strumenti AI, sviluppo guidato dall'AI e lavori 3D con Blender e Three.js.

Terry Lin sviluppa anche PCDIY. I suoi [strumenti online per immagini](https://pcdiy.com) ti aiutano a preparare le immagini per le tue slide: comprimere e ridimensionare immagini, convertire HEIC in JPG e rimuovere lo sfondo. I file vengono elaborati sul tuo dispositivo, senza upload e senza registrazione.
