---
id: sidebar-collapse
name: Sidebar collapse
name_vi: Thu gọn thanh bên
category: navigation
purpose: [continuity, orientation]
components: [navigation]
platforms: [web-desktop]
intensity: subtle
cost: medium
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Thu từ 140–240px về rail 48–64px để nhường chỗ cho bảng. Spring snappy, không nảy; nhãn ẩn ngay khi bắt đầu thu." }
  marketing: { fit: restrained, note: "Ít site marketing có sidebar. Dùng cho docs/portfolio có mục lục; giữ ngắn như SaaS." }
  ecommerce: { fit: restrained, note: "Bộ lọc dạng cột trái trên desktop. Trên mobile bộ lọc nên là sheet/drawer, không phải sidebar thu gọn." }
  fintech: { fit: recommended, note: "Dashboard nội bộ, back-office. Khi thu gọn phải giữ icon kèm tooltip; không để người dùng đoán icon nghĩa là gì." }
params:
  duration: "spring.snappy (~200ms, bounce 0); nhãn ra dur.xs (100ms), vào dur.sm (150ms) sau delay dur.sm"
  easing: "spring.snappy cho layout; nhãn: vào ease.enter, ra ease.exit"
  other: "Đổi width bằng style + prop layout (FLIP), KHÔNG animate width. Con dùng layout='position' để không méo"
reduced_motion: "Tắt layout animation (layout={false}): bề rộng đổi tức thì, nhãn chỉ fade."
interaction: tap
related: [drawer-slide, accordion-expand, tab-indicator-shared, recognizable-icons]
status: approved
review_note: ""
sources:
  - { title: "Motion — Layout animation", url: "https://motion.dev/docs/react-layout-animations" }
  - { title: "Apple HIG — Sidebars", url: "https://developer.apple.com/design/human-interface-guidelines/sidebars" }
  - { title: "Material 3 — Navigation rail", url: "https://m3.material.io/components/navigation-rail/overview" }
---

## Là gì
Thanh điều hướng bên trái thu từ dạng đầy đủ (icon + nhãn) về dạng rail chỉ còn icon, và ngược lại. Vùng nội dung giãn ra lấp phần trống cùng nhịp. Nút điều khiển là nút tròn có chevron vắt qua giữa mép phải sidebar, trượt theo mép (rule `recognizable-icons`).

## So với bản thuần
**Bản thuần:** Bấm nút tròn ‹ ở giữa mép sidebar thì sidebar co về 48px trong 1 frame, nhãn biến mất, toàn bộ vùng nội dung nhảy sang trái 92px. Mắt mất chỗ đang đọc trong bảng, phải tìm lại cột mình vừa xem.

**Có hiệu ứng:** Nhãn mờ đi trước, rồi sidebar co lại và nội dung trượt theo trong ~200ms. Mắt bám được mép trái của nội dung khi nó di chuyển.

**Tại sao khác:**
- *Liên tục vật thể:* bảng dữ liệu là cùng một vật, chỉ dịch chỗ. Chuyển động cho mắt theo dõi nó; nhảy tức thì làm não coi đó là "màn hình mới" và quét lại từ đầu.
- *Nhân quả:* nút nằm trên mép đang dịch chuyển và trượt theo mép, nên biết ngay rail ở đâu và bấm › chỗ nào để mở lại.
- *Nhãn ẩn trước khi co, hiện sau khi mở:* không bao giờ thấy chữ bị cắt nửa chừng ("Khách h…"), thứ trông như lỗi layout.
- *Spring:* người dùng hay bấm mở–đóng liên tiếp; spring nối tiếp từ vận tốc hiện tại thay vì giật về điểm đầu.

**Khi bản thuần tốt hơn:** Màn hình dữ liệu nặng (bảng 1.000 dòng, biểu đồ canvas): layout animation phải đo và transform cả vùng nội dung, có thể rớt frame; đổi tức thì còn hơn chuyển động giật. Cũng thừa nếu sidebar chỉ thu khi resize cửa sổ (người dùng không chủ động, không cần nhân quả).

## Khi dùng / khi tránh
- **Dùng:** sidebar app SaaS/back-office, mục lục tài liệu, panel thuộc tính bên phải trong editor.
- **Tránh:** mobile (dùng drawer-slide phủ lên trên); sidebar tự thu/mở khi hover (rung liên tục khi chuột đi qua); thu gọn khi sidebar chứa input đang được nhập.

## Thông số
- Bề rộng đổi qua `style={{ width }}`, prop `layout` lo phần animation bằng transform. Không đặt `width` trong `animate`.
- Phần tử con (icon, nút) dùng `layout="position"` để Motion bù scale, không bị kéo méo. Vùng nội dung bên cạnh cũng phải có layout animation; dùng `layout="position"` cho nó (bề rộng đổi ngay, chỉ vị trí trượt), vì `layout` đầy đủ sẽ scale ngang cả bảng/chữ bên trong trong lúc chuyển.
- Nhãn: ra dur.xs khi bắt đầu thu; vào dur.sm sau delay dur.sm khi mở (đợi sidebar gần rộng xong).
- Rail tối thiểu 48px để icon có vùng chạm 32–40px. Thêm `title`/tooltip cho icon khi thu gọn.
- Nút thu gọn: hình dạng, vị trí, nhãn theo rule `recognizable-icons` (nút tròn, chevron ‹ / ›, giữa mép phải, `aria-expanded`, `aria-controls`). Đặt nút ngoài phần tử có `overflow: hidden` để không bị cắt nửa, cho nó `layout="position"` cùng spring để trượt theo mép.

## Lỗi thường gặp
- `animate={{ width }}`: reflow mỗi frame, nội dung bên cạnh tính lại layout 60 lần/giây.
- Layout animation chỉ trên sidebar, quên vùng nội dung: sidebar co mượt nhưng nội dung vẫn nhảy.
- Thiếu `layout="position"` ở con: chữ và icon bị bóp méo theo tỉ lệ co của cha trong lúc chuyển.
- Thiếu `aria-expanded` trên nút thu gọn; trạng thái chỉ thể hiện bằng hình.
- Không lưu trạng thái thu gọn: tải lại trang lại mở, sidebar "nhảy" lúc khởi động.

## Ghi chú nền tảng
- **Web desktop:** chỗ chính của hiệu ứng này. Lưu trạng thái vào localStorage và render đúng trạng thái ngay frame đầu (không animate khi mount).
- **iPadOS/macOS:** sidebar hệ thống ẩn/hiện bằng trượt cả cột, nội dung giãn theo; cùng nguyên tắc liên tục.
- **Android (tablet):** M3 chuyển navigation drawer ↔ navigation rail theo bề rộng màn hình; animation tương tự.
