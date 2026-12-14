---
id: managed-list-tools
name_vi: Danh sách quản lý phải tìm, lọc, sắp xếp được
rule: "Mọi danh sách để quản lý (thành viên, đơn, đăng ký, tài liệu…) có đủ ba thứ ngay từ bản đầu: ô tìm không cần dấu, bộ lọc theo tình trạng, và sắp xếp. Việc cần xử lý xếp lên đầu. Không đợi dữ liệu nhiều mới thêm."
short: "Danh sách để quản lý có đủ tìm (không cần dấu), lọc theo tình trạng, sắp xếp ngay từ bản đầu; việc cần xử lý lên trên."
group: filter
kind: pattern
strength: must
origin: user
quote: "Chư có filter hay search hay sort cho giao diện thành viên đây là thiếu sót cực lớn của thiết kế cần khắc phục trong luật"
components: [list, input]
interaction: tap
related: [compact-filter-bar, sort-state-visible, url-keeps-state, analytics-order]
autoplay:
  - [click, "[data-value=expiring]"]
  - [wait, 1300]
  - [click, "[data-value=name]"]
  - [wait, 1300]
  - [click, "[data-value=all]"]
  - [wait, 900]
status: approved
review_note: ""
sources:
  - { title: "Nielsen Norman Group — Data Tables: Four Major User Tasks", url: "https://www.nngroup.com/articles/data-tables/" }
---
## Quy tắc
- **Tìm:** một ô tìm trên mọi trường người dùng hay nhớ (tên, email, số điện thoại, ghi chú). Gõ không dấu vẫn ra, khớp từ đầu mỗi từ.
- **Lọc:** ít nhất một bộ lọc theo tình trạng, vì đó là câu hỏi hằng ngày ("ai sắp hết hạn?"). Cách trình bày theo `compact-filter-bar`.
- **Sắp xếp:** mặc định đưa việc cần xử lý lên đầu; thêm tên và ngày. Cách trình bày theo `sort-state-visible`.
- **Không có kết quả** thì nói rõ và có nút xem lại tất cả. Luôn hiện số kết quả trên tổng số.
- Dựng ba thứ này một lần thành phần dùng chung, mọi danh sách trong sản phẩm dùng lại.

## Vì sao
Người quản lý mở danh sách để tìm đúng một người hoặc một nhóm cần xử lý, không phải để đọc từ trên xuống. Bản đầu thường chỉ có vài dòng mẫu nên thiếu công cụ không lộ ra; tới khi có dữ liệu thật thì trang không dùng được.

## Sai và đúng
**Sai:** Trang thành viên đổ ra một danh sách theo thứ tự thêm vào. Muốn biết ai sắp hết hạn phải đọc từng dòng.
**Đúng:** Trên danh sách có ô tìm, bộ lọc "Sắp hết hạn 2" và nút sắp xếp. Người sắp hết hạn đã nằm trên cùng.
**Tại sao khác:** Câu hỏi hằng ngày trả lời bằng một lần bấm, dù danh sách có 10 hay 1.000 dòng.

## Ngoại lệ
- Danh sách chắc chắn không quá 5 dòng: ẩn thanh công cụ, tự hiện khi dài hơn.
- Danh sách có thứ tự cố định mang ý nghĩa (các bước, các tuần của lộ trình): không cần sắp xếp, vẫn cần tìm khi dài.

## Cách kiểm
- Mở từng trang danh sách trong khu quản trị: đếm đủ ô tìm, bộ lọc tình trạng, sắp xếp.
- Gõ tên không dấu ("ha") ra đúng người ("Hà"), không ra người khác ("Thanh").
- Lọc tới khi trống: có câu nói rõ và nút xem tất cả.
