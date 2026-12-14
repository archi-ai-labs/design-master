<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# image-loading — Tải ảnh không làm trang nhảy
Hiệu năng & tải trang · Mẫu giải pháp UX (pattern) · nên

> Ảnh khai sẵn kích thước để trang không nhảy. Ảnh dưới màn hình đầu tải sau; ảnh chính đầu trang tải trước.

- **Liên quan:** `skeleton-matches-layout`, `alt-text-for-meaning`, `reflow-320`, `virtualize-long-lists`, `page-banner-always`


- **Code và lý do từng phần:** `references/rules/image-dimensions.md` (nên), `references/rules/lazy-below-fold.md` (nên)

## Quy tắc
**1. Ảnh và video giữ chỗ sẵn, trang không nhảy khi tải xong** (nên)

- `<img>` và `<video>` luôn có thuộc tính `width` và `height` bằng số pixel gốc của tệp (số nguyên, không đơn vị). CSS vẫn co ảnh theo khung: `width: 100%; height: auto`.
- Ảnh có nhiều cỡ (`srcset`): `width`/`height` theo tỉ lệ của ảnh lớn nhất.
- Không biết trước kích thước (ảnh người dùng tải lên, ảnh từ CMS): đặt ảnh trong khung có `aspect-ratio` cố định và `object-fit: cover`, hoặc lưu kích thước khi tải lên rồi trả về cùng URL.
- Khung đang chờ ảnh là khối nền xám trơn, không chữ (theo `skeleton-matches-layout`).
- Ảnh tải chậm (`loading="lazy"`, xem `lazy-below-fold`) càng phải có kích thước: tải muộn thì nhảy đúng lúc người dùng đang đọc.
- Nhúng ngoài (video YouTube, bản đồ, iframe quảng cáo) cũng giữ chỗ bằng `aspect-ratio` hoặc chiều cao tối thiểu.

**2. Ảnh dưới màn đầu tải chậm, ảnh chính đầu trang tải ngay** (nên)

- Ảnh chính ở đầu trang (ảnh bìa bài, banner, ảnh sản phẩm đầu tiên): **không** đặt `loading="lazy"`, thêm `fetchpriority="high"`.
- `fetchpriority="high"` chỉ đặt cho một vài ảnh quan trọng nhất trong khung nhìn đầu, không rải cho mọi ảnh: đây là mức ưu tiên so với các ảnh khác.
- Ảnh nằm dưới, ngoài khung nhìn đầu tiên (danh sách bài cũ, ảnh trong thân bài, chân trang): `loading="lazy"`.
- Ảnh lazy phải có `width` và `height` theo `image-dimensions`, nếu không trang nhảy đúng lúc ảnh về.
- Ảnh đầu trang đặt bằng CSS `background-image`: thêm `<link rel="preload" as="image" fetchpriority="high">` để trình duyệt thấy sớm.
- Không tự viết ngưỡng khoảng cách tải bằng JavaScript khi `loading="lazy"` đã làm được việc đó.

## Vì sao
Ảnh về muộn mà không có chỗ sẵn sẽ đẩy chữ người dùng đang đọc đi chỗ khác.

## Sai và đúng
**Sai:** Ảnh hiện ra muộn và đẩy đoạn chữ đang đọc xuống dưới.
**Đúng:** Chỗ của ảnh được giữ sẵn. Ảnh chính tải trước, ảnh phía dưới tải sau.
**Tại sao khác:** Trang hiện nhanh hơn mà không có gì nhảy.

## Ngoại lệ
**1. Ảnh và video giữ chỗ sẵn, trang không nhảy khi tải xong** (nên)

- Icon và ảnh nhỏ trong dòng chữ có kích thước cố định bằng CSS (ví dụ 16×16) thì không cần thêm thuộc tính, miễn chỗ đã cố định trước khi tải.
- Ảnh nền bằng CSS (`background-image`) không đẩy bố cục, vì khối chứa đã có kích thước riêng.

**2. Ảnh dưới màn đầu tải chậm, ảnh chính đầu trang tải ngay** (nên)

- Trang rất ngắn, mọi ảnh đều nằm trong khung nhìn đầu: không cần lazy.
- Băng chuyền (carousel) đầu trang: chỉ ảnh đang hiện được ưu tiên cao; các trang sau để `fetchpriority="low"` hoặc lazy.
- Ảnh trong danh sách rất dài đã ảo hoá theo `virtualize-long-lists` chỉ có trong DOM khi gần khung nhìn, nên lazy là tuỳ chọn.

## Cách kiểm
**1. Ảnh và video giữ chỗ sẵn, trang không nhảy khi tải xong** (nên)

- Mở DevTools → Network, chọn mạng chậm, tải lại trang: chữ và nút không dịch chuyển khi từng ảnh hiện ra.
- Tìm trong mã mọi `<img` và `<video`: mỗi cái có `width` và `height`, hoặc nằm trong khung có `aspect-ratio`.
- Chạy Lighthouse hoặc xem Performance → Layout shifts: CLS từ 0,1 trở xuống, không có dịch chuyển nào do ảnh.
- Thử ảnh người dùng tải lên có tỉ lệ lạ (rất dọc, rất ngang): khung vẫn giữ nguyên tỉ lệ đã đặt.

**2. Ảnh dưới màn đầu tải chậm, ảnh chính đầu trang tải ngay** (nên)

- Mở trang ở cỡ mobile và desktop, xác định ảnh lớn nhất trong khung nhìn đầu: nó không có `loading="lazy"` và có `fetchpriority="high"`.
- DevTools → Network, lọc Img, tải lại trang: ảnh đầu trang nằm trong nhóm tải đầu tiên.
- Chưa cuộn: ảnh ở cuối trang chưa được tải; cuộn xuống thì chúng bắt đầu tải.
- Chạy Lighthouse: không có cảnh báo nào nói ảnh LCP bị lazy.

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [web.dev — Optimize Cumulative Layout Shift](https://web.dev/articles/optimize-cls) · [web.dev — Cumulative Layout Shift (CLS)](https://web.dev/articles/cls) · [MDN — <img>: loading, fetchpriority](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) · [web.dev — Browser-level image lazy loading for the web](https://web.dev/articles/browser-level-image-lazy-loading) · [web.dev — Optimize resource loading with the Fetch Priority API](https://web.dev/articles/fetch-priority)
