---
id: swipe-actions
name: Swipe actions
name_vi: Vuốt dòng để lộ hành động
category: gesture
purpose: [feedback, continuity]
components: [list]
platforms: [web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Chỉ trên bản mobile của app (inbox, task). Trên desktop dùng nút hiện khi hover hoặc menu ⋯; kéo ngang bằng chuột rất lạ." }
  marketing: { fit: avoid, note: "Trang marketing không có danh sách cần thao tác nhanh trên từng dòng." }
  ecommerce: { fit: recommended, note: "Giỏ hàng, wishlist, đơn hàng trên mobile: vuốt trái để xoá, vuốt phải để lưu. Luôn kèm Hoàn tác cho thao tác xoá." }
  fintech: { fit: restrained, note: "Được cho lưu trữ thông báo, đánh dấu đã đọc. Không dùng vuốt cho hành động tiền (huỷ lệnh, xoá người nhận) mà không có bước xác nhận." }
params:
  duration: "Thả tay: spring.smooth (~350ms, bounce 0.1); reduced motion dur.xs (100ms). Dòng bị xoá: exit dur.sm (150ms)"
  easing: "spring.smooth (nối vận tốc tay); exit ease.exit; dòng dưới lấp chỗ spring.snappy qua prop layout"
  other: "drag='x', dragConstraints ±72px (bề rộng nút), dragElastic 0.15, dragDirectionLock; mở khi kéo > 36px hoặc vận tốc > 400px/s"
reduced_motion: "Giữ kéo (người dùng tự điều khiển) nhưng khi thả, dòng về vị trí bằng tween dur.xs, không đà spring."
interaction: drag
related: [list-add-remove, bottom-sheet-drag, carousel-snap-drag, delete-on-item, confirm-delete-and-edit, gesture-has-alternative, undo-instead-of-confirm]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Using Swipe to Trigger Contextual Actions", url: "https://www.nngroup.com/articles/contextual-swipe/" }
  - { title: "WCAG 2.5.7 — Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" }
  - { title: "Motion — Gestures (drag)", url: "https://motion.dev/docs/react-gestures" }
---

## Là gì
Kéo một dòng sang ngang để lộ các nút nằm bên dưới: vuốt trái thấy Xoá, vuốt phải thấy Lưu trữ. Thả tay quá nửa nút thì dòng dừng ở trạng thái mở; chưa tới thì bật về.

## So với bản thuần
**Bản thuần:** Muốn xoá một hoá đơn phải chạm dòng (hoặc nút ⋯) rồi nút Xoá hiện ra tức thì. Không có cử chỉ; dòng nhảy sang trái 72px trong 1 frame.

**Có hiệu ứng:** Dòng bám đúng theo ngón tay, nút Xoá lộ dần đúng theo độ kéo. Thả tay thì dòng trượt tiếp theo đà và dừng gọn ở mép nút, hoặc trôi về nếu kéo chưa đủ.

**Tại sao khác:**
- *Thao tác trực tiếp:* vật di chuyển 1:1 theo tay là phản hồi mạnh nhất có thể; người dùng thấy chính mình đang làm, không phải đang ra lệnh.
- *Liên tục vật thể:* nút không xuất hiện từ hư không, chúng *ở dưới* dòng từ đầu. Mô hình lớp rõ ràng: kéo lớp trên ra để thấy lớp dưới.
- *Trọng lượng/vật lý:* spring nhận vận tốc lúc thả, nên vuốt nhanh-ngắn vẫn mở, kéo chậm thì dừng đúng chỗ. Tween cố định sẽ khựng lại khi vận tốc tay khác vận tốc animation.
- *Tốc độ:* với người dùng quen, vuốt là 1 thao tác thay vì 2 lần chạm (⋯ → Xoá).

**Khi bản thuần tốt hơn:** Cử chỉ vuốt là ẩn: NN/g ghi nhận nhiều người không phát hiện ra, nên nó chỉ được là lối tắt, luôn phải có đường chạm/bấm tương đương. Trên desktop (chuột) và với người dùng công nghệ hỗ trợ, nút hiện rõ hoặc menu ⋯ tốt hơn hẳn. Danh sách mà vuốt ngang đã có nghĩa khác (carousel, chuyển tab) cũng không nên thêm vuốt dòng.

## Khi dùng / khi tránh
- **Dùng:** inbox, giỏ hàng, danh sách việc, thông báo trên mobile: hành động lặp lại nhiều lần trên từng dòng.
- **Tránh:** hành động duy nhất của dòng (đặt nút rõ ràng); hành động nguy hiểm không hoàn tác được; vuốt hết cỡ để xoá ngay (full swipe) mà không có Hoàn tác; desktop.

## Thông số
- Nút ≥ 64–80px bề rộng (vùng chạm ≥ 44px). `dragConstraints` = ± bề rộng nút, `dragElastic` 0.1–0.2 để kéo quá có lực cản.
- Ngưỡng mở: quãng > 50% nút HOẶC vận tốc > ~400px/s.
- Thả tay: `animate(x, đích, spring.smooth)` trên motion value. Dùng `animate` chủ động thay vì prop `animate`, vì đích có thể trùng giá trị cũ (0 → 0) và prop sẽ không chạy lại.
- `touch-action: pan-y` + `dragDirectionLock`: cuộn dọc danh sách vẫn mượt, chỉ bắt kéo ngang.
- Đường thay thế không cần kéo (WCAG 2.5.1, 2.5.7): chạm dòng để mở, hoặc nút ⋯, hoặc custom actions cho screen reader.

## Lỗi thường gặp
- Không có phương án không-vuốt: vi phạm WCAG 2.5.7, người dùng VoiceOver/TalkBack và người dùng mới không bao giờ xoá được.
- Quên `touch-action`: trên mobile trình duyệt giành cử chỉ, dòng không kéo được hoặc trang cuộn theo.
- Nhiều dòng mở cùng lúc: mở dòng mới phải đóng dòng cũ (demo giữ `openId` ở danh sách cha).
- Xoá dòng làm danh sách nhảy lên tức thì: thêm `layout` cho các dòng (xem list-add-remove).
- Xung đột với vuốt mép trái để back của iOS: đừng đặt hành động vuốt phải ở dòng sát mép.

## Ghi chú nền tảng
- **iOS:** `swipeActions` của SwiftUI/UITableView là chuẩn, có full swipe và haptic khi qua ngưỡng. Web mô phỏng nên giữ thứ tự: hành động phá huỷ ở cạnh phải.
- **Android:** Material ít dùng swipe-to-reveal; phổ biến hơn là swipe-to-dismiss kèm snackbar Hoàn tác.
- **Web mobile:** cần kiểm thử trên Safari iOS (cử chỉ back ở mép) và Chrome Android (pull-to-refresh khi kéo chéo).
