---
id: allow-zoom
name_vi: Không chặn phóng to trang
rule: "Thẻ meta viewport không được chặn phóng to: không user-scalable=no, không maximum-scale nhỏ hơn 2 (kể cả maximum-scale=1). Dùng width=device-width, initial-scale=1 là đủ."
short: "Meta viewport không có `user-scalable=no` hay `maximum-scale` dưới 2; chỉ cần `width=device-width, initial-scale=1`."
group: mobile
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [page]
interaction: tap
related: [reflow-320, mobile-input-16px, gesture-has-alternative, contrast-aa, readable-line-length]
autoplay:
  - [wait, 600]
  - [click, "[data-pinch]"]
  - [wait, 2000]
  - [click, "[data-pinch]"]
  - [wait, 600]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "W3C ACT Rule — Meta viewport allows for zoom (b4f0c3)", url: "https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/" }
  - { title: "WCAG 2.2 Understanding 1.4.4 Resize Text (AA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html" }
  - { title: "MDN — Viewport meta element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element" }
---
## Quy tắc
- Thẻ viewport chuẩn: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Không dùng `user-scalable=no` (hay `user-scalable=0`).
- Không đặt `maximum-scale` nhỏ hơn 2. `maximum-scale=1` để chống tự phóng to khi chạm vào ô nhập là sai: sửa bằng cỡ chữ ô nhập theo `mobile-input-16px`.
- Không chặn cử chỉ chụm bằng JavaScript (`touch-action: none` trên cả trang, bắt `gesturestart` rồi `preventDefault`).
- Vùng cần cử chỉ riêng (bản đồ, trình xem ảnh) chỉ chặn trong vùng đó, và vẫn có nút +/− theo `gesture-has-alternative`.

## Vì sao
Người thị lực kém chụm để phóng to mới đọc được chữ; chặn phóng to là khoá họ khỏi nội dung. WCAG 2.2 tiêu chí 1.4.4 (mức AA) yêu cầu chữ phóng được tới 200%, và quy tắc kiểm ACT của W3C đánh trượt mọi viewport có `user-scalable=no` hoặc `maximum-scale` dưới 2. MDN ghi WCAG cần tối thiểu 2×, còn cách làm tốt là cho phóng tới 5×.

## Sai và đúng
**Sai:** Trang "Lịch đăng tuần này" trên điện thoại khai `user-scalable=no, maximum-scale=1`. Chụm để phóng to: chữ vẫn nhỏ như cũ, cạnh máy hiện "Không phóng to được".
**Đúng:** Cùng trang, khai `width=device-width, initial-scale=1`. Chụm để phóng to: chữ và lịch to gấp đôi, đọc rõ từng giờ đăng.
**Tại sao khác:** Người dùng tự chọn cỡ chữ mình đọc được, trang không quyết thay họ. Nút "Chụm" trong demo mô phỏng cử chỉ hai ngón trên điện thoại.

## Ngoại lệ
- Không có ngoại lệ cho cả trang. Trò chơi hay bản đồ toàn màn chỉ chặn cử chỉ trong vùng canvas, không chặn qua thẻ viewport.

## Cách kiểm
- Xem `<head>`: thẻ viewport không có `user-scalable=no` và không có `maximum-scale` dưới 2.
- Tìm `gesturestart`, `touch-action: none` trên `html`, `body`: không có.
- Mở trang trên điện thoại thật, chụm hai ngón: trang phóng to được ít nhất gấp đôi.
- Chạy kiểm tra trợ năng tự động (axe, Lighthouse): không có lỗi "meta viewport chặn phóng to".
