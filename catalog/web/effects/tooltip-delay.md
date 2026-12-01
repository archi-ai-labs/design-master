---
id: tooltip-delay
name: Tooltip delay
name_vi: Tooltip có độ trễ ý định
category: overlay
purpose: [feedback, hierarchy]
components: [popover, button]
platforms: [web-desktop]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Toolbar icon dày đặc là nơi tooltip quan trọng nhất. Delay 500ms lần đầu, bỏ delay khi lướt sang nút kế bên." }
  marketing: { fit: restrained, note: "Landing ít icon không nhãn. Nếu nội dung quan trọng, viết thành chữ trên trang thay vì giấu trong tooltip." }
  ecommerce: { fit: restrained, note: "Phần lớn traffic là mobile, không có hover. Chỉ dùng cho icon phụ trên desktop; thông tin giá/ship không để trong tooltip." }
  fintech: { fit: recommended, note: "Giải thích thuật ngữ (APR, phí) và icon trên dashboard. Không fade chậm: thông tin phải hiện rõ ngay sau delay." }
params:
  duration: "Delay ý định 500ms (hằng số riêng, không phải token). Hiện dur.sm (150ms); ẩn dur.xs (100ms)"
  easing: "Hiện ease.enter; ẩn ease.exit"
  other: "y 4px (distance.nudge) + opacity. Skip-delay 300ms: vừa đóng tooltip mà sang nút kế thì hiện ngay. Focus bàn phím hiện ngay, Esc đóng"
reduced_motion: "Bỏ y, giữ opacity. Delay giữ nguyên: đó là logic chống hiện nhầm, không phải chuyển động."
interaction: hover
related: [popover-origin-scale, hover-lift, disabled-explains-why, submit-after-required, truncate-with-full-text, relative-time-with-exact]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Tooltip Guidelines", url: "https://www.nngroup.com/articles/tooltip-guidelines/" }
  - { title: "WCAG 2.2 — 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" }
  - { title: "WAI-ARIA APG — Tooltip pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/" }
---

## Là gì
Tooltip chỉ hiện khi con trỏ *dừng* trên một phần tử khoảng 500ms, rồi fade vào và trồi nhẹ 4px. Khi người dùng đã thấy một tooltip và lướt sang nút kế bên, tooltip tiếp theo hiện ngay không chờ. Ẩn rất nhanh.

## So với bản thuần
**Bản thuần:** Tooltip bật ra ngay khi con trỏ chạm vào nút, tắt ngay khi rời. Rê chuột ngang qua toolbar để tới chỗ khác, một loạt tooltip nhấp nháy liên tiếp và che nội dung.

**Có hiệu ứng:** Lướt ngang qua thì không có gì hiện. Dừng lại trên một nút thì sau nửa giây tooltip hiện lên mềm. Đã "đang đọc" tooltip thì lướt sang nút bên cạnh thấy ngay nhãn tiếp theo.

**Tại sao khác:**
- *Phân biệt ý định:* con trỏ đi ngang qua và con trỏ dừng lại là hai hành vi khác nhau. Delay lọc ra "đi ngang", nên tooltip chỉ hiện khi người dùng thật sự thắc mắc.
- *Chi phí nhận thức:* mỗi lần nhấp nháy ở vùng mắt đang nhìn là một lần bị kéo chú ý. Bản thuần tạo ra hàng loạt lần như vậy không ai yêu cầu.
- *Skip-delay:* khi người dùng đã chuyển sang chế độ "khám phá toolbar", bắt chờ 500ms cho mỗi nút là ma sát. Chế độ ấm (warm) giữ lợi ích của cả hai.
- *Fade nhẹ thay vì bật:* chuyển 150ms làm tooltip trông như một lớp phụ, không phải một phần layout vừa thay đổi.

**Khi bản thuần tốt hơn:** Tooltip trên focus bàn phím: người dùng đã chủ động di chuyển tới đó, delay chỉ làm chậm. Biểu đồ dữ liệu (hover vào điểm để đọc giá trị): người dùng đang dò từng điểm, phải hiện tức thì và đi theo con trỏ. Bong bóng giải thích của điều khiển đang khoá (xem ngoại lệ ở "Khi dùng / khi tránh").

## Khi dùng / khi tránh
- **Dùng:** nút chỉ có icon, chữ bị cắt (truncate), giải thích ngắn một thuật ngữ.
- **Tránh:** thông tin bắt buộc để hoàn thành tác vụ; nội dung tương tác (link, nút) bên trong tooltip — dùng popover; thiết bị cảm ứng (không có hover).
- **Ngoại lệ, không delay:** bong bóng giải thích vì sao một điều khiển đang khoá (rule `disabled-explains-why`, `submit-after-required`). Bong bóng này hiện ngay khi hover **và** khi focus, không chờ 500ms, vì người dùng đang hỏi "sao không bấm được". Trên màn cảm ứng, chạm vào điều khiển đang khoá thì mở bong bóng. Nội dung, `role`, Esc và WCAG 1.4.13 theo rule đó; hiệu ứng chỉ giữ phần hiện/ẩn (opacity + y, `dur.sm` / `dur.xs`).

## Thông số
- Delay mở 400–700ms (demo 500ms). Không có token cho delay: đặt hằng số có tên, ghi chú lý do.
- Skip-delay ~300ms sau khi đóng tooltip trước.
- Hiện: opacity + y `distance.nudge` (4px), dur.sm, ease.enter. Ẩn: chỉ opacity, dur.xs, ease.exit.
- Focus bàn phím: hiện ngay. Esc: đóng (WCAG 1.4.13: dismissible). Huỷ timer khi unmount.

## Lỗi thường gặp
- Delay cả khi ẩn → tooltip đọng lại che nút bên cạnh người dùng đang muốn bấm.
- Không có skip-delay → quét toolbar 6 nút mất 3 giây chờ.
- Dùng `transition.delay` của Motion thay cho hover intent: tooltip vẫn mount và bắt đầu animation dù con trỏ đã đi ngang qua.
- Tooltip `pointer-events` chặn con trỏ, gây vòng lặp hover/rời liên tục.

## Ghi chú nền tảng
- **Web desktop:** đây là nền tảng chính của tooltip. Delay ~500ms tương đương thói quen của nhiều hệ điều hành desktop.
- **Web mobile / iOS / Android:** không có hover. Long-press để hiện nhãn (Android) hoặc đổi sang nhãn chữ thật / popover bấm mở.
