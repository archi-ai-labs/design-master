---
id: image-dimensions
name_vi: Ảnh và video giữ chỗ sẵn, trang không nhảy khi tải xong
rule: "Mọi <img> và <video> khai width và height (hoặc khung có aspect-ratio) để trình duyệt giữ đúng chỗ trước khi tải xong. Chữ và nút bên dưới không bị đẩy đi khi ảnh hiện ra."
short: "Mọi `<img>`, `<video>` khai width, height (hoặc khung aspect-ratio) để giữ chỗ; nội dung dưới không bị đẩy khi tải xong."
group: performance
kind: guideline
strength: should
origin: proposed
components: [image, card, page]
interaction: tap
related: [lazy-below-fold, skeleton-matches-layout, alt-text-for-meaning, reflow-320]
autoplay:
  - [wait, 1800]
  - [click, "text=Tải lại ảnh"]
  - [wait, 1900]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "web.dev — Optimize Cumulative Layout Shift", url: "https://web.dev/articles/optimize-cls" }
  - { title: "web.dev — Cumulative Layout Shift (CLS)", url: "https://web.dev/articles/cls" }
  - { title: "MDN — <img>: width, height và tỉ lệ khung", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" }
---
## Quy tắc
- `<img>` và `<video>` luôn có thuộc tính `width` và `height` bằng số pixel gốc của tệp (số nguyên, không đơn vị). CSS vẫn co ảnh theo khung: `width: 100%; height: auto`.
- Ảnh có nhiều cỡ (`srcset`): `width`/`height` theo tỉ lệ của ảnh lớn nhất.
- Không biết trước kích thước (ảnh người dùng tải lên, ảnh từ CMS): đặt ảnh trong khung có `aspect-ratio` cố định và `object-fit: cover`, hoặc lưu kích thước khi tải lên rồi trả về cùng URL.
- Khung đang chờ ảnh là khối nền xám trơn, không chữ (theo `skeleton-matches-layout`).
- Ảnh tải chậm (`loading="lazy"`, xem `lazy-below-fold`) càng phải có kích thước: tải muộn thì nhảy đúng lúc người dùng đang đọc.
- Nhúng ngoài (video YouTube, bản đồ, iframe quảng cáo) cũng giữ chỗ bằng `aspect-ratio` hoặc chiều cao tối thiểu.

## Vì sao
Ảnh tải xong sau chữ mà không có chỗ dành sẵn sẽ đẩy chữ và nút xuống, người dùng đọc mất dòng hoặc bấm nhầm. web.dev khuyên luôn khai `width` và `height` cho ảnh và video để trình duyệt dành đúng chỗ trong lúc tải, và đặt mục tiêu điểm dịch chuyển bố cục (CLS) từ 0,1 trở xuống. MDN ghi rõ: có hai thuộc tính này, trình duyệt tính được tỉ lệ khung trước khi ảnh về.

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS cấp tốc" hiện chữ và nút "Duyệt bài" trước. Hơn một giây sau ảnh bìa về, chèn vào giữa, đẩy đoạn mô tả và nút xuống cả trăm pixel. Bấm "Tải lại ảnh" để xem lại cú nhảy.
**Đúng:** Cùng thẻ, khung ảnh có sẵn đúng tỉ lệ, nền xám trong lúc chờ. Ảnh về thì lấp vào khung; chữ và nút "Duyệt bài" đứng yên từ đầu.
**Tại sao khác:** Trình duyệt biết trước ảnh chiếm bao nhiêu chỗ nên bố cục cuối cùng có ngay từ lần vẽ đầu. Thứ người dùng đang nhìn hay sắp bấm không bị dời đi.

## Ngoại lệ
- Icon và ảnh nhỏ trong dòng chữ có kích thước cố định bằng CSS (ví dụ 16×16) thì không cần thêm thuộc tính, miễn chỗ đã cố định trước khi tải.
- Ảnh nền bằng CSS (`background-image`) không đẩy bố cục, vì khối chứa đã có kích thước riêng.

## Cách kiểm
- Mở DevTools → Network, chọn mạng chậm, tải lại trang: chữ và nút không dịch chuyển khi từng ảnh hiện ra.
- Tìm trong mã mọi `<img` và `<video`: mỗi cái có `width` và `height`, hoặc nằm trong khung có `aspect-ratio`.
- Chạy Lighthouse hoặc xem Performance → Layout shifts: CLS từ 0,1 trở xuống, không có dịch chuyển nào do ảnh.
- Thử ảnh người dùng tải lên có tỉ lệ lạ (rất dọc, rất ngang): khung vẫn giữ nguyên tỉ lệ đã đặt.
