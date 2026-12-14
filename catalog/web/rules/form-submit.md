---
id: form-submit
name_vi: "Nút gửi form"
rule: "Nút gửi luôn hiện, khoá khi còn thiếu ô bắt buộc và nói rõ thiếu gì. Đang gửi thì khoá và đổi chữ “Đang lưu…”. Enter gửi như bấm nút."
short: "Nút gửi luôn hiện, khoá khi thiếu ô bắt buộc và nói thiếu gì; đang gửi thì khoá, “Đang lưu…”; Enter gửi như bấm."
group: form
kind: pattern
parts: [submit-after-required, busy-submit, enter-submits]
status: approved
review_note: ""
---
## Vì sao
Một nút gửi phải trả lời được ba câu: còn thiếu gì, đã nhận chưa, và gõ xong thì bấm gì.

## Sai và đúng
**Sai:** Nút Tạo bài mờ đi, không nói còn thiếu ô nào.
**Đúng:** Chưa đủ thì nút khoá kèm "Còn thiếu: Ngày đăng". Đang gửi thì ghi "Đang lưu…". Đủ rồi thì bấm hoặc Enter đều gửi.
**Tại sao khác:** Lúc nào nhìn nút cũng biết việc tiếp theo là gì.
