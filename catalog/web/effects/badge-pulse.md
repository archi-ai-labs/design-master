---
id: badge-pulse
name: Badge pulse
name_vi: Nhịp lan quanh badge
category: attention
purpose: [attention, status]
components: [badge, navigation]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Chỉ khi có sự kiện cần xử lý (mention, yêu cầu duyệt), pulse 2-3 nhịp rồi dừng. Không pulse cho bộ đếm chưa đọc thường trực." }
  marketing: { fit: avoid, note: "Nút CTA nhấp nháy liên tục là chiêu tạo khẩn cấp giả, đọc ra ngay là rẻ tiền. Dùng phân cấp thị giác thay vì nhịp." }
  ecommerce: { fit: restrained, note: "Hợp cho chấm LIVE của phiên livestream bán hàng (trạng thái đang diễn ra). Không pulse badge giảm giá hay giỏ hàng." }
  fintech: { fit: restrained, note: "Chỉ cho việc bắt buộc làm (KYC sắp hết hạn, giao dịch chờ xác nhận). Tuyệt đối không pulse cạnh số dư hay giá." }
params:
  duration: "Mỗi nhịp dur.xl (700ms), nghỉ dur.lg (400ms). Tối đa 3 nhịp (~3s). Đổi số: spring.snappy"
  easing: "ease.enter cho vòng lan (nhanh rồi chậm như gợn sóng); spring.snappy cho số"
  other: "Vòng: scale 1 → 2.2, opacity 0.5 → 0. Chỉ transform/opacity, không animate boxShadow"
reduced_motion: "Bỏ hẳn vòng lan và pop số. Badge vẫn hiện số tĩnh, có thể đổi màu đậm hơn để báo mức khẩn."
interaction: auto
related: [nudge-wiggle, row-highlight-flash, toast-stack, attention-is-warm, red-means-danger, motion-has-purpose-and-respects-reduced, attention-budget]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "NN/g — Indicators, Validations, and Notifications", url: "https://www.nngroup.com/articles/indicators-validations-notifications/" }
  - { title: "Motion — useReducedMotion", url: "https://motion.dev/docs/react-use-reduced-motion" }
---

## Là gì
Một vòng cùng màu badge phình ra rồi mờ dần phía sau badge, lặp vài nhịp. Báo "có thứ mới, nhìn vào đây" mà không che nội dung.

Màu của badge và vòng lan do rule `attention-is-warm` quyết: việc chờ mình xử lý (mention, yêu cầu duyệt) là cam, không phải đỏ (`red-means-danger`). Hiệu ứng này chỉ lo nhịp, thời lượng và bản giảm chuyển động.

## So với bản thuần
**Bản thuần:** Số trên badge đổi tức thì (3 → 4). Nếu người dùng đang nhìn chỗ khác, họ không biết số đã đổi. Badge tĩnh trông giống hệt badge của 2 giờ trước.

**Có hiệu ứng:** Khi số tăng, badge nảy nhẹ và vòng lan ra 3 nhịp. Mắt bị kéo về góc màn hình dù đang đọc nội dung ở giữa.

**Tại sao khác:**
- *Thị giác ngoại vi nhạy với chuyển động:* vùng nhìn ngoại vi kém phân biệt màu và chữ, nhưng rất nhạy với vật đang động. Số đổi tĩnh nằm ngoài điểm nhìn → không ai thấy (change blindness). Một vòng lan thì có.
- *Phân biệt "mới" và "cũ":* badge tĩnh mang số chưa đọc tích luỹ; nhịp pulse đánh dấu đúng thời điểm có sự kiện mới.
- *Chi phí:* chuyển động lặp lại ở ngoại vi không thể lờ đi. Đó là điểm mạnh trong 3 giây và là nhiễu nếu kéo dài. Pulse vô hạn làm người dùng khó tập trung, nhất là người có ADHD; và vi phạm WCAG 2.2.2 nếu chạy quá 5s mà không có nút dừng.

**Khi bản thuần tốt hơn:** Badge đếm thường trực (12 email chưa đọc), mọi badge trong danh sách/bảng, và mọi lúc có hơn 1 badge trên màn hình. Hai thứ cùng pulse là tranh nhau chú ý, cả hai đều mất giá trị.

## Khi dùng / khi tránh
- **Dùng:** sự kiện mới cần phản ứng (mention, yêu cầu duyệt), chấm trạng thái LIVE, hướng dẫn onboarding 1 lần.
- **Tránh:** pulse vô hạn; pulse trên CTA để ép bấm; pulse trên số tiền/giá; nhiều phần tử pulse cùng lúc.

## Thông số
- Tối đa 2-3 nhịp rồi dừng (`repeat: PULSES - 1`). Tổng < 5s thì không cần nút dừng theo WCAG 2.2.2.
- Nếu thật cần lặp liên tục (chấm LIVE): nhịp chậm (≥1.5s/chu kỳ), biên độ nhỏ (scale ≤1.6), có cách tắt/ẩn, và **bắt buộc** `useReducedMotion()`.
- Vòng: scale 1 → 2.2, opacity 0.5 → 0. Animate opacity/scale của 1 lớp riêng, không animate `boxShadow` (repaint mỗi frame).
- `key={count}` trên vòng để mỗi sự kiện mới chạy lại pulse từ đầu.

## Lỗi thường gặp
- `repeat: Infinity` không có điều kiện dừng → badge "thở" cả ngày, người dùng học cách lờ đi (banner blindness).
- Animate `boxShadow` để tạo vòng: tốn paint, giật trên mobile.
- Nhấp nháy nhanh (>3 lần/giây) dễ chạm ngưỡng WCAG 2.3.1 về chớp sáng.
- Badge hoặc vòng lan màu đỏ cho việc chờ xử lý: đỏ chỉ dành cho lỗi và xoá. Dùng cam, kèm số hoặc nhãn để không phụ thuộc màu.
- Pulse mà không cập nhật nhãn cho screen reader: `aria-label` của nút phải chứa số mới.

## Ghi chú nền tảng
- **iOS:** badge của hệ thống không pulse. Trong app, ưu tiên haptic nhẹ + đổi số; pulse chỉ cho trạng thái LIVE.
- **Android:** Material badge tĩnh. Thông báo mới nên đi kèm notification/snackbar thay vì pulse.
- **Web:** khi tab ở nền, animation vẫn tốn pin; dừng pulse khi `document.hidden`.
