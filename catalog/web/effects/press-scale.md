---
id: press-scale
name: Press scale
name_vi: Nhún khi nhấn
category: feedback
purpose: [feedback]
components: [button, card, toggle]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Scale rất nhẹ (0.98), chỉ cho nút chính và nút icon. Không áp cho cả dòng bảng." }
  marketing: { fit: recommended, note: "Dùng cho CTA. Có thể kết hợp hover-lift trên desktop." }
  ecommerce: { fit: recommended, note: "Rất quan trọng trên mobile: thay cho hover vốn không tồn tại khi chạm." }
  fintech: { fit: recommended, note: "Phản hồi chắc chắn cho nút xác nhận giao dịch, giảm bấm lặp. Không nảy." }
params:
  duration: "Nhấn: dur.xs (100ms). Thả: spring.snappy (~200ms, bounce 0)"
  easing: "spring.snappy"
  other: "scale 0.97 (nút nhỏ có thể 0.95; card lớn 0.98-0.99, vật càng to càng co ít)"
reduced_motion: "Giữ nguyên: scale nhỏ tại chỗ không gây khó chịu tiền đình. Có thể thay bằng đổi màu nền/độ đậm nếu muốn tuyệt đối."
interaction: tap
related: [hover-lift, button-state-morph]
status: approved
review_note: ""
sources:
  - { title: "Apple HIG — Feedback", url: "https://developer.apple.com/design/human-interface-guidelines/feedback" }
  - { title: "Material 3 — States: pressed", url: "https://m3.material.io/foundations/interaction/states/state-layers" }
  - { title: "Motion — Gestures (whileTap)", url: "https://motion.dev/docs/react-gestures" }
---

## Là gì
Phần tử co lại vài phần trăm ngay khi ngón tay/chuột nhấn xuống, rồi trở về khi thả. Mô phỏng một nút vật lý bị ấn.

## So với bản thuần
**Bản thuần:** Nút không đổi gì khi nhấn. Phản hồi duy nhất là kết quả xảy ra *sau* đó (chuyển trang, toast), thường chậm vài trăm ms vì gọi mạng.

**Có hiệu ứng:** Ngay khoảnh khắc chạm (<100ms), nút "lún" xuống. Người dùng biết hệ thống đã nhận lệnh trước cả khi có kết quả.

**Tại sao khác:**
- *Nhân quả trực tiếp:* não gắn hành động với phản ứng khi khoảng cách < ~100ms. Quá ngưỡng đó người dùng bắt đầu nghi "đã bấm chưa?" và bấm lại (double-submit).
- *Trên cảm ứng không có hover:* nhấn là tín hiệu tương tác duy nhất. Thiếu nó, giao diện mobile cảm giác "chết".
- *Spring khi thả* thay vì tween cố định: nếu người dùng nhấn–thả rất nhanh, spring tiếp tục từ vận tốc hiện tại nên không bị giật.

**Khi bản thuần tốt hơn:** Trong bảng dữ liệu dày hoặc danh sách dài: co cả dòng gây nhiễu thị giác, dùng state layer (đổi nền) thay thế.

## Khi dùng / khi tránh
- **Dùng:** nút chính, nút icon, card bấm được, chip, toggle trên mobile.
- **Tránh:** link chữ inline, dòng bảng, phần tử kéo được (xung đột với drag), phần tử rất lớn (co cả hero trông lạ).

## Thông số
- Scale tỉ lệ nghịch kích thước: nút 0.95–0.97, card 0.98–0.99.
- Nhấn phải nhanh (≤100ms) hơn thả, vì vào trạng thái nhấn là phản hồi, còn ra chỉ là hồi phục.
- Không bounce ở SaaS/fintech; app tiêu dùng có thể bounce ≤0.2.

## Lỗi thường gặp
- Scale quá sâu (0.85–0.9): trông như lỗi layout, không phải "ấn".
- Đặt `whileTap` lên cả container chứa nhiều nút: nhấn một nút làm co cả cụm.
- Dùng `transition` chậm cho trạng thái nhấn: cảm giác trễ, mất đúng lợi ích phản hồi tức thì.

## Ghi chú nền tảng
- **iOS:** native dùng highlight + scale nhẹ, nên kết hợp haptic `.light` cho hành động quan trọng.
- **Android:** Material dùng state layer + ripple. Có thể giữ ripple và bỏ scale nếu muốn đúng ngôn ngữ Material.
- **Web desktop:** đi cặp với `hover-lift` (nâng khi hover, ấn khi click) để có 3 trạng thái nhất quán.
