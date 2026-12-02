---
id: lazy-below-fold
name_vi: Ảnh dưới màn đầu tải chậm, ảnh chính đầu trang tải ngay
rule: "Ảnh nằm ngoài khung nhìn đầu tiên dùng loading=\"lazy\". Ảnh chính ở đầu trang (thường là ảnh lớn nhất) không lazy, có fetchpriority=\"high\" để hiện sớm nhất."
short: "Ảnh ngoài khung nhìn đầu tiên dùng `loading=\"lazy\"`; ảnh chính đầu trang không lazy, có `fetchpriority=\"high\"`."
group: performance
kind: guideline
strength: should
origin: proposed
components: [image, page, list]
interaction: tap
related: [image-dimensions, skeleton-matches-layout, virtualize-long-lists, page-banner-always]
autoplay:
  - [wait, 2600]
  - [scroll, ".page-scroller", "end", 1600]
  - [wait, 1300]
  - [scroll, ".page-scroller", "start", 700]
  - [wait, 500]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "web.dev — Browser-level image lazy loading for the web", url: "https://web.dev/articles/browser-level-image-lazy-loading" }
  - { title: "web.dev — Optimize resource loading with the Fetch Priority API", url: "https://web.dev/articles/fetch-priority" }
  - { title: "MDN — <img>: loading, fetchpriority", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" }
---
## Quy tắc
- Ảnh chính ở đầu trang (ảnh bìa bài, banner, ảnh sản phẩm đầu tiên): **không** đặt `loading="lazy"`, thêm `fetchpriority="high"`.
- `fetchpriority="high"` chỉ đặt cho một vài ảnh quan trọng nhất trong khung nhìn đầu, không rải cho mọi ảnh: đây là mức ưu tiên so với các ảnh khác.
- Ảnh nằm dưới, ngoài khung nhìn đầu tiên (danh sách bài cũ, ảnh trong thân bài, chân trang): `loading="lazy"`.
- Ảnh lazy phải có `width` và `height` theo `image-dimensions`, nếu không trang nhảy đúng lúc ảnh về.
- Ảnh đầu trang đặt bằng CSS `background-image`: thêm `<link rel="preload" as="image" fetchpriority="high">` để trình duyệt thấy sớm.
- Không tự viết ngưỡng khoảng cách tải bằng JavaScript khi `loading="lazy"` đã làm được việc đó.

## Vì sao
Ảnh chính đầu trang là thứ người dùng nhìn đầu tiên, nên nó phải được tải trước, không phải chờ hay giành đường truyền với ảnh chưa ai thấy. web.dev dặn không lazy ảnh có khả năng nằm trong khung nhìn khi trang mở, nhất là ảnh LCP, vì trình duyệt phải đợi biết vị trí ảnh rồi mới tải. Cũng theo web.dev, `fetchpriority="high"` trên ảnh LCP giúp nó hiện sớm hơn; ảnh bên dưới để lazy thì không tốn băng thông cho thứ người dùng có thể không cuộn tới.

## Sai và đúng
**Sai:** Trang bài viết lazy ảnh bìa đầu trang, còn năm ảnh nhỏ ở mục "Bài cũ hơn" bên dưới tải ngay. Mô phỏng chia băng thông: cả sáu ảnh cùng tải, ảnh bìa phải chờ lâu mới hiện, dù người dùng chưa cuộn tới ảnh nào bên dưới.
**Đúng:** Cùng trang, ảnh bìa tải ngay với `fetchpriority="high"` và hiện gần như tức thì. Ảnh bên dưới chỉ tải khi người dùng cuộn tới gần, bộ đếm "Ảnh đã tải" tăng dần theo cuộn.
**Tại sao khác:** Băng thông lúc mở trang dồn cho đúng ảnh người dùng đang nhìn. Ảnh chưa ai thấy không làm chậm ảnh đầu trang.

## Ngoại lệ
- Trang rất ngắn, mọi ảnh đều nằm trong khung nhìn đầu: không cần lazy.
- Băng chuyền (carousel) đầu trang: chỉ ảnh đang hiện được ưu tiên cao; các trang sau để `fetchpriority="low"` hoặc lazy.
- Ảnh trong danh sách rất dài đã ảo hoá theo `virtualize-long-lists` chỉ có trong DOM khi gần khung nhìn, nên lazy là tuỳ chọn.

## Cách kiểm
- Mở trang ở cỡ mobile và desktop, xác định ảnh lớn nhất trong khung nhìn đầu: nó không có `loading="lazy"` và có `fetchpriority="high"`.
- DevTools → Network, lọc Img, tải lại trang: ảnh đầu trang nằm trong nhóm tải đầu tiên.
- Chưa cuộn: ảnh ở cuối trang chưa được tải; cuộn xuống thì chúng bắt đầu tải.
- Chạy Lighthouse: không có cảnh báo nào nói ảnh LCP bị lazy.
