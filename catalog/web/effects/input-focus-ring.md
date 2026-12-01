---
id: input-focus-ring
name: Input focus ring
name_vi: Vòng focus cho ô nhập
category: feedback
purpose: [feedback, attention]
components: [input]
platforms: [web-desktop, web-mobile]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Form dày, điều hướng bằng Tab nhiều. Vòng 2px accent, xong trong 100ms. Không để animation làm trễ việc thấy ô đang focus." }
  marketing: { fit: recommended, note: "Form đăng ký/liên hệ ngắn. Có thể dùng màu brand cho vòng, nhưng giữ tương phản ≥3:1 với nền." }
  ecommerce: { fit: recommended, note: "Checkout, ô tìm kiếm. Vòng rõ giúp người dùng mobile biết ô nào đang nhận bàn phím ảo." }
  fintech: { fit: recommended, note: "Ô số tiền, số tài khoản: vòng focus rõ giảm nhập nhầm ô. Không dùng màu đỏ/xanh lá cho vòng focus vì trùng nghĩa lỗi/thành công." }
params:
  duration: "dur.xs (100ms) cả vào và ra"
  easing: "Vào ease.enter, ra ease.exit"
  other: "Vòng 2px, lệch 3px ngoài viền; scale 1.04 → 1; opacity 0 → 1; lớp riêng, không animate box-shadow/outline-width"
reduced_motion: "Bỏ scale, giữ opacity (hoặc bật tức thì). Vòng focus phải luôn hiện, chỉ bỏ phần chuyển động."
interaction: focus
related: [validation-shake, press-scale]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.4.7 Focus Visible", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html" }
  - { title: "WCAG 2.2 — Understanding 2.4.13 Focus Appearance", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html" }
  - { title: "MDN — :focus-visible", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible" }
---

## Là gì
Khi ô nhập nhận focus, một vòng accent 2px bao quanh ô "siết" từ hơi rộng về đúng viền và hiện rõ trong 100ms. Mất focus thì mờ đi.

## So với bản thuần
**Bản thuần:** Vòng focus bật lên tức thì. Về chức năng như nhau: đây là hiệu ứng mà bản thuần đã đạt ~90% giá trị. Bản thuần *tệ* là bản không có vòng focus (`outline: none` mà không thay thế), chứ không phải bản không animate.

**Có hiệu ứng:** Vòng co nhẹ từ 104% về 100% khi hiện. Chuyển động nhỏ ở mép ô làm mắt bắt được ô vừa nhận focus, nhất là khi Tab qua form dài.

**Tại sao khác:**
- *Phát hiện thay đổi:* một viền 2px đổi màu ở cuối form dài dễ bị bỏ qua (change blindness). Chuyển động scale nhỏ là tín hiệu ngoại vi, giúp tìm ô đang focus nhanh hơn khi dùng bàn phím.
- *Phản hồi <100ms:* vòng phải hiện xong trong ngưỡng nhân quả. Animation dài hơn (300ms+) làm người gõ nhanh thấy focus "trễ", phản tác dụng.
- *Liên tục:* thu từ ngoài vào cho cảm giác vòng "khoá" vào ô, không phải một viền mới chớp lên.

**Khi bản thuần tốt hơn:** Khi chế độ forced-colors/high-contrast bật (vòng custom có thể mất, cần `outline` thật). Khi người dùng Tab rất nhanh qua nhiều ô: mỗi ô chạy animation là thừa, nhưng 100ms đủ ngắn để không thành vấn đề. Nếu đội không có thời gian, outline tĩnh đúng chuẩn tốt hơn vòng animate làm sai.

## Khi dùng / khi tránh
- **Dùng:** mọi ô nhập, select, textarea tự style. Cũng áp được cho nút khi `:focus-visible`.
- **Tránh:** animate độ dày outline hoặc `box-shadow` (repaint); vòng chỉ hiện khi hover; vòng có màu trùng nghĩa trạng thái (đỏ = lỗi). Không bỏ vòng khi click chuột với ô nhập: ô nhập luôn cần chỉ báo focus.

## Thông số
- `dur.xs` (100ms). Vào `ease.enter`, ra `ease.exit`.
- Scale 1.04 → 1. Lớn hơn 1.08 thấy rõ là "bay vào".
- Vòng 2px, lệch 2–3px ngoài viền, tương phản ≥3:1 với nền (WCAG 2.4.13 khuyến nghị vùng focus ≥ chu vi 2px).
- Dùng lớp riêng (absolute) hoặc `outline` + `outline-offset` tĩnh và chỉ fade lớp phủ.

## Lỗi thường gặp
- `outline: none` để ẩn vòng mặc định nhưng không thay bằng gì khi focus bằng bàn phím: vi phạm WCAG 2.4.7.
- Vòng là `box-shadow` animate từ 0 đến 4px: giật trên máy yếu.
- Vòng nằm trong container `overflow: hidden` bị cắt mất nửa.
- Dùng `:focus` cho nút → vòng hiện cả khi click chuột, người dùng tưởng lỗi. Với nút, dùng `:focus-visible`.

## Ghi chú nền tảng
- **Web desktop:** nơi vòng focus quan trọng nhất (bàn phím). Dùng `:focus-visible` cho nút, `:focus` cho ô nhập.
- **Web mobile:** bàn phím ảo che màn hình; vòng rõ giúp biết ô nào đang nhận ký tự.
- **iOS / Android native:** không dùng vòng; hệ thống có con trỏ nhấp nháy và đổi màu gạch chân/viền (Material outlined text field). Dùng component hệ thống.
