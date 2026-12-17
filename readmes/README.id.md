# ![Sliderm - Library JavaScript untuk slider dan carousel](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | Bahasa Indonesia

Sliderm adalah library JavaScript untuk membuat slider dan carousel. Ukuran `sliderm.js` hanya sekitar 25 KB (8 KB dengan gzip), ringan tetapi kaya fitur.

- Tanpa dependensi.
- Lolos pemeriksaan kualitas kode, dengan pengujian yang mencakup 100% baris, statement, dan fungsi.
- Fleksibel dan mudah diperluas dengan menulis ekstensi sendiri.

## Demo

Coba semua efek dan opsi di [playground](https://terrylinooo.github.io/sliderm.js/), yang akan menuliskan kodenya untuk Anda. Tersedia juga demo di [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Fitur

![Demo slider](https://i.imgur.com/TZdRQVb.gifg)

- Dirancang untuk perangkat seluler:
    - Beberapa breakpoint.
    - Geser dengan sentuhan.
    - Pratinjau tepi item sebelumnya dan berikutnya.
- Putar otomatis.
- Loop tanpa batas.
- Dapat digunakan dengan keyboard dan pembaca layar.
- Geser satu grup sekaligus atau satu per satu item.
- dan masih banyak lagi... lihat detailnya di bagian [opsi](#opsi).

## Memulai

Instalasi

```
npm install sliderm
```

Import

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Jika proyek Anda mengompilasi Sass, Anda dapat mengimpor `sliderm/src/assets/scss/index.scss` sebagai pengganti file CSS.

Atau sertakan file dari direktori `dist` di dokumen HTML Anda. `Sliderm` kemudian tersedia sebagai variabel global.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Contoh

Struktur HTML ini wajib digunakan.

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

## Opsi

| Opsi | Default | Deskripsi |
|---|---|---|
| `arrow` | `true` | Menampilkan tombol panah. |
| `pagination` | `true` | Menampilkan titik-titik paginasi. |
| `spinner` | `true` | Menampilkan spinner selama slider diinisialisasi. |
| `grouping` | `false` | Seberapa jauh pergeserannya: `false` berarti satu item setiap kali, `true` berarti seluruh baris. Dengan tiga kolom, 1 2 3 menjadi 2 3 4 atau 4 5 6. |
| `loop` | `true` | Kembali ke awal setelah item terakhir. |
| `preview` | `false` | Menampilkan tepi item sebelumnya dan berikutnya. |
| `breakpoint` | `true` | Mengurangi jumlah kolom pada layar sempit. |
| `touch` | `true` | Mengaktifkan gestur geser pada perangkat sentuh. |
| `autoplay` | `false` | Bergeser secara otomatis. |
| `columns` | `4` | Jumlah item yang terlihat. |
| `duration` | `1000` | Durasi transisi, dalam milidetik. |
| `spacing` | `10` | Jarak antaritem, dalam piksel. |
| `align` | `'center'` | Perataan vertikal item: `'top'`, `'center'`, atau `'bottom'`. |
| `effect` | `'slide'` | Cara pergantian slide. `'slide'` menggeser slide, lihat [Efek](#efek) untuk pilihan lainnya. |
| `lightbox` | `false` | Menampilkan foto dalam ukuran penuh, lihat [Lightbox](#lightbox). |
| `extensions` | `[]` | Modul dan komponen buatan Anda sendiri. Masing-masing berupa fungsi bernama. |

Selain selector CSS, Anda juga dapat memberikan elemen DOM: `new Sliderm(element, options)`.

Detail suatu fitur diatur melalui opsi bernama sama dengan awalan `_`. Field yang tidak Anda isi tetap memakai nilai default.

| Opsi | Default |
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

- `_arrow`: `size` bernilai antara 13 dan 28, `shape` adalah `'circle'`, `'square'`, atau `'none'`, dan `bold` adalah 1, 2, atau 3.
- `_pagination`: warna garis tepi titik-titik paginasi, dan warna garis tepi titik untuk halaman saat ini. Semua warna CSS dapat digunakan.
- `_breakpoint`: key-nya adalah jumlah kolom, dan nilainya adalah lebar layar dalam piksel; jumlah kolom tersebut berlaku jika layar lebih sempit dari nilai itu. Breakpoint hanya mengurangi jumlah `columns`. Jika Anda mengatur field `columns`, semua breakpoint default akan digantikan.
- `_touch`: `threshold` adalah jarak minimum gestur geser dalam piksel, dan `duration` adalah durasi maksimumnya dalam milidetik. Gerakan yang lebih pendek dianggap sebagai ketukan, sehingga membuka tautan. Browser sendiri menganggap gerakan 10 hingga 15 piksel sebagai ketukan, jadi nilai threshold yang jauh lebih rendah membuat tautan lebih sulit diketuk.
- `_labels`: teks untuk pembaca layar. Terjemahkan jika situs Anda tidak berbahasa Inggris.

## Efek

Ganti slide dengan salah satu dari 118 efek, alih-alih menggesernya seperti perilaku default (`effect: 'slide'`). Efek-efek ini berada di file tersendiri, sehingga yang tidak membutuhkannya tidak perlu memuatnya.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Grup | Efek |
|---|---|
| Objek 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Gerakan | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Kepingan | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Bentuk | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Efek shader (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Foto 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Efek dengan WebGL memerlukan gambar di setiap slide. Efek lainnya dapat digunakan dengan konten apa pun.
- Efek tidak dapat digunakan bersama `preview`. Dalam kondisi itu, slide bergeser seperti biasa.
- Efek kedalaman mengubah foto menjadi adegan 3D yang mengikuti mouse atau gerakan ponsel. Tambahkan depth map ke gambar, putih berarti dekat dan hitam berarti jauh: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhone tidak memberikan data gerakan tanpa izin, jadi di sana foto bergerak sendiri. Dengan beberapa kolom, foto hanya memiliki kedalaman selama pergantian.
- Gambar dari situs lain memerlukan atribut `crossorigin` dan izin dari situs tersebut. Jika suatu efek tidak dapat digunakan, efek itu diganti dengan `fade`.
- Pengguna yang memilih pengurangan gerakan tidak akan melihat efek apa pun.

### Beberapa kolom

Setiap slide berganti sendiri-sendiri, satu demi satu. Dengan `grouping: true`, semuanya diganti dengan slide baru.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Field | Default | Deskripsi |
|---|---|---|
| `target` | `'slide'` | `'slide'` mengganti setiap slide sendiri-sendiri, `'row'` mengganti seluruh baris sebagai satu gambar. |
| `stagger` | `0.4` | Seberapa lambat slide terakhir dimulai dibandingkan slide pertama, sebagai bagian dari `duration`: `0` (semua sekaligus) hingga `0.9`. |

## Lightbox

Tampilkan foto dalam ukuran penuh. Lightbox adalah ekstensi dengan file skrip dan file CSS tersendiri.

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

| Field | Default | Deskripsi |
|---|---|---|
| `trigger` | `'image'` | Cara membuka lightbox: `'image'` berarti klik di bagian mana pun pada foto, `'button'` berarti tombol di sudut kanan bawah foto. |
| `caption` | `true` | Menampilkan teks dari `data-caption`, atau dari `<figcaption>` di dalam slide. |

- Lightbox menggunakan gambar pertama di setiap slide. Tentukan file yang lebih besar dengan `<img src="small.jpg" data-full="large.jpg">`, atau tautkan gambar ke file tersebut.
- Jika foto merupakan tautan ke halaman lain, gunakan `trigger: 'button'`. Dengan `'image'`, klik akan membuka lightbox, bukan tautannya.
- Lightbox dapat dikendalikan dengan tombol panah, tombol Escape, dan gestur geser. Setelah lightbox ditutup, slider menampilkan foto yang sama.
- Lightbox memicu event `lightbox.open` dan `lightbox.close`. Terjemahkan tombolnya dengan `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Method

| Method | Deskripsi |
|---|---|
| `slideTo(page)` | Bergeser ke suatu halaman, dimulai dari 1. `'>'` berarti halaman berikutnya dan `'<'` berarti halaman sebelumnya. Halaman yang tidak ada akan diabaikan. |
| `getPosition()` | Mengembalikan nomor halaman saat ini. |
| `on(event, handler)` | Menambahkan event listener. |
| `off(event, handler)` | Menghapus event listener, atau semuanya jika handler tidak diisi. |
| `getOption(name)` | Mengembalikan nilai suatu opsi, misalnya `'columns'` atau `'arrow.size'`. `columns` adalah jumlah yang sesuai dengan layar saat ini. |
| `updateOption(name, value)` | Mengubah suatu opsi. Slide disusun ulang jika opsi tersebut berkaitan dengan tata letak: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing`, dan `align`. |
| `destroy()` | Menghapus semua yang ditambahkan Sliderm dan mengembalikan HTML aslinya. Setelah itu, semua method tidak melakukan apa-apa. |

Setelah ukuran berubah, slider tetap menampilkan slide yang sebelumnya berada di posisi pertama, selama pengguna tidak menggesernya.

## Gaya

Semua slide memiliki lebar yang sama, yang hanya bergantung pada `columns`. Sliderm mengatur `flex`, `min-width`, `max-width`, `box-sizing`, `margin` horizontal, dan `padding` pada slide, jadi atur gaya elemen di dalamnya saja, dan gunakan opsi `spacing` untuk jarak antarslide. Konten yang lebih lebar dari slide tidak akan melebarkannya: gambar, video, dan iframe diperkecil, kata yang panjang dipenggal ke baris baru, dan untuk konten lain, seperti tabel yang lebar, letakkan di dalam elemen dengan `overflow-x: auto`. Geseran sentuh pada elemen seperti itu akan menggulir isinya, bukan menggerakkan slider.

## Event

| Event | Deskripsi |
|---|---|
| `slide.start` | Slider mulai bergeser. |
| `slide.end` | Slider telah berhenti. Event ini hanya dipicu sekali jika suatu gerakan terpotong oleh gerakan berikutnya. |
| `breakpoint.changed` | Jumlah kolom telah berubah. |
| `destroy` | Slider akan segera dihancurkan. |

## Aksesibilitas

- Panah dan paginasi berupa tombol yang memiliki nama, dan halaman saat ini ditandai dengan `aria-current`.
- Hanya slide di area yang terlihat yang masuk dalam urutan tab dan tersedia bagi pembaca layar. Salinan yang mengisi celah pada loop tidak termasuk.
- Slider diberi nama melalui `_labels.carousel`. Tambahkan `aria-label` pada elemen `sliderm` Anda untuk memberinya nama yang lebih baik.
- Jika pengguna memilih pengurangan gerakan, slide berpindah tanpa transisi dan tidak bergerak sendiri. Putar otomatis juga menunggu selama ada elemen di dalam slide yang mendapat fokus.
- Jika elemen di dalam slide yang tersembunyi mendapat fokus, atau menjadi target tautan seperti `#photo-5`, slider akan bergeser ke sana. Dari kode Anda sendiri, gunakan `slideTo()`, bukan `scrollIntoView()`.
- Jika slide yang memiliki fokus bergeser keluar, kontainer slide akan menerima fokus, sehingga penekanan tombol Tab berikutnya berlanjut di slide yang terlihat.

Salinan dibuat dengan `cloneNode()`, yang tidak menyalin event listener. Jika slide Anda membutuhkannya, tambahkan satu listener pada elemen `sliderm`. Isian pengguna pada field formulir di dalam salinan tidak ikut dikirim, jadi gunakan `loop: false` dan `preview: false` untuk slide yang berisi field formulir.

## Upgrade dari 1.x

Sebagian besar proyek hanya perlu mengganti filenya. Berikut hal-hal yang berubah:

- Geser ke kiri menuju slide berikutnya, dan geser ke kanan menuju slide sebelumnya. Dulu arahnya terbalik.
- Panah dan titik-titik paginasi kini berupa elemen `<button>`, bukan `<div>`. Nama class-nya tetap sama, tetapi periksa CSS Anda jika bergantung pada nama tag. Gunakan `sliderm.css` dari versi yang sama.
- `destory()` kini bernama `destroy()`, dan event `destory` kini bernama `destroy`. Nama lama masih berfungsi, tetapi sudah deprecated.
- Setiap slider memiliki opsi dan ekstensinya sendiri. Berikan keduanya ke setiap slider yang membutuhkannya.
- Breakpoint default tidak lagi menambah jumlah `columns`. Sebagai contoh, dulu `columns: 2` menjadi 3 kolom pada layar 900 piksel.
- `slide.end` dipicu ketika slider telah berhenti, bukan ketika mulai bergerak.
- `getPosition()` langsung mengembalikan halaman baru saat loop kembali ke awal, sehingga nomornya tidak pernah di luar rentang.
- `slideTo()` mengabaikan halaman yang tidak ada.
- Slider dengan jumlah slide kurang dari `columns`, atau hanya dengan satu grup, tidak bergerak.
- Salinan slide tidak memiliki atribut `id` dan `name`.
- Posisi diatur sebagai persentase dalam style `transform`, bukan dalam piksel.
- Konten yang lebar tidak lagi melebarkan slide. Lihat [Gaya](#gaya).
- Jika sebuah ekstensi menggantikan modul bawaan `transform`, ekstensi itu menerima nilai panjang CSS seperti `'calc(-100% + 80px)'`, bukan angka. `sliderm.go('transform', -100)` tetap berarti piksel.
- Jika sebuah ekstensi menggantikan modul bawaan `slide`, argumen ketiganya dapat berupa `'stop'` atau `'layout'`: pindah ke sana tanpa transisi. Modul yang ditulis untuk 1.x tidak lagi mengetahui posisi slide: dengan `preview` ada satu salinan tambahan di setiap sisi, dan tidak ada salinan jika jumlah slide kurang dari `columns`. Biarkan `sliderm.getPage()` yang menghitungnya: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Modul untuk penyusunan slide, seperti `clone`, dipanggil lagi ketika jumlah kolom berubah. Elemen dengan nama class `sliderm__slide--clone` atau `sliderm__slide--empty` dihapus sebelum itu.
- Sliderm ditulis dalam TypeScript, dan paketnya sudah menyertakan definisi tipe. File di `src` kini berupa file `.ts`, jadi impor `sliderm`, bukan `sliderm/src/...`.
- `sliderm.js` dibuat untuk browser yang mendukung ES module. Internet Explorer tidak didukung.

## Tentang

Sliderm dikembangkan oleh [Terry Lin](https://terryl.in) dan dirilis dengan **lisensi MIT**.

Blog penulis membahas [riset 3D dan AI](https://terryl.in/id/blog): uji coba langsung berbagai alat AI, pengembangan berbasis AI, dan karya 3D dengan Blender dan Three.js.

Penulis juga membuat PCDIY. [Alat edit gambar online](https://pcdiy.com) di sana membantu Anda menyiapkan gambar untuk slide: kompres dan ubah ukuran gambar, konversi HEIC ke JPG, dan hapus background. File diproses di perangkat Anda sendiri, tanpa upload dan tanpa perlu mendaftar.
