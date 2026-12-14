---
id: list-tools
name_vi: "Danh sách quản lý có tìm, lọc, sắp xếp"
rule: "Danh sách quản lý có tìm không dấu, lọc và sắp xếp ngay từ bản đầu; việc cần xử lý lên trên. Bộ lọc gom một thanh, mỗi bộ lọc là dropdown kèm số lượng; đang bật thì hiện chip gỡ được. Danh sách để đọc có phân loại, tìm và lọc theo phân loại."
short: "Danh sách quản lý: tìm không dấu, lọc, sắp xếp, bộ lọc một thanh có chip gỡ; danh sách để đọc có phân loại, tìm, lọc."
group: filter
kind: pattern
parts: [managed-list-tools, compact-filter-bar, hide-inapplicable-filters, settings-apart-from-filters, reader-lists-browsable]
motion: [list-add-remove]
status: approved
review_note: ""
---
## Vì sao
Người quản lý mở danh sách để tìm đúng một người hay một nhóm cần xử lý, không phải để đọc từ trên xuống.

Lọc, thêm hay xoá dòng thì danh sách dùng hiệu ứng `list-add-remove`. Lưới thẻ muốn dời mượt khi lọc thì dùng `filter-layout-shift`, tiết chế trong app quản lý.

## Sai và đúng
**Sai:** Tám viên nhãn giống nhau trên đầu, có viên mờ không bấm được. Muốn biết ai sắp hết hạn phải đọc từng dòng.
**Đúng:** Một ô tìm, một bộ lọc tình trạng, một nút sắp xếp; tuỳ chọn hiển thị nằm riêng ở ⚙. Người sắp hết hạn đứng trên cùng.
**Tại sao khác:** Câu hỏi hằng ngày trả lời bằng một lần bấm, dù danh sách có 10 hay 1.000 dòng.
