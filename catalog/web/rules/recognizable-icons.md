---
id: recognizable-icons
name_vi: Icon phải nhận ra ngay
rule: "Icon điều khiển phải nhận ra ngay: ưu tiên chevron, mũi tên đơn giản hơn glyph mơ hồ như panel-left. Thu gọn sidebar là nút chevron tròn ở giữa mép sidebar, không phải icon nhỏ ở góc."
short: "Icon điều khiển phải nhận ra ngay, ưu tiên chevron, mũi tên hơn glyph mơ hồ; thu gọn sidebar là chevron tròn giữa mép."
group: controls
kind: pattern
strength: must
origin: user
components: [button, navigation]
interaction: tap
related: [icon-first, sidebar-collapse, control-beside-target]
autoplay:
  - [click, "[aria-expanded]"]
  - [wait, 1600]
  - [click, "[aria-expanded]"]
  - [wait, 1200]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Icon trên nút điều khiển phải **nhận ra ngay**, không cần đoán. Ưu tiên chevron và mũi tên đơn giản (‹ › ▾) hơn glyph mơ hồ như icon "panel-left" (hình chữ nhật có một vạch dọc).
- **Thu gọn sidebar** dùng nút **chevron tròn đặt ở giữa mép sidebar**:
  - nút tròn có viền, nằm vắt qua mép phải sidebar, ngang giữa chiều cao;
  - chevron chỉ hướng sidebar sẽ đi: ‹ khi đang mở (thu vào), › khi đang thu (mở ra);
  - `aria-label` đổi theo trạng thái ("Thu gọn thanh bên" / "Mở rộng thanh bên"), có `aria-expanded` và `aria-controls` trỏ tới sidebar.
- Không dùng icon nhỏ ở góc sidebar cho việc này.

## Vì sao
Icon panel-left là ký hiệu riêng của vài công cụ thiết kế. Phần lớn người dùng nhìn vào thấy một hình chữ nhật, không đoán được bấm vào sẽ ra sao. Chevron thì ai cũng hiểu: nó chỉ hướng, bấm vào là thứ đó đi theo hướng ấy. Đặt nút ở giữa mép sidebar thì nút nằm ngay trên ranh giới sẽ dịch chuyển, nên vị trí cũng nói lên nó điều khiển cái gì. Icon nhỏ ở góc vừa khó thấy, vừa khó bấm.

## Sai và đúng
**Sai:** Icon panel-left 14px màu xám ở góc trên sidebar. Phải rê chuột mới biết nó làm gì, và khó bấm trúng.
**Đúng:** Nút tròn có chevron ‹ vắt qua giữa mép phải sidebar. Bấm vào thì sidebar thu thành dải icon, chevron quay thành ›.
**Tại sao khác:** Hướng của chevron và vị trí trên mép sidebar cho biết ngay nút làm gì, không cần đọc tooltip. Sau khi thu gọn, cùng nút đó ở cùng chỗ để mở lại.

## Ngoại lệ
- Icon đã là quy ước chung (✕ đóng, ⋯ thêm, kính lúp tìm kiếm) thì dùng bình thường.
- Không có icon nào nhận ra ngay thì dùng chữ, xem `icon-first`.
- Có thể thêm phím tắt (ví dụ `[`) cho thu gọn sidebar, nhưng không thay được nút.

## Cách kiểm
- Che chữ và tooltip, hỏi một người chưa dùng sản phẩm: mỗi icon điều khiển làm gì? Icon nào phải đoán thì đổi.
- Sidebar: nút thu gọn nằm giữa mép, là chevron, đổi hướng theo trạng thái.
- Bàn phím: Tab tới được nút thu gọn; trình đọc màn hình đọc đúng nhãn và trạng thái mở/đóng.
