---
id: toast-stack
name: Toast stack
name_vi: Chồng thông báo toast
category: overlay
purpose: [feedback, status, continuity]
components: [toast]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: medium
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Xác nhận lưu/gửi/xuất. Chồng tối đa 3, góc dưới phải, spring.snappy khi dời chỗ. Lỗi cần xử lý thì KHÔNG dùng toast tự tắt." }
  marketing: { fit: restrained, note: "Hiếm khi cần ngoài form đăng ký. Không dùng toast giả kiểu ai đó vừa mua để tạo áp lực." }
  ecommerce: { fit: recommended, note: "Đã thêm vào giỏ, đã lưu yêu thích. Trên mobile đặt trên thanh điều hướng đáy, kèm nút Hoàn tác khi phù hợp." }
  fintech: { fit: restrained, note: "Chỉ cho thông tin phụ (đã sao chép số tài khoản). Kết quả giao dịch phải là màn hình/biên nhận cố định, không phải toast 4 giây." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms); dời chỗ spring.snappy (~200ms). Hiển thị ~4000ms, toast có Hoàn tác ~6000–8000ms (không phải token motion)"
  easing: "Vào ease.enter; ra ease.exit; layout spring.snappy"
  other: "y 16px (distance.md) khi vào, scale 0.98→1; ra scale 0.96 + opacity; tối đa 3 toast; AnimatePresence mode='popLayout' + layout"
reduced_motion: "Bỏ y/scale, chỉ giữ opacity; layout dời chỗ có thể giữ (khoảng cách nhỏ) hoặc tắt bằng MotionConfig reducedMotion='user'."
interaction: tap
related: [copy-confirm, optimistic-update, list-add-remove, success-fades-error-stays, undo-instead-of-confirm]
status: approved
review_note: ""
sources:
  - { title: "Carbon — Notification usage (toast)", url: "https://carbondesignsystem.com/components/notification/usage/" }
  - { title: "NN/g — Indicators, Validations, and Notifications", url: "https://www.nngroup.com/articles/indicators-validations-notifications/" }
  - { title: "WCAG 2.2 — 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" }
---

## Là gì
Thông báo ngắn xuất hiện ở góc màn hình sau một hành động, tự biến mất sau vài giây. Khi có nhiều toast, chúng xếp chồng: toast mới trồi lên, toast cũ dời chỗ, toast hết hạn mờ đi và chỗ trống khép lại.

## So với bản thuần
**Bản thuần:** Toast bật ra tức thì, biến mất tức thì. Khi một toast giữa chồng hết hạn, các toast còn lại nhảy cóc. Bấm "Lưu" 3 lần liên tiếp, người dùng khó biết cái nào mới.

**Có hiệu ứng:** Toast mới trồi lên từ mép dưới và đẩy các toast cũ lên. Toast hết hạn mờ + co tại chỗ, các toast khác trượt vào lấp khoảng trống trong ~200ms.

**Tại sao khác:**
- *Thu hút chú ý ngoại vi vừa đủ:* toast nằm ở rìa tầm nhìn. Chuyển động nhỏ (16px + opacity) đủ để mắt bắt được mà không cướp tiêu điểm khỏi tác vụ chính. Bản thuần dễ bị bỏ qua hoàn toàn (change blindness ở vùng ngoại vi).
- *Liên tục vật thể:* các toast còn lại *trượt* chứ không nhảy, nên người dùng không phải đọc lại để biết toast nào vẫn là toast nào.
- *Thứ tự thời gian bằng không gian:* toast mới luôn vào từ cùng một phía. Vị trí trở thành tín hiệu "mới nhất".
- *Ra nhanh hơn vào:* toast đã hết vai trò, rời đi không nên kéo mắt.

**Khi bản thuần tốt hơn:** Hệ thống bắn toast dồn dập (sync hàng loạt, log realtime): animation liên tục thành nhiễu. Lúc đó gộp thành một toast có bộ đếm ("Đã xử lý 12 mục"), đổi số tại chỗ.

## Khi dùng / khi tránh
- **Dùng:** xác nhận hành động đã thành công, không cần người dùng làm gì thêm; kèm Hoàn tác khi hành động đảo ngược được.
- **Tránh:** lỗi cần xử lý, thông tin quan trọng phải đọc kỹ (toast tự tắt là mất), nhiều hơn 3 toast cùng lúc, toast che nút hành động chính trên mobile.

## Thông số
- Vào: `y: distance.md` → 0, scale 0.98 → 1, dur.md, ease.enter. Ra: opacity → 0, scale 0.96, dur.sm, ease.exit.
- Dời chỗ: prop `layout` + `transition={{ layout: spring.snappy }}`.
- `AnimatePresence mode="popLayout"`: toast đang ra rời flow ngay để các toast khác dời cùng lúc. Container cần `position` khác static.
- Thời gian hiển thị ~4s cho câu ngắn; toast có nút Hoàn tác ~6–8s; dừng đếm khi hover/focus. Đây là hằng số riêng, không phải `dur.*`. Các con số này do rule `success-fades-error-stays` quyết; hiệu ứng chỉ lo vào, ra, dời chỗ.
- Container `role="status"` + `aria-live="polite"`.

## Lỗi thường gặp
- Không dùng `popLayout`: toast còn lại đứng chờ exit xong rồi mới dời → 2 nhịp rời rạc.
- Toast bay ra khỏi màn hình theo chiều ngang khi tự tắt: chuyển động lớn ở rìa kéo mắt vô ích.
- Quên dọn timer khi unmount → setState trên component đã huỷ.
- Toast tự tắt quá nhanh với người đọc chậm (WCAG 2.2.1 Timing Adjustable).

## Ghi chú nền tảng
- **iOS:** không có toast hệ thống; app thường dùng banner trên cùng. Giữ hướng vào từ mép gần nhất.
- **Android:** Material Snackbar ở đáy, chỉ 1 cái mỗi lần, cái mới thay cái cũ; không xếp chồng.
- **Web desktop:** góc dưới phải hoặc trên phải; xếp chồng tối đa 3, mới nhất gần góc.
