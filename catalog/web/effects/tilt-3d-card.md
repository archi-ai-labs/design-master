---
id: tilt-3d-card
name: 3D tilt card
name_vi: Card nghiêng 3D theo con trỏ
category: brand
purpose: [delight]
components: [card, image]
platforms: [web-desktop]
intensity: expressive
cost: medium
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Card dữ liệu nghiêng làm chữ và số méo phối cảnh, khó đọc. Không mang thông tin gì cho công việc." }
  marketing: { fit: restrained, note: "Trưng bày 1 vật có tính vật thể: thẻ thành viên, vé sự kiện, bìa sản phẩm. Một chỗ trên trang, không áp cho lưới card." }
  ecommerce: { fit: restrained, note: "Ảnh hero của sản phẩm sưu tầm/thẻ quà tặng trên desktop. Không áp cho lưới sản phẩm: card nghiêng khi rê chuột qua là nhiễu." }
  fintech: { fit: avoid, note: "Trong app thì không. Trang marketing của thẻ (card issuer) là ngoại lệ duy nhất hợp lý, và vẫn nên nghiêng nhẹ ≤6°." }
params:
  duration: "useSpring spring.smooth (~350ms, bounce 0.1); về phẳng cùng spring khi rời"
  easing: "spring.smooth"
  other: "Nghiêng tối đa 8° (rotateX/rotateY); perspective 800px trên wrapper; chỉ pointerType mouse"
reduced_motion: "Tắt nghiêng: card đứng phẳng. Hover có thể dùng hover-lift (dịch y nhỏ) hoặc chỉ đổi bóng."
interaction: hover
related: [hover-lift, magnetic-button, cursor-follower, parallax-layers]
status: approved
review_note: ""
sources:
  - { title: "Motion — useTransform", url: "https://motion.dev/docs/react-use-transform" }
  - { title: "MDN — perspective", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/perspective" }
  - { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Card xoay quanh trục X/Y theo vị trí con trỏ, như một tấm thẻ được cầm và nghiêng dưới ánh sáng. Rời chuột thì card trở về phẳng.

## So với bản thuần
**Bản thuần:** Card phẳng, đứng yên. Thông tin đọc được ngay, không méo.

**Có hiệu ứng:** Card nghiêng về phía con trỏ, có chiều sâu. Một tấm thẻ trông như vật thật có thể cầm.

**Tại sao khác:**
- *Gợi vật thể:* phối cảnh 3D và phản ứng với tay làm não xếp card vào nhóm "vật" chứ không phải "hình". Hợp khi sản phẩm chính là một vật (thẻ, vé, bìa).
- *Đánh đổi khả năng đọc:* chữ trên mặt phẳng nghiêng bị co giãn phối cảnh. 8° đã đủ làm số dài khó đọc hơn; 15° là không đọc được.
- *Chuyển động liên tục theo tay:* mọi lần lướt chuột qua đều kéo theo xoay. Xoay là dạng chuyển động dễ gây khó chịu tiền đình nhất.
- *Dấu hiệu "AI slop":* tilt card là hiệu ứng template phổ biến của landing sinh tự động, nhất là trên lưới tính năng. Áp cho card chứa chữ thường mà không có lý do vật thể, nó chỉ thêm nhiễu.

**Khi bản thuần tốt hơn:** Card chứa thông tin cần đọc (giá, số liệu, mô tả), lưới nhiều card, mọi app, và mọi thiết bị cảm ứng, nơi hiệu ứng không tồn tại.

## Khi dùng / khi tránh
- **Dùng:** 1 vật trưng bày duy nhất trên trang: thẻ thành viên, thẻ ngân hàng ở trang giới thiệu, vé, bìa album/sách.
- **Tránh:** lưới card tính năng; card có form/nút bên trong (mục tiêu bấm xoay theo); nghiêng >12°; dùng gyroscope trên mobile (cần quyền, tốn pin, gây chóng mặt khi cầm đi bộ).

## Thông số
- Tối đa 6-8°. `perspective` 600-1000px trên wrapper; nhỏ hơn méo mạnh.
- Đo con trỏ trên wrapper **đứng yên**: rect của card đang xoay thay đổi liên tục và gây rung.
- Chuẩn hoá vị trí 0..1, map bằng `useTransform` sang góc, rồi `useSpring` để mượt và về phẳng khi rời.
- Chỉ `pointerType === "mouse"`. **Không tồn tại trên touch.** Bàn phím focus không kích hoạt nghiêng.
- Lớp "glare" (ánh sáng) nếu có: animate opacity/transform của gradient, không animate `filter`.

## Lỗi thường gặp
- Đặt `perspective` trên chính phần tử xoay thay vì cha: hiệu ứng 3D không đúng hoặc không có.
- Chữ bị mờ khi xoay do rasterization; thêm `will-change: transform` có chừng mực, kiểm trên Safari.
- Chiều xoay ngược trực giác (con trỏ ở trên mà mép dưới lùi ra).
- Quên reset khi `pointerleave`: card kẹt ở góc nghiêng.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất áp dụng hợp lý.
- **iOS / Android / web mobile:** không có hover; không thay bằng gyroscope. iOS có parallax hệ thống cho icon; app tự làm thường bị coi là thừa.
