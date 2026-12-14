---
id: control-placement
name_vi: "Chỗ đặt điều khiển"
rule: "Điều khiển nằm sát thứ nó điều khiển. Không thêm một hàng riêng nếu thứ đang hiện làm nút được, như tên dự án chính là nút đổi dự án."
short: "Điều khiển nằm sát thứ nó điều khiển; không thêm hàng riêng khi thứ đang hiện làm nút được (tên dự án = nút đổi)."
group: controls
kind: pattern
parts: [control-beside-target, no-extra-control-row]
status: approved
review_note: ""
---
## Vì sao
Nút đặt xa thứ nó điều khiển thì người dùng phải bấm thử mới biết.

## Sai và đúng
**Sai:** Nút chuyển tuần nằm cạnh tên chiến dịch, cách lịch cả một khối thống kê. Thêm một hàng "Dự án" lặp lại tên vừa hiện.
**Đúng:** Nút chuyển tuần nằm ngay trên lịch. Tên chiến dịch là nút đổi dự án.
**Tại sao khác:** Nhìn vị trí là biết nút tác động vào đâu, và trang bớt một hàng.
