---
id: modal-scale-fade
name: Modal scale + fade
name_vi: Dialog phóng nhẹ + mờ dần
category: overlay
purpose: [orientation, hierarchy, continuity]
components: [modal]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Chuẩn cho confirm/form dialog. Giữ ≤240ms vào, ≤150ms ra: người dùng mở/đóng dialog hàng trăm lần mỗi ngày." }
  marketing: { fit: recommended, note: "Có thể dài hơn (dur.lg) cho lightbox/video. Vẫn không bay từ mép màn hình." }
  ecommerce: { fit: recommended, note: "Trên mobile ưu tiên bottom-sheet-drag thay cho modal giữa màn hình." }
  fintech: { fit: recommended, note: "Dialog xác nhận giao dịch: không nảy, không chậm. Sự chắc chắn quan trọng hơn sự mềm mại." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms). Ra luôn nhanh hơn vào"
  easing: "Vào ease.enter (decelerate); ra ease.exit (accelerate); backdrop ease.standard"
  other: "scale 0.96 → 1 (không dùng 0 hoặc 0.5); backdrop chỉ animate opacity"
reduced_motion: "Bỏ scale, giữ fade opacity (MotionConfig reducedMotion='user' tự làm việc này)."
interaction: tap
related: [bottom-sheet-drag, popover-origin-scale, confirm-delete-and-edit, entry-form-in-dialog, unsaved-changes-guard]
status: approved
review_note: ""
sources:
  - { title: "Material 3 — Easing and duration (enter/exit)", url: "https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration" }
  - { title: "NN/g — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" }
  - { title: "Motion — AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Dialog xuất hiện bằng cách mờ dần vào và phóng từ ~96% lên 100%, đồng thời nền phía sau tối dần. Khi đóng thì làm ngược lại nhưng nhanh hơn.

## So với bản thuần
**Bản thuần:** Dialog và lớp tối bật ra trong 1 frame. Cả màn hình đổi độ sáng đột ngột như "chớp". Khi đóng, nội dung biến mất và mắt phải tìm lại mình đang ở đâu.

**Có hiệu ứng:** Nền tối dần trong khi dialog "nổi lên" phía trên. Mắt thấy rõ có một lớp mới đè lên lớp cũ, và lớp cũ vẫn còn đó.

**Tại sao khác:**
- *Mô hình không gian (độ sâu):* scale nhỏ → lớn + nền tối là ngôn ngữ của "vật thể tiến lại gần". Người dùng hiểu dialog nằm *trên* trang, đóng nó sẽ quay lại trang. Bản thuần không truyền được quan hệ lớp này.
- *Chống giật thị giác:* thay đổi độ sáng toàn màn hình trong 1 frame gây chói. 240ms đủ để mắt thích nghi.
- *Ra nhanh hơn vào:* khi đóng, người dùng đã có ý định đi tiếp; bắt họ chờ animation ra là cản trở. Vào cần đủ thời gian để định hướng.

**Khi bản thuần tốt hơn:** Khi dialog mở do lỗi hệ thống khẩn (mất kết nối, phiên hết hạn) và mở rất thường xuyên trong tác vụ lặp (power user): có thể rút còn opacity 100ms.

## Khi dùng / khi tránh
- **Dùng:** confirm, form ngắn, lightbox, mọi dialog modal.
- **Tránh:** scale từ 0 hoặc xoay; trượt từ mép trên màn hình xuống (trông như banner quảng cáo); bounce cho dialog xác nhận nguy hiểm.

## Thông số
- Thời lượng so với `tokens.ts`: thang chung để `dur.lg` (400ms) cho modal, sheet. `dur.md` ở đây là mức `surface` của personality precise và tactile, hợp với dialog nhỏ giữa màn hình như demo. Modal lớn, toàn màn hình, hoặc personality expressive: vào `dur.lg`, ra `dur.md`.
- Scale khởi đầu 0.95–0.97. Nhỏ hơn 0.9 trông "zoom" quá đà.
- Backdrop: chỉ opacity. Không blur động trên mobile (đắt; nếu cần blur, để blur tĩnh và chỉ fade opacity).
- Dùng `AnimatePresence` để có animation exit. Thiếu nó, dialog biến mất tức thì dù có `exit`.

## Lỗi thường gặp
- Exit dài bằng hoặc hơn enter → app cảm giác ì.
- Animate `top`/`margin` để căn giữa → giật, tốn layout. Dùng transform.
- Quên focus trap / trả focus về nút mở. Chuyển động không thay được accessibility của dialog.

## Ghi chú nền tảng
- **iOS:** alert hệ thống dùng scale ~1.1 → 1 (phóng *xuống*). Sheet là mặc định cho hầu hết tác vụ, không phải modal giữa màn hình.
- **Android:** Material 3 dialog dùng fade + scale nhẹ, enter emphasized decelerate.
- **Web mobile:** cân nhắc chuyển sang `bottom-sheet-drag`. Vùng ngón cái ở đáy màn hình.
