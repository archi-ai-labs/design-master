---
id: row-opens-on-click
name_vi: Hàng chỉ có một việc thì bấm cả hàng
rule: "Hàng danh sách chỉ có một việc chính (mở, xem chi tiết) nên là chính điều khiển đó: bấm chỗ nào trên hàng cũng làm, không thêm nút riêng cuối hàng. Rê chuột hay focus thì hàng nổi lên và hiện gợi ý việc sẽ làm. Hàng có nhiều việc thì giữ nút riêng."
short: "Hàng chỉ một việc chính: bấm cả hàng là làm, bỏ nút riêng; hover/focus thì nổi lên, hiện “Mở ›”. Nhiều việc thì giữ nút."
group: controls
kind: pattern
strength: should
origin: user
quote: "Cho tôi hover có animation + bấm được luôn để mở thay vì phải bấm vào button open"
components: [list, button]
interaction: hover
autoplay:
  - [wait, 600]
  - [hover, "text=design-master"]
  - [wait, 1300]
  - [leave, "text=design-master"]
  - [hover, "text=dev-toolkit-mac"]
  - [wait, 1300]
  - [leave, "text=dev-toolkit-mac"]
  - [wait, 500]
related: [no-extra-control-row, hover-lift, delete-on-item, link-vs-button, press-scale]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Hàng mà việc duy nhất là **mở** (phiên, dự án, đơn, bài) thì cả hàng là vùng bấm. Không thêm nút "Open", "Xem" ở cuối hàng.
- Hàng mở trang khác là một `<a href>` bọc cả hàng; mở tại chỗ (drawer, panel) là một `<button>` (`link-vs-button`).
- **Rê chuột hay focus:** hàng nổi lên nhẹ (`hover-lift`) và chữ gợi ý việc sẽ làm ("Mở ›") trượt vào ở cuối hàng. Không rê chuột thì không hiện chữ đó.
- **Bấm:** hàng lún nhẹ (`press-scale`). Focus bằng bàn phím có viền focus rõ quanh cả hàng.
- Tên truy cập của hàng nói cả tên lẫn việc: "Mở phiên design-master".

## Vì sao
Nút nhỏ cuối hàng bắt người dùng nhắm vào một ô bé, trong khi họ đã chỉ vào đúng hàng họ muốn. Cho cả hàng là vùng bấm thì cú bấm nào trên hàng cũng trúng, và danh sách bớt một cột nút giống hệt nhau lặp lại mỗi dòng.

## Sai và đúng
**Sai:** Mỗi hàng phiên có tên, giờ, số lượt và một nút "Open" nhỏ ở cuối. Bấm vào tên không làm gì, phải nhắm đúng nút.
**Đúng:** Cùng ba hàng, không còn nút "Open". Rê chuột vào hàng nào thì hàng đó nổi lên, chữ "Mở ›" trượt vào ở cuối; bấm chỗ nào trên hàng cũng mở.
**Tại sao khác:** Vùng bấm là cả hàng thay vì một nút nhỏ, và danh sách gọn hơn một cột nút.

## Ngoại lệ
- Hàng có từ hai việc trở lên (mở, sửa, xoá) thì giữ nút riêng cho từng việc trên hàng (`delete-on-item`); không biến cả hàng thành vùng bấm chồng lên các nút đó.
- Hàng có ô chọn để làm hàng loạt (`bulk-actions-bar`) thì ô chọn là điều khiển riêng; bấm vào phần còn lại mới mở.
- Bảng để đọc và so sánh số liệu, nơi người dùng hay bôi đen chữ để chép, thì giữ link ở ô tên thay vì cả hàng.
- Màn cảm ứng không có rê chuột: hiện sẵn chevron › ở cuối hàng để biết hàng bấm được.

## Cách kiểm
- Tìm các hàng chỉ có một nút "Open", "Xem", "Chi tiết": đổi thành cả hàng bấm được, bỏ nút.
- Bấm vào tên, vào khoảng trống giữa hàng: đều mở.
- Tab tới hàng: có viền focus quanh cả hàng, Enter mở.
- Trong hàng bấm được không có nút hay link nào lồng bên trong.
