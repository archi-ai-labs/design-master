---
title: Hồ sơ chuyển động theo loại hệ thống
order: 3
---

# Hồ sơ chuyển động theo loại hệ thống

Mỗi hệ thống map với một `personality` trong `tokens.ts`. Ma trận chi tiết từng hiệu ứng × hệ thống nằm ở tab **Ma trận** trong gallery (sinh từ frontmatter, không viết tay).

## SaaS / dashboard / admin → `precise`

- **Người dùng:** làm việc nhiều giờ, lặp thao tác, cần tốc độ và độ tin cậy.
- **Chuyển động phục vụ:** feedback, continuity (thêm/xoá/sắp xếp không mất dấu), status, comprehension (số liệu đổi).
- **Thông số:** feedback 100ms, bề mặt 150–240ms, chuyển trang ≤ 300ms; `ease.productive`; spring `snappy` (bounce 0); dịch chuyển ≤ 8px.
- **Nên có:** press-scale, input-focus-ring, toast-stack, popover-origin-scale, list-add-remove, filter-layout-shift, tab-indicator-shared, skeleton-shimmer, row-highlight-flash, bar-morph-update.
- **Tránh:** scroll-reveal, parallax, kinetic text, cursor effects, confetti, mọi thứ bắt chờ trước khi đọc dữ liệu.
- **Kiểm tra nhanh:** power user dùng bàn phím có bị chậm lại không? Nếu có, rút ngắn hoặc bỏ.

## Landing / marketing / portfolio → `expressive`

- **Người dùng:** lướt, đánh giá trong vài giây, cần bị thuyết phục và nhớ thương hiệu.
- **Chuyển động phục vụ:** hierarchy (dẫn mắt theo câu chuyện), delight, orientation trong trang dài.
- **Thông số:** 400–700ms cho hero, khoảng cách 16–32px, `ease.expressive`, stagger theo dòng ~0.08–0.1s.
- **Nên có:** text-mask-reveal (hero), scroll-reveal *ở vài điểm*, sticky-scrollytelling, parallax-layers (1 chỗ), svg-path-draw, marquee-loop (logo khách hàng).
- **Cẩn thận:** scrolljacking, nội dung above-the-fold bị ẩn chờ animation (hại LCP cảm nhận), mobile bị tràn ngang.
- **Chữ ký:** đây là nơi chữ ký thương hiệu được thể hiện đầy đủ nhất. Phải đồng bộ với app thật, không chỉ landing đẹp còn app nhạt.

## E-commerce / app tiêu dùng → `tactile`

- **Người dùng:** mobile, một tay, quyết định nhanh, dễ phân tâm.
- **Chuyển động phục vụ:** feedback xúc giác (thay hover), continuity (ảnh sản phẩm → chi tiết), status (giỏ hàng, thanh toán), delight có kiểm soát.
- **Thông số:** spring `smooth`, bounce ≤ 0.2 ở khoảnh khắc vui; bề mặt 240–400ms; gesture bám ngón tay 1:1.
- **Nên có:** press-scale, card-expand-shared, bottom-sheet-drag, like-burst (yêu thích), optimistic-update (thêm giỏ), swipe-actions, carousel-snap-drag, celebration-confetti (đặt hàng thành công, hiếm).
- **Tránh:** hiệu ứng chặn luồng thanh toán; reveal trên lưới sản phẩm; animation làm nhảy giá.

## Fintech / ngân hàng / thanh toán → `precise` (nghiêm hơn SaaS)

- **Người dùng:** lo lắng, cần tin tưởng. Mọi thứ "vui" có thể đọc thành "không nghiêm túc với tiền của tôi".
- **Chuyển động phục vụ:** feedback chắc chắn, status rõ ràng (giao dịch đang xử lý / thành công / thất bại), continuity.
- **Thông số:** như SaaS, **không nảy**. Success state rõ nhưng tiết chế (check vẽ ra 400ms, không confetti).
- **Nên có:** press-scale, button-state-morph (loading → success), progress-indicator xác định, validation-shake *nhẹ*, bottom-sheet-drag cho xác nhận.
- **Không bao giờ:** number ticker cho số dư hoặc số tiền giao dịch (số trung gian sai trong vài trăm ms), optimistic-update cho chuyển tiền, animation trang trí trên màn hình nhập số tiền.

## Ma trận tóm tắt cường độ

| | SaaS | Marketing | E-commerce | Fintech |
|---|---|---|---|---|
| Personality | precise | expressive | tactile | precise |
| Feedback | 100ms | 150ms | 100ms + spring | 100ms |
| Bề mặt | 150–240ms | 240–400ms | 240–400ms | 150–240ms |
| Trang | ≤300ms | 400–700ms | ≤400ms | ≤300ms |
| Bounce | 0 | ≤0.2 | ≤0.2 (khoảnh khắc vui) | 0 |
| Hiệu ứng expressive / màn hình | 0 | 1–2 | ≤1 | 0 |
| Scroll-driven | không | có, có chủ đích | hạn chế | không (trừ trang marketing) |
