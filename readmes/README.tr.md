# ![Sliderm - JavaScript Slider ve Carousel Kütüphanesi](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | Türkçe | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm, slider ve carousel oluşturmak için bir JavaScript kütüphanesidir. `sliderm.js` yaklaşık 25 KB'tır (gzip ile 8 KB); hafiftir ama özellik bakımından zengindir.

- Bağımlılığı yoktur.
- Kod kalitesi denetiminden geçmiştir; testler satırların, ifadelerin ve fonksiyonların %100'ünü kapsar.
- Esnektir, kendi eklentilerinizi yazarak kolayca genişletebilirsiniz.

## Demo

Efektleri ve tüm seçenekleri, kodu sizin için yazan [deneme alanında](https://terrylinooo.github.io/sliderm.js/) deneyebilirsiniz. [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/) üzerinde de bir demo vardır.

## Özellikler

![Slider demosu](https://i.imgur.com/TZdRQVb.gifg)

- Mobil cihazlara uygun tasarım:
    - Birden fazla kırılma noktası.
    - Dokunarak kaydırma.
    - Önceki ve sonraki slaytın kenarını önizleme.
- Otomatik oynatma.
- Sonsuz döngü.
- Klavye ve ekran okuyucu ile kullanılabilir.
- Slaytları grup hâlinde veya tek tek kaydırma.
- ve daha fazlası... Ayrıntılar için [seçeneklere](#seçenekler) bakın.

## Başlarken

Kurulum

```
npm install sliderm
```

İçe aktarma

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Projeniz Sass derliyorsa CSS dosyası yerine `sliderm/src/assets/scss/index.scss` dosyasını içe aktarabilirsiniz.

Dilerseniz `dist` dizinindeki dosyaları HTML belgenize ekleyebilirsiniz. Bu durumda `Sliderm` global değişken olarak kullanılabilir.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Örnekler

Bu HTML yapısı zorunludur.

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

## Seçenekler

| Seçenek | Varsayılan | Açıklama |
|---|---|---|
| `arrow` | `true` | Ok düğmelerini gösterir. |
| `pagination` | `true` | Sayfalama noktalarını gösterir. |
| `spinner` | `true` | Slider başlatılırken bir yükleme göstergesi görüntüler. |
| `grouping` | `false` | Ne kadar kaydırılacağı: `false` her seferinde bir öğe, `true` ise satırın tamamı kadar kaydırır. Üç sütunda 1 2 3, bu değere göre 2 3 4 veya 4 5 6 olur. |
| `loop` | `true` | Son öğeden sonra başa döner. |
| `preview` | `false` | Önceki ve sonraki öğelerin kenarlarını gösterir. |
| `breakpoint` | `true` | Dar ekranlarda sütun sayısını azaltır. |
| `touch` | `true` | Dokunmatik cihazlarda parmakla kaydırmayı etkinleştirir. |
| `autoplay` | `false` | Slaytları otomatik olarak kaydırır. |
| `columns` | `4` | Görünen öğe sayısı. |
| `duration` | `1000` | Geçişin milisaniye cinsinden süresi. |
| `spacing` | `10` | Öğeler arasındaki piksel cinsinden boşluk. |
| `align` | `'center'` | Öğelerin dikey hizası: `'top'`, `'center'` veya `'bottom'`. |
| `effect` | `'slide'` | Slaytların nasıl değişeceği. `'slide'` slaytları kaydırır; diğerleri için [Efektler](#efektler) bölümüne bakın. |
| `lightbox` | `false` | Fotoğrafları tam boyutta gösterir, [Lightbox](#lightbox) bölümüne bakın. |
| `extensions` | `[]` | Kendi modülleriniz ve bileşenleriniz. Her biri adlandırılmış bir fonksiyondur. |

CSS seçicisi yerine bir DOM öğesi de verebilirsiniz: `new Sliderm(element, options)`.

Bir özelliğin ayrıntıları, aynı adı taşıyan ve `_` ön ekiyle başlayan seçenekle belirlenir. Yazmadığınız alanlar varsayılan değerlerini korur.

| Seçenek | Varsayılan |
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

- `_arrow`: `size` 13 ile 28 arasındadır; `shape` `'circle'`, `'square'` veya `'none'`; `bold` ise 1, 2 veya 3 olabilir.
- `_pagination`: noktaların ve geçerli sayfaya ait noktanın kenarlık renkleri. Her CSS rengi kullanılabilir.
- `_breakpoint`: anahtarlar sütun sayıları, değerler ise piksel cinsinden ekran genişlikleridir; sütun sayısı, ekran bu genişliğin altındayken geçerli olur. Kırılma noktaları `columns` değerini yalnızca azaltır. `columns` alanını belirlerseniz varsayılan kırılma noktalarının tümünün yerine geçer.
- `_touch`: `threshold` parmakla kaydırmanın piksel cinsinden en kısa mesafesi, `duration` ise milisaniye cinsinden en uzun süresidir. Daha kısa bir hareket dokunma sayılır ve bağlantıyı açar. Tarayıcılar da 10 ile 15 piksel arasını dokunma olarak değerlendirir; bu nedenle çok daha düşük bir eşik, bağlantılara dokunmayı zorlaştırır.
- `_labels`: ekran okuyucular için metinler. Siteniz İngilizce değilse bunları çevirin.

## Efektler

Slaytları, varsayılan davranış olan kaydırma (`effect: 'slide'`) yerine 118 efektten biriyle değiştirin. Efektler ayrı bir dosyadadır, böylece kullanmayanların bunları yüklemesi gerekmez.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Grup | Efektler |
|---|---|
| 3D nesneler | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Hareketler | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Parçalar | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Şekiller | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Shader efektleri (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| 3D fotoğraflar (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- WebGL kullanan efektler için her slaytta bir görsel bulunmalıdır. Diğerleri her türlü içerikle çalışır.
- Efektler `preview` ile birlikte çalışmaz. Bu durumda slaytlar her zamanki gibi kayar.
- Derinlik efektleri, fotoğrafı fareyi veya telefonun hareketini izleyen bir 3D sahneye dönüştürür. Görsele bir derinlik haritası ekleyin; beyaz yakın, siyah uzaktır: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhone'lar izin olmadan hareket bilgisini vermez, bu yüzden fotoğraf orada kendiliğinden hareket eder. Birden fazla sütun varken fotoğraflar yalnızca değişirken derinlik kazanır.
- Başka bir siteden gelen görseller için `crossorigin` özniteliği ve o sitenin izni gerekir. Bir efekt kullanılamıyorsa yerine `fade` kullanılır.
- Azaltılmış hareketi tercih eden kullanıcılar hiçbir efekt görmez.

### Birden fazla sütun

Her slayt birbiri ardına, kendi başına değişir. `grouping: true` ile hepsinin yerine yenileri gelir.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Alan | Varsayılan | Açıklama |
|---|---|---|
| `target` | `'slide'` | `'slide'` her slaytı kendi başına, `'row'` ise tüm satırı tek bir resim gibi değiştirir. |
| `stagger` | `0.4` | Son slaytın ilkinden ne kadar sonra başlayacağı, `duration` değerinin bir oranı olarak: `0` (hepsi aynı anda) ile `0.9` arası. |

## Lightbox

Fotoğrafları tam boyutta gösterin. Lightbox, kendi betiği ve CSS dosyası olan bir eklentidir.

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

| Alan | Varsayılan | Açıklama |
|---|---|---|
| `trigger` | `'image'` | Lightbox'ı neyin açacağı: `'image'` fotoğrafın herhangi bir yerine tıklama, `'button'` ise fotoğrafın sağ alt köşesindeki düğmedir. |
| `caption` | `true` | `data-caption` metnini veya slayttaki `<figcaption>` metnini gösterir. |

- Her slaytın ilk görselini kullanır. Daha büyük bir dosyayı `<img src="small.jpg" data-full="large.jpg">` ile belirtin veya görsele o dosyanın bağlantısını verin.
- Fotoğraflar başka sayfalara bağlantı veriyorsa `trigger: 'button'` kullanın. `'image'` ile tıklama, bağlantı yerine Lightbox'ı açar.
- Ok tuşları, Escape tuşu ve parmakla kaydırma ile kullanılabilir. Kapatıldıktan sonra slider aynı fotoğrafı gösterir.
- `lightbox.open` ve `lightbox.close` olaylarını tetikler. Düğmelerini `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }` ile çevirin.

## Metotlar

| Metot | Açıklama |
|---|---|
| `slideTo(page)` | Belirtilen sayfaya gider; sayfalar 1'den başlar. `'>'` sonraki, `'<'` önceki sayfadır. Var olmayan bir sayfa yok sayılır. |
| `getPosition()` | Geçerli sayfanın numarasını döndürür. |
| `on(event, handler)` | Bir olay dinleyicisi ekler. |
| `off(event, handler)` | Bir olay dinleyicisini, işleyiciyi yazmazsanız tüm dinleyicileri kaldırır. |
| `getOption(name)` | Bir seçeneği döndürür, örneğin `'columns'` veya `'arrow.size'`. `columns`, geçerli ekrana uyan sayıdır. |
| `updateOption(name, value)` | Bir seçeneği değiştirir. Seçenek slaytların düzeniyle ilgiliyse slaytlar yeniden düzenlenir: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` ve `align`. |
| `destroy()` | Sliderm'in eklediği her şeyi kaldırır ve özgün HTML'i geri koyar. Sonrasında metotlar hiçbir şey yapmaz. |

Yeniden boyutlandırmadan sonra, kullanıcı slider'ı hareket ettirmediği sürece, önceden ilk sırada olan slayt gösterilmeye devam eder.

## Stiller

Tüm slaytlar aynı genişliktedir ve bu genişlik yalnızca `columns` değerine bağlıdır. Sliderm, slaytların `flex`, `min-width`, `max-width`, `box-sizing`, yatay `margin` ve `padding` değerlerini belirler; bu nedenle slaytların yerine içlerindeki öğelere stil verin, aradaki boşluk için de `spacing` seçeneğini kullanın. Slayttan geniş içerik slaytı genişletmez: görseller, videolar ve iframe'ler küçültülür, uzun sözcükler alt satıra bölünür; geniş bir tablo gibi diğer içerikleri ise `overflow-x: auto` kullanan bir öğenin içine koyun. Böyle bir öğeyi dokunarak kaydırmak öğenin kendisini kaydırır, slider'ı hareket ettirmez.

## Olaylar

| Olay | Açıklama |
|---|---|
| `slide.start` | Slider kaymaya başlar. |
| `slide.end` | Slider durmuştur. Bir hareket bir sonrakiyle kesilirse yalnızca bir kez tetiklenir. |
| `breakpoint.changed` | Sütun sayısı değişmiştir. |
| `destroy` | Slider yok edilmek üzeredir. |

## Erişilebilirlik

- Oklar ve sayfalama, adları olan düğmelerdir; geçerli sayfa `aria-current` ile işaretlenir.
- Yalnızca görünür alandaki slaytlar sekme sırasında yer alır ve ekran okuyucular tarafından erişilebilir. Döngüdeki boşlukları dolduran kopyalar bunun dışındadır.
- Slider adını `_labels.carousel` değerinden alır. Daha iyi bir ad vermek için `sliderm` öğenize bir `aria-label` ekleyin.
- Kullanıcı azaltılmış hareketi tercih ediyorsa slaytlar geçişsiz değişir ve kendiliğinden ilerlemez. Otomatik oynatma, slayttaki bir şey odaktayken de bekler.
- Gizli bir slayttaki bir şey odaklanırsa veya `#photo-5` gibi bir bağlantının hedefiyse slider oraya gider. Kendi kodunuzda `scrollIntoView()` yerine `slideTo()` kullanın.
- Odaktaki slayt görünür alandan çıkarsa odak slayt kapsayıcısına geçer; böylece bir sonraki Tab tuşu görünen slaytlardan devam eder.

Kopyalar, olay dinleyicilerini kopyalamayan `cloneNode()` ile oluşturulur. Slaytlarınız bunlara ihtiyaç duyuyorsa `sliderm` öğesine tek bir dinleyici ekleyin. Kullanıcıların bir kopyadaki form alanına yazdıkları gönderilmez; bu nedenle form alanı içeren slaytlarda `loop: false` ve `preview: false` kullanın.

## 1.x sürümünden yükseltme

Çoğu projede yalnızca dosyaları değiştirmek yeterlidir. Değişenler şunlardır:

- Sola kaydırmak sonraki slayta, sağa kaydırmak önceki slayta götürür. Eskiden tam tersiydi.
- Oklar ve sayfalama noktaları artık `<div>` yerine `<button>` öğeleridir. Sınıf adları aynıdır, ancak CSS'iniz etiket adlarına dayanıyorsa kontrol edin. Aynı sürümün `sliderm.css` dosyasını kullanın.
- `destory()` metodunun adı artık `destroy()`, `destory` olayının adı da `destroy` oldu. Eski adlar hâlâ çalışır, ancak artık önerilmez.
- Her slider'ın kendi seçenekleri ve eklentileri vardır. Bunları, ihtiyaç duyan her slider'a ayrı ayrı verin.
- Varsayılan kırılma noktaları artık `columns` değerini artırmaz. Örneğin `columns: 2`, 900 piksellik bir ekranda 3 sütuna dönüşüyordu.
- `slide.end`, slider başladığında değil, durduğunda tetiklenir.
- `getPosition()`, döngü başa dönerken yeni sayfayı hemen döndürür; böylece numara hiçbir zaman aralık dışına çıkmaz.
- `slideTo()` var olmayan bir sayfayı yok sayar.
- Slayt sayısı `columns` değerinden az olan veya tek grubu bulunan bir slider hareket etmez.
- Slaytların kopyalarında `id` ve `name` öznitelikleri bulunmaz.
- Konum, `transform` stilinde piksel yerine yüzde olarak belirlenir.
- Geniş içerik artık slaytı genişletmez. [Stiller](#stiller) bölümüne bakın.
- Bir eklenti yerleşik `transform` modülünün yerine geçiyorsa sayı yerine `'calc(-100% + 80px)'` gibi bir CSS uzunluğu alır. `sliderm.go('transform', -100)` hâlâ piksel anlamına gelir.
- Bir eklenti yerleşik `slide` modülünün yerine geçiyorsa üçüncü argümanı `'stop'` veya `'layout'` olabilir: oraya geçiş olmadan gidilir. 1.x için yazılmış bir modül artık slaytların nerede olduğunu bilmez: `preview` ile her iki yanda birer kopya daha bulunur, slayt sayısı `columns` değerinden azsa hiç kopya olmaz. Hesaplamayı `sliderm.getPage()` metoduna bırakın: `sliderm.go('transform', page.axis(page.cell(position)))`.
- `clone` gibi slaytların düzenini belirleyen modüller, sütun sayısı değiştiğinde yeniden çağrılır. Sınıf adı `sliderm__slide--clone` veya `sliderm__slide--empty` olan öğeler bundan önce kaldırılır.
- Sliderm, TypeScript ile yazılmıştır ve paket tipleri içerir. `src` içindeki dosyalar artık `.ts` dosyalarıdır; bu nedenle `sliderm/src/...` yerine `sliderm` paketini içe aktarın.
- `sliderm.js`, ES modüllerini destekleyen tarayıcılar için derlenmiştir. Internet Explorer desteklenmez.

## Hakkında

Sliderm, [Terry Lin](https://terryl.in) tarafından geliştirilmektedir. **MIT lisansı** ile yayımlanmıştır.

Geliştiricinin blogu [3D ve yapay zeka araştırmalarını](https://terryl.in/tr/blog) ele alır: yapay zeka araçlarının uygulamalı testleri, yapay zeka destekli geliştirme, Blender ve Three.js ile 3D çalışmalar.

PCDIY de aynı geliştiricinin projesidir. Sitedeki [online resim düzenleme araçları](https://pcdiy.com), slaytlarınızın resimlerini hazırlamanıza yardımcı olur: resim sıkıştırma ve boyutlandırma, HEIC'i JPG'ye dönüştürme ve arka plan kaldırma. Dosyalar kendi cihazınızda işlenir; yükleme ve üyelik gerekmez.
