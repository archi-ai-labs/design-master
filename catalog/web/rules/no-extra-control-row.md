---
id: no-extra-control-row
name_vi: Không thêm hàng chỉ để chứa điều khiển
rule: "Không thêm một hàng chỉ để chứa điều khiển khi phần tử sẵn có làm được việc đó. Ví dụ: tên dự án chính là nút đổi dự án, chevron ngay sau chữ."
short: "Không thêm một hàng chỉ để chứa điều khiển khi phần tử sẵn có làm được việc đó."
group: controls
kind: pattern
strength: must
origin: user
components: [button, popover, navigation]
interaction: tap
related: [control-beside-target, custom-dropdown, key-control-prominent]
autoplay:
  - [click, "[aria-haspopup=menu]"]
  - [wait, 1200]
  - [click, "[role=menuitemradio]:nth-child(2)"]
  - [wait, 1300]
  - [click, "[aria-haspopup=menu]"]
  - [wait, 800]
  - [click, "[role=menuitemradio]:nth-child(1)"]
  - [wait, 900]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Menu Button pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" }
---
## Quy tắc
Trước khi thêm một hàng mới chỉ để đặt một điều khiển, xem phần tử đang hiển thị thứ đó có tự làm điều khiển được không.
- **Tên dự án / workspace** ở đầu trang chính là nút đổi dự án: chevron ▾ đặt **ngay sau chữ**, bấm vào mở danh sách dự án.
- Nút đó vẫn là nút thật: `aria-haspopup`, `aria-expanded`, tên truy cập nói rõ cả giá trị lẫn việc nó làm ("Chiến dịch Tết, đổi dự án"). Menu mở ra đi được bằng ↑↓, Enter chọn, Esc đóng và trả focus về nút.
- Không đặt thêm hàng "Dự án: [dropdown]" phía trên hay dưới tiêu đề lặp lại đúng cái tên đó.

## Vì sao
Một hàng chỉ chứa điều khiển vừa tốn chỗ theo chiều dọc vừa lặp thông tin: tên dự án xuất hiện hai lần, một lần ở tiêu đề, một lần trong dropdown. Người dùng phải tự hiểu hai thứ đó là một. Khi chính tiêu đề là nút, thứ người dùng đang nhìn (tên dự án) cũng là chỗ để đổi nó. Không phải tìm thêm điều khiển nào.

## Sai và đúng
**Sai:** Trên tiêu đề "Chiến dịch Tết" có thêm hàng "Dự án: [Chiến dịch Tết ▾]". Tên dự án hiện hai lần, nội dung bị đẩy xuống một hàng.
**Đúng:** Tiêu đề "Chiến dịch Tết ▾" là nút. Bấm vào mở danh sách dự án, chọn xong tiêu đề đổi theo. Không có hàng thừa.
**Tại sao khác:** Một chỗ hiển thị, một chỗ điều khiển, và đó là cùng một chỗ. Màn hình gọn hơn một hàng, tên không bị lặp.

## Ngoại lệ
- Điều khiển cần nhiều lựa chọn cùng lúc (thanh lọc nhiều tiêu chí) thì một thanh riêng là hợp lý, xem `compact-filter-bar`.
- Điều khiển quan trọng nhất trang (ví dụ trạng thái duyệt) cần nổi bật và có nhãn riêng, xem `key-control-prominent`. Không nhét nó vào chữ thường.

## Cách kiểm
- Tìm các hàng chỉ có một nhãn + một điều khiển. Giá trị của điều khiển đó đã hiện ở đâu đó trên màn hình chưa? Nếu có, gộp điều khiển vào chỗ đó.
- Tiêu đề kiêm nút: có chevron ngay sau chữ, có trạng thái hover/focus, đọc được bằng trình đọc màn hình là một nút mở menu.
