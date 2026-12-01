---
id: pull-to-refresh
name: Pull to refresh
name_vi: Kéo xuống để làm mới
category: state
purpose: [feedback, status]
components: [list, page]
platforms: [web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: low
systems:
  saas: { fit: avoid, note: "SaaS chủ yếu dùng trên desktop: không có cử chỉ kéo, dữ liệu nên tự cập nhật (polling/realtime) hoặc có nút làm mới. Chỉ cân nhắc ở app mobile companion." }
  marketing: { fit: avoid, note: "Nội dung tĩnh, không có gì để làm mới. Thêm cử chỉ này chỉ gây xung đột với cuộn trang và pull-to-refresh gốc của trình duyệt." }
  ecommerce: { fit: recommended, note: "Danh sách đơn hàng, thông báo, feed khuyến mãi trên mobile. Người dùng app tiêu dùng đã quen; luôn có thêm cách làm mới khác." }
  fintech: { fit: restrained, note: "Lịch sử giao dịch, số dư trên app mobile: hợp lý, nhưng hiện rõ Cập nhật lúc HH:mm sau khi làm mới. Không nảy, chỉ báo dứt khoát." }
params:
  duration: "Thả tay và về vị trí: spring.smooth (~350ms); vòng xoay khi tải dur.xl (700ms)/vòng"
  easing: "spring.smooth cho mọi chuyển động sau khi tay rời; ease.linear cho vòng xoay lặp"
  other: "Ngưỡng 48px (đo theo quãng danh sách đi, ≈96px tay kéo); giữ ở 40px khi tải; dragElastic bottom 0.5, top 0; dragConstraints {top:0,bottom:0}; mũi tên xoay 0→180° theo y"
reduced_motion: "Giữ cử chỉ kéo (do người dùng điều khiển, không tự chạy). Tắt vòng xoay lặp, dùng chữ Đang tải…; danh sách về chỗ không cần spring."
interaction: drag
related: [bottom-sheet-drag, skeleton-shimmer, list-add-remove, swipe-actions, gesture-has-alternative]
status: approved
review_note: ""
sources:
  - { title: "Android Developers — Add swipe-to-refresh to your app", url: "https://developer.android.com/develop/ui/views/touch-and-input/swipe/add-swipe-interface" }
  - { title: "Motion — Drag (dragConstraints, dragElastic)", url: "https://motion.dev/docs/react-drag" }
  - { title: "WCAG 2.2 — Understanding 2.5.1 Pointer Gestures", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html" }
---

## Là gì
Ở đầu danh sách, người dùng kéo xuống. Danh sách đi theo tay nhưng chậm hơn (lực cản), để lộ mũi tên xoay dần. Qua ngưỡng, nhãn đổi thành Thả để làm mới. Thả tay: danh sách dừng lơ lửng, chỉ báo xoay trong lúc tải, rồi trượt về chỗ với mục mới ở đầu.

## So với bản thuần
**Bản thuần:** (demo Plain) Không có cử chỉ, chỉ có nút ↻ Làm mới ở header. Bấm → nút đổi Đang tải… → danh sách đổi tức thì. Chức năng đủ, nhưng trên mobile, nút nằm ở đỉnh màn hình, xa ngón cái; và trong lúc tải danh sách không nói gì.

**Có hiệu ứng:** Ngón tay đang ở giữa danh sách, chỉ cần kéo xuống. Danh sách bám theo tay với lực cản, mũi tên cho biết còn bao xa tới ngưỡng, thả tay thì vật "bật" về bằng spring.

**Tại sao khác:**
- *Điều khiển trực tiếp:* vật đi theo tay (1:1 có lực cản) cho cảm giác cầm nắm. Người dùng không ra lệnh cho nút, mà kéo chính nội dung.
- *Phản hồi liên tục trước khi cam kết:* mũi tên xoay theo quãng kéo và nhãn Thả để làm mới cho biết thả lúc này sẽ xảy ra gì. Người dùng có thể đổi ý (kéo ngược lên) trước khi thả, vì ngưỡng nhìn thấy được.
- *Lực cản = ranh giới:* elastic 0.5 nói "đây là mép trên, đi tiếp là hành động đặc biệt", phân biệt với cuộn thường.
- *Spring khi thả:* chuyển động tiếp nối vận tốc tay; tween cố định sẽ giật ở khoảnh khắc buông.

**Khi bản thuần tốt hơn:** Desktop (không có kéo bằng chuột tự nhiên), dữ liệu realtime (đã tự cập nhật), danh sách chứa phần tử kéo được khác (xung đột cử chỉ), web mobile khi trình duyệt đã có pull-to-refresh gốc (hai cử chỉ chồng nhau). Với người dùng không thực hiện được cử chỉ: nút Làm mới **luôn phải có**.

## Khi dùng / khi tránh
- **Dùng:** feed, hộp thư, danh sách đơn hàng/giao dịch trên mobile, nơi dữ liệu đổi theo thời gian và người dùng chủ động kiểm tra.
- **Tránh:** desktop; nội dung tĩnh; form (kéo nhầm mất dữ liệu nhập); danh sách đang ở giữa (chỉ kích hoạt khi scrollTop = 0); thay thế hoàn toàn nút làm mới.

## Thông số
- `drag="y"`, `dragConstraints={{ top: 0, bottom: 0 }}`, `dragElastic={{ top: 0, bottom: 0.5 }}`, `dragMomentum={false}`.
- Ngưỡng ~48px quãng hiển thị (≈96px tay kéo với elastic 0.5); giữ ở 40px trong lúc tải. Màn hình thật cao hơn có thể dùng 64px.
- Thả và về chỗ: `spring.smooth`. Không dùng `spring.bouncy`: nảy ở đây đọc như lỗi.
- Chỉ báo dùng `useTransform(y, [0, THRESHOLD], [0, 180])`: gắn với tay, không có thời lượng riêng.
- Vòng xoay lúc tải: `dur.xl` mỗi vòng, `ease.linear`, lặp tới khi tải xong. Đây là chu kỳ của chỉ báo chờ, không phải transition lặp lại mỗi lần thao tác, nên không trái ghi chú "không dùng cho UI lặp lại" của `dur.xl`.
- `touch-action: none` trên vùng kéo (demo); trong app thật, chỉ chặn cuộn khi đang ở đỉnh, và đặt `overscroll-behavior-y: contain` để tắt pull-to-refresh gốc của trình duyệt.

## Lỗi thường gặp
- Ngưỡng đo theo quãng tay (`info.offset`) trong khi người dùng nhìn quãng danh sách đi (đã nhân elastic): nhãn nói Thả để làm mới nhưng thả ra không làm mới.
- Không chừa chỗ cho chỉ báo khi đang tải: danh sách về 0 ngay, người dùng không biết đang tải.
- Cử chỉ bắt cả khi danh sách đã cuộn xuống giữa: kéo xuống để cuộn lên lại bị hiểu thành làm mới.
- Không có đường thay thế (nút): vi phạm WCAG 2.5.1, người dùng switch control/giọng nói không làm mới được.

## Ghi chú nền tảng
- **iOS:** dùng `UIRefreshControl` / SwiftUI `.refreshable`. Hệ thống lo cử chỉ, haptic khi qua ngưỡng, và vị trí chỉ báo. Đừng tự làm lại.
- **Android:** dùng `SwipeRefreshLayout` / Compose `PullToRefreshBox`. Chỉ báo Material là vòng tròn trượt xuống từ trên, không kéo cả danh sách.
- **Web mobile:** Chrome Android có pull-to-refresh gốc tải lại cả trang; tự làm thì phải tắt nó bằng `overscroll-behavior-y: contain` trên vùng cuộn.
