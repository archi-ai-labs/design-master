---
id: form-errors
name_vi: "Lỗi trong form"
rule: "Rời ô mới báo lỗi, ngay dưới ô, nói cách sửa. Gửi lỗi thì giữ nguyên mọi thứ đã nhập và đưa con trỏ tới ô sai."
short: "Rời ô mới báo lỗi, ngay dưới ô, nói cách sửa; gửi lỗi thì giữ mọi thứ đã nhập, đưa con trỏ tới ô sai."
group: form
kind: pattern
parts: [helpful-error-messages, keep-input-on-error, validate-on-blur]
status: approved
review_note: ""
---
## Vì sao
Lỗi chỉ có ích khi chỉ đúng chỗ và không bắt làm lại từ đầu.

## Sai và đúng
**Sai:** Một dòng "Dữ liệu không hợp lệ" ở đầu form, và mọi ô bị xoá trắng.
**Đúng:** Ngày sinh viền đỏ, ngay dưới ghi "Tháng 2 không có ngày 31" kèm ví dụ. Họ tên đã nhập vẫn còn.
**Tại sao khác:** Sửa đúng một ô là xong.
