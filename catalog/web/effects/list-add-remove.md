---
id: list-add-remove
name: List add / remove
name_vi: Thêm / xoá dòng danh sách
category: layout
purpose: [continuity, feedback]
components: [list, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: medium
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Thêm/xoá bản ghi, tag, người nhận. spring.snappy, không nảy. Thao tác hàng loạt (xoá 50 dòng) thì đổi tức thì." }
  marketing: { fit: restrained, note: "Ít danh sách động. Hợp cho builder/cấu hình gói ngay trên landing; không cần hơn thế." }
  ecommerce: { fit: recommended, note: "Giỏ hàng, danh sách yêu thích: xoá một món mà các món dưới trượt lên giúp người dùng biết chắc món nào đã đi." }
  fintech: { fit: recommended, note: "Danh sách người thụ hưởng, lệnh định kỳ. Chuyển động ngắn xác nhận đúng dòng đã bị xoá; kèm Hoàn tác thay vì chỉ dựa vào animation." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms); các dòng dời chỗ spring.snappy (~200ms)"
  easing: "Vào ease.enter; ra ease.exit; layout spring.snappy"
  other: "Thêm: y -8px (distance.sm) + opacity. Xoá: opacity + scale 0.96. AnimatePresence mode='popLayout' + prop layout; cha position relative; key theo id"
reduced_motion: "Bỏ y/scale, giữ opacity; dời chỗ có thể tắt (MotionConfig reducedMotion='user' giữ layout tức thì)."
interaction: tap
related: [list-stagger-reveal, drag-reorder, filter-layout-shift, swipe-actions, toast-stack, undo-instead-of-confirm]
status: approved
review_note: ""
sources:
  - { title: "Motion — AnimatePresence (mode popLayout)", url: "https://motion.dev/docs/react-animate-presence" }
  - { title: "Motion — Layout animations", url: "https://motion.dev/docs/react-layout-animations" }
  - { title: "NN/g — Animation for Attention and Comprehension", url: "https://www.nngroup.com/articles/animation-usability/" }
---

## Là gì
Dòng mới xuất hiện bằng cách mờ dần vào tại vị trí của nó trong khi các dòng bên dưới trượt xuống nhường chỗ. Dòng bị xoá mờ đi và co nhẹ tại chỗ, các dòng bên dưới trượt lên lấp khoảng trống.

Cùng cơ chế với `filter-layout-shift`. Khác ở chỗ: ở đây từng mục được thêm hoặc xoá thật (một dòng mỗi lần, do người dùng hay server), còn `filter-layout-shift` ẩn hiện cả nhóm mục theo bộ lọc, dữ liệu không đổi.

## So với bản thuần
**Bản thuần:** Bấm ✕, dòng biến mất và mọi dòng bên dưới nhảy lên 1 hàng trong 1 frame. Danh sách trông gần như y hệt trước, người dùng phải đọc lại để chắc dòng nào đã mất. Thêm dòng cũng vậy: danh sách "dài hơn" nhưng không rõ ở đâu.

**Có hiệu ứng:** Dòng bị xoá mờ đi đúng chỗ nó đứng, các dòng dưới trượt lên trong ~200ms. Dòng mới rơi vào đầu danh sách, đẩy các dòng cũ xuống.

**Tại sao khác:**
- *Change blindness:* khi nhiều dòng giống nhau cùng đổi vị trí trong 1 frame, mắt không thấy được thay đổi nào đã xảy ra. Chuyển động biến thay đổi thành một sự kiện nhìn thấy được.
- *Liên tục vật thể:* các dòng trượt chứ không nhảy, nên mỗi dòng giữ "danh tính" của nó. Người dùng không mất vị trí khi đang xử lý dòng kế tiếp.
- *Xác nhận đúng mục tiêu:* thấy *đúng* dòng mình bấm biến mất là phản hồi rằng hành động trúng đích, nhất là trên mobile khi ngón tay che mất nút.
- *Một nhịp:* `popLayout` cho phép dòng bị xoá rời flow ngay, nên mờ đi và khép lại diễn ra cùng lúc thay vì hai bước.

**Khi bản thuần tốt hơn:** Thao tác hàng loạt (xoá 30 dòng, nhập CSV), danh sách cập nhật realtime liên tục, bảng rất dài: animation hàng chục dòng cùng lúc tốn và rối. Đổi tức thì + toast tóm tắt.

## Khi dùng / khi tránh
- **Dùng:** giỏ hàng, danh sách việc, tag/chip, người nhận email, mục trong form lặp.
- **Tránh:** key theo index (animation gắn sai dòng); animate cả bảng 100+ dòng; dùng animation thay cho Hoàn tác.

## Thông số
- `AnimatePresence mode="popLayout" initial={false}` bọc danh sách; mỗi dòng `layout` + `key` ổn định.
- Cha của các dòng cần `position: relative` (hoặc khác static) để popLayout đặt dòng đang ra.
- Dòng là component tuỳ biến thì phải `forwardRef` (popLayout cần ref).
- Container cuộn: `layoutScroll` trên container để đo đúng.
- Layout `spring.snappy`; vào dur.md ease.enter; ra dur.sm ease.exit.

## Lỗi thường gặp
- Mode mặc định ("sync"): các dòng dưới đứng chờ exit xong rồi mới nhảy lên → hai nhịp, lần nhảy thứ hai vẫn đột ngột.
- Quên `layout` trên dòng còn lại: dòng ra mượt nhưng các dòng khác vẫn nhảy.
- Animate `height` của dòng bị xoá để "khép lại": reflow mỗi frame; `layout` làm việc này bằng transform.
- Dòng mới bay từ ngoài màn hình vào.

## Ghi chú nền tảng
- **iOS:** UITableView/UICollectionView diffable data source có animation thêm/xoá sẵn; dùng nó.
- **Android:** RecyclerView DefaultItemAnimator / Compose `Modifier.animateItem()` là bản tương đương.
- **Web:** nếu dòng có thể bị xoá bằng vuốt, xem `swipe-actions`.
