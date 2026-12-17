# ![Sliderm - Thư viện JavaScript tạo slider và carousel](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | Tiếng Việt | [Bahasa Indonesia](README.id.md)

Sliderm là thư viện JavaScript để tạo slider và carousel. `sliderm.js` chỉ khoảng 25 KB (8 KB sau khi nén gzip), gọn nhẹ nhưng giàu tính năng.

- Không phụ thuộc vào thư viện nào khác.
- Đã vượt qua kiểm tra chất lượng mã nguồn, với bộ kiểm thử bao phủ 100% số dòng, câu lệnh và hàm.
- Linh hoạt, dễ mở rộng bằng cách tự viết extension.

## Demo

Hãy thử các hiệu ứng và mọi tùy chọn trong [playground](https://terrylinooo.github.io/sliderm.js/), công cụ này sẽ viết sẵn mã cho bạn. Ngoài ra còn có một bản demo trên [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Tính năng

![Demo slider](https://i.imgur.com/TZdRQVb.gifg)

- Thiết kế cho thiết bị di động:
    - Nhiều breakpoint.
    - Vuốt trên màn hình cảm ứng.
    - Xem trước phần rìa của mục trước và mục sau.
- Tự động chạy.
- Lặp vô hạn.
- Dùng được với bàn phím và trình đọc màn hình.
- Trượt cả nhóm hoặc từng mục một.
- và nhiều hơn nữa... xem chi tiết ở phần [tùy chọn](#tùy-chọn).

## Bắt đầu sử dụng

Cài đặt

```
npm install sliderm
```

Import

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Nếu dự án của bạn có biên dịch Sass, bạn có thể import `sliderm/src/assets/scss/index.scss` thay cho tệp CSS.

Hoặc nhúng các tệp trong thư mục `dist` vào tài liệu HTML. Khi đó `Sliderm` sẽ có sẵn dưới dạng biến toàn cục.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Ví dụ

Cấu trúc HTML sau đây là bắt buộc.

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

## Tùy chọn

| Tùy chọn | Mặc định | Mô tả |
|---|---|---|
| `arrow` | `true` | Hiển thị các nút mũi tên. |
| `pagination` | `true` | Hiển thị các chấm phân trang. |
| `spinner` | `true` | Hiển thị biểu tượng tải trong lúc slider đang khởi tạo. |
| `grouping` | `false` | Trượt bao xa: `false` là từng mục một, `true` là cả hàng. Với ba cột, 1 2 3 sẽ thành 2 3 4 hoặc 4 5 6. |
| `loop` | `true` | Quay lại từ đầu sau mục cuối cùng. |
| `preview` | `false` | Hiển thị phần rìa của mục trước và mục sau. |
| `breakpoint` | `true` | Giảm số cột trên màn hình hẹp. |
| `touch` | `true` | Cho phép vuốt trên thiết bị cảm ứng. |
| `autoplay` | `false` | Tự động trượt. |
| `columns` | `4` | Số mục hiển thị cùng lúc. |
| `duration` | `1000` | Thời lượng chuyển tiếp, tính bằng mili giây. |
| `spacing` | `10` | Khoảng cách giữa các mục, tính bằng pixel. |
| `align` | `'center'` | Căn chỉnh các mục theo chiều dọc: `'top'`, `'center'` hoặc `'bottom'`. |
| `effect` | `'slide'` | Cách chuyển slide. `'slide'` là di chuyển slide, các cách khác xem ở phần [Hiệu ứng](#hiệu-ứng). |
| `lightbox` | `false` | Hiển thị ảnh ở kích thước đầy đủ, xem phần [Lightbox](#lightbox). |
| `extensions` | `[]` | Các module và component của riêng bạn. Mỗi phần tử là một hàm có tên. |

Thay vì CSS selector, bạn cũng có thể truyền vào một phần tử DOM: `new Sliderm(element, options)`.

Chi tiết của mỗi tính năng được thiết lập bằng tùy chọn cùng tên có thêm tiền tố `_`. Những trường bạn bỏ qua sẽ giữ giá trị mặc định.

| Tùy chọn | Mặc định |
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

- `_arrow`: `size` nằm trong khoảng từ 13 đến 28, `shape` là `'circle'`, `'square'` hoặc `'none'`, còn `bold` là 1, 2 hoặc 3.
- `_pagination`: màu viền của các chấm và của chấm ứng với trang hiện tại. Dùng được mọi màu CSS.
- `_breakpoint`: khóa là số cột, giá trị là chiều rộng màn hình tính bằng pixel; số cột đó được áp dụng khi màn hình hẹp hơn giá trị này. Breakpoint chỉ làm giảm số `columns`. Nếu bạn đặt trường `columns`, nó sẽ thay thế toàn bộ breakpoint mặc định.
- `_touch`: `threshold` là khoảng cách vuốt tối thiểu tính bằng pixel, `duration` là thời gian vuốt tối đa tính bằng mili giây. Chuyển động ngắn hơn được coi là chạm, nên sẽ mở liên kết. Bản thân trình duyệt cũng coi chuyển động từ 10 đến 15 pixel là chạm, vì vậy ngưỡng thấp hơn nhiều sẽ khiến liên kết khó chạm trúng hơn.
- `_labels`: các văn bản dành cho trình đọc màn hình. Hãy dịch chúng nếu trang web của bạn không dùng tiếng Anh.

## Hiệu ứng

Chuyển slide bằng một trong 118 hiệu ứng thay vì di chuyển slide như mặc định (`effect: 'slide'`). Các hiệu ứng nằm trong một tệp riêng, nên ai không dùng thì không phải tải.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Nhóm | Hiệu ứng |
|---|---|
| Khối 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Chuyển động | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Mảnh ghép | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Hình dạng | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Hiệu ứng shader (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Ảnh 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Các hiệu ứng dùng WebGL cần có một ảnh trong mỗi slide. Những hiệu ứng khác hoạt động với mọi nội dung.
- Các hiệu ứng không hoạt động cùng với `preview`. Khi đó các slide di chuyển như bình thường.
- Các hiệu ứng chiều sâu biến ảnh thành cảnh 3D chuyển động theo chuột hoặc theo cử động của điện thoại. Hãy thêm bản đồ độ sâu (depth map) cho ảnh, trắng là gần và đen là xa: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. iPhone không cung cấp dữ liệu chuyển động nếu chưa được cấp quyền, nên trên đó ảnh sẽ tự chuyển động. Khi có nhiều cột, ảnh chỉ có chiều sâu trong lúc chuyển đổi.
- Ảnh từ trang web khác cần có thuộc tính `crossorigin` và được trang đó cho phép. Nếu không dùng được một hiệu ứng, nó sẽ được thay bằng `fade`.
- Người dùng đã chọn giảm chuyển động sẽ không thấy hiệu ứng nào.

### Nhiều cột

Mỗi slide chuyển đổi riêng, lần lượt từng slide một. Với `grouping: true`, tất cả đều được thay bằng slide mới.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Trường | Mặc định | Mô tả |
|---|---|---|
| `target` | `'slide'` | `'slide'` chuyển đổi riêng từng slide, `'row'` chuyển đổi cả hàng như một bức ảnh duy nhất. |
| `stagger` | `0.4` | Slide cuối bắt đầu trễ hơn slide đầu bao lâu, tính theo tỷ lệ của `duration`: từ `0` (tất cả cùng lúc) đến `0.9`. |

## Lightbox

Hiển thị ảnh ở kích thước đầy đủ. Đây là một extension có tệp script và tệp CSS riêng.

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

| Trường | Mặc định | Mô tả |
|---|---|---|
| `trigger` | `'image'` | Cách mở lightbox: `'image'` là nhấp vào bất kỳ đâu trên ảnh, `'button'` là dùng nút ở góc dưới bên phải của ảnh. |
| `caption` | `true` | Hiển thị nội dung của `data-caption`, hoặc của `<figcaption>` trong slide. |

- Lightbox dùng ảnh đầu tiên của mỗi slide. Để chỉ định tệp lớn hơn, dùng `<img src="small.jpg" data-full="large.jpg">` hoặc đặt liên kết từ ảnh đến tệp đó.
- Nếu ảnh là liên kết đến trang khác, hãy dùng `trigger: 'button'`. Với `'image'`, cú nhấp sẽ mở lightbox thay vì mở liên kết.
- Có thể điều khiển bằng các phím mũi tên, phím Escape và thao tác vuốt. Sau khi đóng lightbox, slider hiển thị đúng ảnh vừa xem.
- Lightbox phát ra các sự kiện `lightbox.open` và `lightbox.close`. Dịch các nút của nó bằng `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Phương thức

| Phương thức | Mô tả |
|---|---|
| `slideTo(page)` | Trượt đến một trang, đánh số từ 1. `'>'` là trang sau và `'<'` là trang trước. Trang không tồn tại sẽ bị bỏ qua. |
| `getPosition()` | Trả về số của trang hiện tại. |
| `on(event, handler)` | Thêm một trình lắng nghe sự kiện. |
| `off(event, handler)` | Gỡ một trình lắng nghe sự kiện, hoặc gỡ tất cả nếu bạn bỏ qua handler. |
| `getOption(name)` | Trả về một tùy chọn, ví dụ `'columns'` hoặc `'arrow.size'`. `columns` là số cột phù hợp với màn hình hiện tại. |
| `updateOption(name, value)` | Thay đổi một tùy chọn. Các slide được sắp xếp lại nếu tùy chọn đó liên quan đến bố cục: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` và `align`. |
| `destroy()` | Gỡ bỏ mọi thứ Sliderm đã thêm và khôi phục HTML ban đầu. Sau đó các phương thức không còn tác dụng. |

Sau khi thay đổi kích thước, slider vẫn hiển thị slide trước đó đứng đầu, miễn là người dùng không di chuyển slider.

## Kiểu dáng

Mọi slide đều có cùng chiều rộng, chỉ phụ thuộc vào `columns`. Sliderm đặt `flex`, `min-width`, `max-width`, `box-sizing`, `margin` ngang và `padding` của các slide, vì vậy hãy định kiểu cho các phần tử bên trong slide, và dùng tùy chọn `spacing` cho khoảng cách giữa các slide. Nội dung rộng hơn slide không làm slide giãn ra: ảnh, video và iframe được thu nhỏ, từ dài được ngắt dòng, còn những thứ khác, chẳng hạn một bảng rộng, hãy đặt vào phần tử có `overflow-x: auto`. Khi chạm và kéo trên phần tử như vậy, nội dung của nó sẽ cuộn chứ slider không di chuyển.

## Sự kiện

| Sự kiện | Mô tả |
|---|---|
| `slide.start` | Slider bắt đầu trượt. |
| `slide.end` | Slider đã dừng. Sự kiện chỉ được phát ra một lần nếu một chuyển động bị chuyển động tiếp theo ngắt quãng. |
| `breakpoint.changed` | Số cột đã thay đổi. |
| `destroy` | Slider sắp bị hủy. |

## Khả năng tiếp cận

- Các mũi tên và phần phân trang là những nút có tên, và trang hiện tại được đánh dấu bằng `aria-current`.
- Chỉ các slide trong vùng hiển thị mới nằm trong thứ tự tab và truy cập được bằng trình đọc màn hình. Các bản sao lấp khoảng trống của vòng lặp thì không.
- Slider được đặt tên bằng `_labels.carousel`. Hãy đặt `aria-label` cho phần tử `sliderm` của bạn để slider có tên rõ ràng hơn.
- Nếu người dùng đã chọn giảm chuyển động, các slide di chuyển không có hiệu ứng chuyển tiếp và không tự chạy. Chế độ tự động chạy cũng tạm chờ khi một thành phần trong slide đang có focus.
- Nếu một thành phần trong slide bị ẩn nhận focus, hoặc là đích của một liên kết như `#photo-5`, slider sẽ di chuyển đến đó. Trong mã của bạn, hãy dùng `slideTo()` thay cho `scrollIntoView()`.
- Nếu slide đang có focus bị di chuyển ra ngoài, vùng chứa slide sẽ nhận focus, để lần nhấn phím Tab kế tiếp tiếp tục trong các slide đang hiển thị.

Các bản sao được tạo bằng `cloneNode()`, vốn không sao chép trình lắng nghe sự kiện. Nếu slide của bạn cần chúng, hãy thêm một trình lắng nghe vào phần tử `sliderm`. Nội dung người dùng nhập vào trường biểu mẫu của bản sao sẽ không được gửi đi, vì vậy hãy dùng `loop: false` và `preview: false` cho các slide có trường biểu mẫu.

## Nâng cấp từ 1.x

Hầu hết các dự án chỉ cần thay tệp. Những điểm sau đã thay đổi:

- Vuốt sang trái sẽ đến slide sau, vuốt sang phải sẽ về slide trước. Trước đây thì ngược lại.
- Các mũi tên và chấm phân trang là phần tử `<button>` thay vì `<div>`. Tên class vẫn giữ nguyên, nhưng hãy kiểm tra CSS của bạn nếu nó dựa vào tên thẻ. Hãy dùng `sliderm.css` của cùng phiên bản.
- `destory()` nay được đổi tên thành `destroy()`, và sự kiện `destory` được đổi tên thành `destroy`. Tên cũ vẫn hoạt động nhưng không còn được khuyến nghị (deprecated).
- Mỗi slider có tùy chọn và extension riêng. Hãy truyền chúng vào từng slider cần dùng.
- Các breakpoint mặc định không còn làm tăng số `columns` nữa. Ví dụ, trước đây `columns: 2` trở thành 3 cột trên màn hình rộng 900 pixel.
- `slide.end` được phát ra khi slider đã dừng, không phải khi bắt đầu.
- `getPosition()` trả về trang mới ngay lập tức khi vòng lặp quay lại từ đầu, nên con số này không bao giờ nằm ngoài phạm vi.
- `slideTo()` bỏ qua trang không tồn tại.
- Slider có ít slide hơn `columns`, hoặc chỉ có một nhóm, sẽ không di chuyển.
- Các bản sao của slide không có thuộc tính `id` và `name`.
- Vị trí được đặt theo phần trăm trong style `transform`, thay vì theo pixel.
- Nội dung rộng không còn làm slide giãn ra nữa. Xem phần [Kiểu dáng](#kiểu-dáng).
- Nếu một extension thay thế module tích hợp sẵn `transform`, nó sẽ nhận một độ dài CSS như `'calc(-100% + 80px)'` thay vì một con số. `sliderm.go('transform', -100)` vẫn được hiểu là pixel.
- Nếu một extension thay thế module tích hợp sẵn `slide`, đối số thứ ba của nó có thể là `'stop'` hoặc `'layout'`: đi đến đó mà không có hiệu ứng chuyển tiếp. Module viết cho 1.x không còn biết các slide nằm ở đâu: với `preview`, mỗi bên có thêm một bản sao, và không có bản sao nào nếu số slide ít hơn `columns`. Hãy để `sliderm.getPage()` tính giúp bạn: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Các module sắp xếp slide, chẳng hạn `clone`, được gọi lại khi số cột thay đổi. Trước đó, các phần tử có tên class `sliderm__slide--clone` hoặc `sliderm__slide--empty` sẽ bị gỡ bỏ.
- Sliderm được viết bằng TypeScript và gói cài đặt đã bao gồm các kiểu dữ liệu. Các tệp trong `src` nay là tệp `.ts`, vì vậy hãy import `sliderm` thay cho `sliderm/src/...`.
- `sliderm.js` được build cho các trình duyệt hỗ trợ ES module. Internet Explorer không được hỗ trợ.

## Giới thiệu

Sliderm được phát triển bởi [Terry Lin](https://terryl.in) và phát hành theo **giấy phép MIT**.

Blog của tác giả viết về [nghiên cứu 3D và AI](https://terryl.in/vi/blog): trải nghiệm thực tế các công cụ AI, phát triển phần mềm với AI, và làm 3D bằng Blender và Three.js.

Tác giả cũng xây dựng PCDIY. Các [công cụ chỉnh sửa ảnh online](https://pcdiy.com) ở đó giúp bạn chuẩn bị ảnh cho slide: nén và thay đổi kích thước ảnh, chuyển HEIC sang JPG và xóa nền. Các tệp được xử lý ngay trên thiết bị của bạn, không cần tải lên và không cần đăng ký.
