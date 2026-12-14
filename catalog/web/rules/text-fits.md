---
id: text-fits
name_vi: "Chữ dài hay ngắn đều không vỡ khung"
rule: "Chữ người dùng nhập phải ổn khi rất ngắn, rất dài và trống. Chữ dài xuống tối đa 2 dòng; bị cắt thì rê chuột hoặc Tab tới xem được đầy đủ. Chữ không đẩy nút ra khỏi khung, số không bị cắt. Nhãn, tên ngắn do mình viết nằm trên một dòng."
short: "Chữ người dùng nhập ổn khi ngắn, dài, trống; dài thì ≤ 2 dòng, bị cắt vẫn xem đủ; nhãn ngắn mình viết nằm một dòng."
group: layout
kind: pattern
parts: [truncate-with-full-text, min-width-truncate, resilient-content-length, labels-fit-one-line]
status: approved
review_note: ""
---
## Vì sao
Dữ liệu thật không bao giờ gọn như dữ liệu mẫu, và chỗ vỡ chỉ lộ ra khi đã có người dùng.

## Sai và đúng
**Sai:** Tên chiến dịch dài đẩy nút Sửa ra ngoài khung. Dòng chưa đặt tên chỉ là một khoảng trắng.
**Đúng:** Tên dài xuống hai dòng và xem được đầy đủ, nút Sửa đứng yên. Dòng trống ghi "chưa đặt tên".
**Tại sao khác:** Mọi dòng đều bấm được và đọc được, dù nội dung là gì.
