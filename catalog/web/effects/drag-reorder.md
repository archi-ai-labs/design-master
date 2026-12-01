---
id: drag-reorder
name: Drag to reorder
name_vi: Kéo thả sắp xếp
category: layout
purpose: [feedback, continuity]
components: [list, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: medium
a11y_risk: medium
systems:
  saas: { fit: recommended, note: "Sắp ưu tiên task, cột bảng, bước workflow. Kéo từ tay nắm, luôn kèm nút lên/xuống hoặc phím tắt cho bàn phím." }
  marketing: { fit: avoid, note: "Landing hầu như không có danh sách người dùng tự sắp xếp. Kéo thả để trang trí là gây khó cho người dùng mobile." }
  ecommerce: { fit: restrained, note: "Chỉ cho danh sách cá nhân (wishlist, thứ tự địa chỉ). Giỏ hàng không cần thứ tự." }
  fintech: { fit: restrained, note: "Sắp xếp tài khoản/thẻ trên trang chủ. Không cho kéo trong danh sách lệnh/giao dịch, nơi thứ tự có ý nghĩa nghiệp vụ." }
params:
  duration: "spring.smooth (visualDuration 350ms, bounce 0.1) cho dòng nhường chỗ và dòng được thả"
  easing: "spring.smooth (bị kéo, bị ngắt liên tục → không dùng tween)"
  other: "Reorder.Group axis='y' values/onReorder + Reorder.Item; whileDrag scale 1.02; kéo từ tay nắm (useDragControls, dragListener=false); nút ↑↓ thay thế"
reduced_motion: "Giữ kéo theo tay (người dùng điều khiển). Có thể bỏ scale khi nhấc; dời chỗ giữ nguyên vì khoảng cách nhỏ."
interaction: drag
related: [list-add-remove, swipe-actions, carousel-snap-drag, keyboard-reachable, gesture-has-alternative]
status: approved
review_note: ""
sources:
  - { title: "Motion — Reorder", url: "https://motion.dev/docs/react-reorder" }
  - { title: "NN/g — Drag-and-Drop: How to Design for Ease of Use", url: "https://www.nngroup.com/articles/drag-drop/" }
  - { title: "WCAG 2.2 — 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" }
---

## Là gì
Người dùng nhấn giữ tay nắm ⋮⋮ và kéo một dòng lên/xuống. Dòng đang kéo nhỉnh lên một chút và bám theo tay; các dòng khác tự trượt nhường chỗ khi dòng kéo đi qua. Thả ra, dòng trượt vào khe trống.

## So với bản thuần
**Bản thuần:** Chỉ có nút ↑↓. Mỗi lần bấm, hai dòng đổi chỗ trong 1 frame. Muốn đưa dòng cuối lên đầu phải bấm 3 lần, mỗi lần lại phải tìm xem dòng của mình đang ở đâu.

**Có hiệu ứng:** Cầm dòng lên, kéo thẳng tới vị trí muốn đặt, thấy trước khe trống nó sẽ rơi vào. Một thao tác thay cho nhiều lần bấm.

**Tại sao khác:**
- *Thao tác trực tiếp:* vị trí đích được chọn bằng chính chuyển động tay, không cần đếm "lên mấy bậc". Bám tay 1:1 là phản hồi liên tục, không có độ trễ nhận thức.
- *Xem trước kết quả:* các dòng khác trượt nhường chỗ *trong lúc kéo*, nên người dùng thấy thứ tự mới trước khi cam kết. Thả ra không có bất ngờ.
- *Liên tục vật thể:* dòng nhường chỗ trượt chứ không nhảy, nên mắt vẫn theo được từng dòng. Scale 1.02 + z-index làm dòng đang cầm như nằm "trên" các dòng khác.
- *Spring:* vị trí đích đổi liên tục khi kéo qua lại; spring nhận vận tốc hiện tại nên không giật mỗi lần đổi hướng.

**Khi bản thuần tốt hơn:** Bàn phím, trình đọc màn hình, người khó thao tác chính xác (WCAG 2.5.7 bắt buộc có lối thay thế không cần kéo). Danh sách dài phải cuộn khi kéo: nút "Chuyển lên đầu" hoặc ô nhập số thứ tự nhanh hơn.

## Khi dùng / khi tránh
- **Dùng:** sắp ưu tiên, thứ tự hiển thị do người dùng quyết định, danh sách ngắn (≤ ~15 mục).
- **Tránh:** danh sách có thứ tự tự nhiên (ngày, số tiền); danh sách dài cần auto-scroll; cả dòng là vùng kéo trên mobile (xung đột với cuộn).

## Thông số
- `Reorder.Group axis="y" values={items} onReorder={setItems}`; mỗi `Reorder.Item value={item}`. `value` phải là đúng tham chiếu trong `values`.
- Kéo từ tay nắm: `dragListener={false}` + `useDragControls()`, gọi `controls.start(e)` ở `onPointerDown` của tay nắm; tay nắm `touch-action: none`.
- `whileDrag={{ scale: 1.02 }}`, `transition={spring.smooth}`.
- Luôn có lối thay thế: nút ↑↓, hoặc phím (Space nhấc, mũi tên di chuyển) + `aria-live` thông báo vị trí mới.

## Lỗi thường gặp
- Cả dòng kéo được trên mobile → không cuộn được danh sách.
- Animate `boxShadow` khi nhấc: repaint mỗi frame; dùng scale hoặc lớp shadow đổi opacity.
- Lưu thứ tự lên server ở mỗi lần `onReorder` (gọi liên tục khi kéo) thay vì khi thả.
- Không có lối thay thế bàn phím → vi phạm WCAG 2.5.7.

## Ghi chú nền tảng
- **iOS:** long-press để nhấc (UICollectionView drag & drop), kèm haptic khi nhấc và khi thả.
- **Android:** `ItemTouchHelper` (long-press) và nút tay nắm; Material khuyến nghị nâng elevation khi nhấc.
- **Web desktop:** con trỏ `grab`/`grabbing` trên tay nắm.
