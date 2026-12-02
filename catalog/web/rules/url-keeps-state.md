---
id: url-keeps-state
name_vi: Bộ lọc, tab, trang nằm trong URL
rule: "Bộ lọc, sắp xếp, tab, số trang và dialog mở bằng deep link được ghi vào URL. Mỗi thay đổi người dùng coi là 'sang màn khác' tạo một mục lịch sử, để Back trả về đúng trạng thái trước."
short: "Bộ lọc, sắp xếp, tab, số trang, dialog deep link ghi vào URL; mỗi lần “sang màn khác” tạo một mục lịch sử cho Back."
group: hierarchy
kind: pattern
strength: should
origin: proposed
components: [page, tabs, list, navigation]
interaction: tap
related: [link-vs-button, compact-filter-bar, entry-form-in-dialog, no-dead-ends, page-crossfade]
autoplay:
  - [click, "text=Chờ duyệt"]
  - [wait, 1400]
  - [click, "text=Quay lại"]
  - [wait, 1700]
status: approved
review_note: ""
sources:
  - { title: "Baymard — 4 Design Patterns That Violate 'Back' Button UX Expectations", url: "https://baymard.com/blog/back-button-expectations" }
  - { title: "NN/g — User Control and Freedom (Usability Heuristic #3)", url: "https://www.nngroup.com/articles/user-control-and-freedom/" }
---
## Quy tắc
- Ghi vào URL (query hoặc đường dẫn): bộ lọc, sắp xếp, tab đang mở, số trang, từ khoá tìm.
- Đổi bộ lọc, tab, trang: thêm mục lịch sử (`router.push`). Back trả về trạng thái ngay trước.
- Gõ từng chữ trong ô tìm: thay mục hiện tại (`router.replace`), không tạo một mục mỗi phím.
- Trang đọc trạng thái **từ URL** khi tải. Dán URL sang tab khác hay gửi cho đồng nghiệp: thấy đúng màn đó.
- Dialog, drawer mở bằng deep link (xem `entry-form-in-dialog`): Back đóng nó, không rời trang.
- Từ trang chi tiết bấm Back: về đúng chỗ đã cuộn trong danh sách.
- Tên tham số đọc được, không dấu: `?status=pending-review`, không phải `?f=2`.

## Vì sao
Người dùng coi mỗi lần đổi bộ lọc hay tab là sang một màn mới, nên họ bấm Back để quay lại màn trước. Nếu trạng thái không nằm trong URL, Back đưa họ ra khỏi trang và mất hết lựa chọn. URL giữ trạng thái còn cho phép tải lại, đánh dấu và chia sẻ đúng màn đang xem.

## Sai và đúng
**Sai:** Trong "Lịch đăng", bấm tab trạng thái "Chờ duyệt": danh sách đổi theo nhưng địa chỉ vẫn là `/schedule`. Bấm Back thì ra hẳn trang "Tổng quan", tab vừa chọn mất.
**Đúng:** Bấm tab "Chờ duyệt": địa chỉ thành `/schedule?status=pending-review`. Bấm Back thì vẫn ở Lịch đăng, trở lại tab "Tất cả".
**Tại sao khác:** Back làm đúng điều người dùng chờ đợi: lùi một bước, không lùi cả trang. Cùng URL đó dán sang tab trình duyệt khác vẫn mở ra đúng danh sách đó.

## Ngoại lệ
- Trạng thái tạm thời không ai muốn quay lại (rê chuột, mở/đóng tooltip, dropdown đang mở) không ghi vào URL.
- Dữ liệu nhạy cảm (email, số điện thoại người dùng gõ vào) không đưa lên URL.
- Bước trong form nhiều bước: Back về bước trước, nhưng phải giữ dữ liệu đã nhập.

## Cách kiểm
- Chọn một bộ lọc, đổi tab, sang trang 2: thanh địa chỉ đổi theo mỗi lần.
- Bấm Back từng lần: lùi đúng từng bước, không ra khỏi trang ngay.
- Sao chép URL, mở tab ẩn danh: thấy đúng bộ lọc, tab, trang đó.
- Gõ một từ trong ô tìm rồi bấm Back một lần: không phải lùi qua từng chữ.
