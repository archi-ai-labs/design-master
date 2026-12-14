---
id: confirm-changes
name_vi: "Xác nhận khi xoá và sửa"
rule: "Xoá và lưu thay đổi hỏi lại bằng hộp thoại, nói rõ mất hay đổi gì. Dự án có hoàn tác thật thì xoá ngay kèm nút Hoàn tác; việc không đảo ngược được vẫn hỏi."
short: "Xoá, lưu thay đổi hỏi lại bằng hộp thoại nói rõ mất, đổi gì; có hoàn tác thật thì làm ngay kèm nút Hoàn tác."
group: confirm
kind: pattern
parts: [confirm-delete-and-edit, undo-instead-of-confirm]
status: approved
review_note: ""
---
## Vì sao
Người dùng cần một cơ hội dừng lại trước khi mất dữ liệu, hoặc một cách lấy lại ngay sau đó.

## Sai và đúng
**Sai:** Hộp thoại của trình duyệt hỏi "Bạn có chắc không?", không nói xoá gì.
**Đúng:** Hộp thoại ghi "Xoá Hoá đơn #1042?" và mất những gì, con trỏ nằm ở Huỷ. Dự án có thùng rác thì xoá ngay và có nút Hoàn tác.
**Tại sao khác:** Quyết định có đủ thông tin, hoặc sửa lại được.
