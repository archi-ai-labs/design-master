---
id: filter-layout-shift
name: Filter layout shift
name_vi: Lọc mà lưới dời mượt
category: layout
purpose: [continuity, comprehension]
components: [list, card, chart]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: medium
a11y_risk: low
systems:
  saas: { fit: restrained, note: "Hợp với lưới thẻ ít mục (≤ ~30). Bảng dữ liệu lớn thì đổi tức thì; chi phí đo layout và nhiễu thị giác lớn hơn lợi ích." }
  marketing: { fit: recommended, note: "Portfolio, lưới tích hợp, lưới case study lọc theo ngành: chuyển động giúp người xem thấy cái gì ở lại, cái gì đi." }
  ecommerce: { fit: restrained, note: "Chip lọc nhanh trên lưới nhỏ thì được. Kết quả tìm kiếm phân trang/tải từ server thì không: lưới mới không phải cùng các vật cũ." }
  fintech: { fit: restrained, note: "Lọc thẻ tài khoản/ví ít mục. Danh sách giao dịch lọc theo trạng thái thì đổi tức thì, đọc số quan trọng hơn chuyển động." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms); ô còn lại dời chỗ spring.snappy (~200ms)"
  easing: "Vào ease.enter; ra ease.exit; layout spring.snappy"
  other: "Ô vào/ra: opacity + scale 0.96. AnimatePresence mode='popLayout' + layout; cha position relative; key theo id bản ghi"
reduced_motion: "Bỏ scale, giữ opacity; dời chỗ có thể tắt (MotionConfig reducedMotion='user')."
interaction: tap
related: [list-add-remove, card-expand-shared, accordion-expand, compact-filter-bar]
status: approved
review_note: ""
sources:
  - { title: "Motion — Layout animations", url: "https://motion.dev/docs/react-layout-animations" }
  - { title: "NN/g — User Intent Affects Filter Design", url: "https://www.nngroup.com/articles/applying-filters/" }
  - { title: "NN/g — Animation for Attention and Comprehension", url: "https://www.nngroup.com/articles/animation-usability/" }
---

## Là gì
Khi bấm một chip lọc, các ô không khớp mờ đi và co lại tại chỗ, các ô còn lại trượt vào lấp khoảng trống, các ô mới khớp mờ dần vào. Tất cả trong một nhịp ~250ms.

Biến thể của `list-add-remove` cho bộ lọc. Khác ở chỗ: nhiều ô ẩn hiện cùng lúc trong một nhịp và dữ liệu không đổi, chỉ đổi phần đang hiện.

## So với bản thuần
**Bản thuần:** Lưới đổi trong 1 frame. Ô #1044 trước ở hàng 1 cột 3, giờ ở hàng 1 cột 2: người dùng không biết đó là cùng một ô, phải quét lại toàn bộ lưới.

**Có hiệu ứng:** Thấy rõ ô nào biến mất, ô nào ở lại và nó đi đâu. Lưới mới được "lắp ráp" từ lưới cũ.

**Tại sao khác:**
- *Object constancy:* mỗi ô giữ danh tính qua lần lọc (key = id). Mắt bám theo một ô cụ thể, không phải tìm lại từ đầu.
- *Hiểu tác động của bộ lọc:* số ô bị loại được *nhìn thấy* chứ không phải suy ra. Người dùng ước lượng bộ lọc mạnh hay yếu mà không cần đọc số đếm.
- *Change blindness:* bản thuần thay toàn bộ lưới trong 1 frame, mắt chỉ ghi nhận "có gì đó khác".
- *Giới hạn:* lợi ích chỉ có khi các ô *là cùng vật* trước và sau. Kết quả tìm kiếm mới từ server là vật mới, trượt chúng là giả liên tục.

**Khi bản thuần tốt hơn:** Bảng dữ liệu dày, lưới trăm mục, kết quả thay toàn bộ, hoặc người dùng đang lọc liên tục để so sánh nhanh. Đổi tức thì + cập nhật số đếm kết quả.

## Khi dùng / khi tránh
- **Dùng:** lưới thẻ nhỏ lọc phía client: portfolio, tích hợp, sản phẩm trong một danh mục ngắn, thẻ tài khoản.
- **Tránh:** > ~50 phần tử layout cùng lúc (tốn đo layout), dữ liệu phân trang từ server, bảng có cột số cần đối chiếu.

## Thông số
- `AnimatePresence mode="popLayout" initial={false}` bọc lưới; mỗi ô `layout` + `key` = id bản ghi (không dùng index).
- Cha `position: relative` để popLayout đặt ô đang ra.
- Ô vào: opacity + scale 0.96 → 1, dur.md, ease.enter. Ô ra: dur.sm, ease.exit. Dời chỗ: `spring.snappy`.
- Ô có góc bo: đặt `borderRadius` trong `style` để Motion bù méo khi scale.

## Lỗi thường gặp
- Key theo index → ô "đổi nội dung" thay vì dời chỗ, animation sai hoàn toàn.
- Mode mặc định: ô còn lại chờ ô ra xong mới dời → hai nhịp, chậm gấp đôi.
- Stagger các ô khi lọc: người dùng bấm filter liên tục phải chờ làn sóng mỗi lần.
- Ô có chữ bị kéo méo vì kích thước ô thay đổi theo cột: dùng `layout="position"` cho chữ bên trong.

## Ghi chú nền tảng
- **iOS:** UICollectionView diffable snapshot `apply(animatingDifferences: true)` làm đúng việc này.
- **Android:** Compose `LazyVerticalGrid` + `Modifier.animateItem()`.
- **Web:** lưới CSS grid/flex đều được; Motion đo bằng transform nên không cần tính vị trí tay.
