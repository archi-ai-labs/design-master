---
id: sticky-table-header
name_vi: Bảng dài giữ dòng tiêu đề khi cuộn
rule: "Bảng dài hơn khung nhìn giữ dòng tiêu đề cột cố định ở mép trên khi cuộn (position: sticky), để đọc hàng nào cũng biết cột nào là gì."
short: "Bảng dài hơn khung nhìn giữ dòng tiêu đề cột dính ở mép trên khi cuộn (`position: sticky`)."
group: data
kind: pattern
strength: should
origin: proposed
components: [list]
interaction: auto
related: [numbers-right-aligned, sort-state-visible, reflow-320]
autoplay:
  - [wait, 500]
  - [scroll, ".k-scroller", end, 2600]
  - [wait, 1000]
  - [scroll, ".k-scroller", start, 1200]
  - [wait, 600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Data Tables: Four Major User Tasks", url: "https://www.nngroup.com/articles/data-tables/" }
---
## Quy tắc
- Bảng có thể dài hơn màn hình thì dòng tiêu đề cột **dính ở mép trên** vùng cuộn khi cuộn xuống.
- Dùng `position: sticky; top: 0` trên `th` (hoặc `thead`), kèm **nền đặc** và đường kẻ dưới để hàng dữ liệu không lộ qua.
- Bảng rộng hơn màn hình, có cột đầu là tên hàng: cố định cả cột đầu (`left: 0`).
- Tiêu đề vẫn là `th scope="col"` thật trong `thead`, không phải một hàng `div` giả đặt ngoài bảng.
- Đặt `top` bằng chiều cao của thanh đầu trang nếu thanh đó cũng dính, để tiêu đề không bị che.

## Vì sao
Cuộn qua vài hàng là người đọc quên cột thứ ba là gì, và phải cuộn ngược lên để đối chiếu. NN/g khuyên cố định dòng tiêu đề (và cột tiêu đề) khi bảng lớn hơn màn hình, vì nó giúp quét bảng. Với cột toàn ngày tháng hay trạng thái giống nhau, thiếu tiêu đề là đọc nhầm cột.

## Sai và đúng
**Sai:** Lịch đăng tháng 12 dài 12 hàng. Cuộn xuống, dòng "Ngày / Bài đăng / Kênh / Trạng thái" trôi mất, các hàng dưới chỉ còn chữ không nhãn.
**Đúng:** Cùng bảng, dòng tiêu đề dính ở mép trên khung cuộn, nền đặc, có đường kẻ dưới. Hàng nào cũng nằm ngay dưới nhãn cột của nó.
**Tại sao khác:** Người đọc không phải nhớ thứ tự cột hay cuộn ngược lên; nhãn luôn ở trong tầm mắt cùng dữ liệu.

## Ngoại lệ
- Bảng ngắn, luôn nằm trọn trong một màn hình: không cần.
- Không dính tiêu đề vào một vùng cuộn lồng trong trang đã cuộn, nếu làm vậy tạo ra hai thanh cuộn chồng nhau; ưu tiên dính theo cuộn của trang.

## Cách kiểm
- Mở bảng dài nhất, cuộn xuống giữa bảng: dòng tiêu đề vẫn hiện ở mép trên.
- Nhìn dưới dòng tiêu đề khi đang cuộn: không thấy chữ của hàng dữ liệu lộ qua.
- Có thanh đầu trang dính: tiêu đề bảng nằm ngay dưới, không bị che.
- Kiểm tra HTML: tiêu đề là `th` trong `thead`, không phải hàng giả.
