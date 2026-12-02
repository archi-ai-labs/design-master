---
id: safe-area-insets
name_vi: Thanh và nút cố định tránh tai thỏ, thanh home
rule: "Trang dùng viewport-fit=cover thì mọi thứ dính mép màn hình (header, thanh dưới, nút nổi, toast) cộng thêm env(safe-area-inset-*) vào padding hoặc vị trí, để tai thỏ, góc bo và thanh home không che chữ hay nút."
short: "Trang `viewport-fit=cover` thì mọi thứ dính mép màn hình cộng `env(safe-area-inset-*)` vào padding hoặc vị trí."
group: mobile
kind: guideline
strength: should
origin: proposed
components: [navigation, button, toast, sheet]
interaction: static
related: [thumb-zone-actions, touch-target-size, consistent-placement, overscroll-contain]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — env()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env" }
  - { title: "MDN — Viewport meta element (viewport-fit)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element" }
  - { title: "WebKit — Designing Websites for iPhone X", url: "https://webkit.org/blog/7929/designing-websites-for-iphone-x/" }
---
## Quy tắc
- Áp khi trang tràn kín màn hình bằng `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. MDN khuyên rõ: dùng `cover` thì phải dùng biến safe area.
- Header dính trên: `padding-top: calc(12px + env(safe-area-inset-top))`.
- Thanh dưới cố định, nút nổi, toast ở đáy: cộng `env(safe-area-inset-bottom)` vào `padding-bottom` hoặc `bottom`. Phần chừa chỗ cho nội dung cuối trang theo `thumb-zone-actions`.
- Thanh, nút, drawer dính mép trái phải: cộng `env(safe-area-inset-left)` / `env(safe-area-inset-right)`, cần khi xoay ngang.
- Nền của thanh vẫn tràn tới mép màn; chỉ chữ và nút lùi vào vùng an toàn.
- Luôn cộng, không thay: giữ khoảng đệm thường của thanh rồi cộng thêm inset, vì trên máy tính inset bằng 0.

## Vì sao
Màn hình có tai thỏ, góc bo và thanh home thì chữ và nút dính sát mép bị che hoặc khó chạm, dù trên máy giả lập vuông vức trông vẫn đẹp. MDN định nghĩa `safe-area-inset-*` là khoảng cách từ mép màn tới vùng chắc chắn không bị hình dạng màn hình cắt, bằng 0 khi màn hình là hình chữ nhật. WebKit lấy đúng thanh điều hướng dưới làm ví dụ: không lùi vào thì "rất khó dùng".

## Sai và đúng
**Sai:** Trang "Lịch đăng" tràn kín iPhone. Chữ "Lịch đăng" ở header nằm sát mép trên, bị tai thỏ che một phần. Nút "＋ Tạo bài" ở thanh dưới đè lên thanh home của máy.
**Đúng:** Cùng trang. Nền header và thanh dưới vẫn tràn tới mép, nhưng chữ "Lịch đăng" lùi xuống dưới tai thỏ và nút "＋ Tạo bài" nằm trên thanh home. Viền chấm cho thấy phần đệm `env(safe-area-inset-*)` được cộng thêm.
**Tại sao khác:** Chữ đọc trọn, nút bấm được mà không vướng cử chỉ vuốt về màn hình chính. Viền chấm chỉ để minh hoạ.

## Ngoại lệ
- Trang không đặt `viewport-fit=cover`: Safari tự chừa vùng an toàn, không cần cộng inset.
- Nội dung cuộn thường (đoạn văn, danh sách giữa trang) không cần inset trên, dưới; chỉ thứ dính mép mới cần.

## Cách kiểm
- Tìm `viewport-fit=cover` trong `<head>`; nếu có, kiểm tiếp các bước dưới.
- Tìm mọi phần tử `position: fixed` hoặc `sticky` dính mép: mỗi cái có `env(safe-area-inset-…)` ở cạnh dính mép.
- Mở trên iPhone có tai thỏ (hoặc Simulator): chữ header không bị che, nút ở thanh dưới không chạm thanh home.
- Xoay ngang máy: nút và chữ không bị tai thỏ che ở mép trái hay phải.
- Mở trên máy tính: thanh trông như cũ, không có khoảng trống thừa.
