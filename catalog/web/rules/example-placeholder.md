---
id: example-placeholder
name_vi: Ô nhập nào cũng có placeholder ví dụ
rule: "Mọi input và textarea có placeholder là một ví dụ cụ thể, bắt đầu bằng \"VD:\" (VD: @beecenter.edu). Placeholder không thay nhãn và không chỉ nhắc lại nhãn."
short: "Mọi input, textarea có placeholder là ví dụ cụ thể bắt đầu bằng “VD:”; không thay nhãn, không chỉ nhắc lại nhãn."
group: content
kind: content
strength: must
origin: user
components: [input]
interaction: static
related: [one-ui-language, aligned-form-grid, required-mark-warm]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Placeholders in Form Fields Are Harmful", url: "https://www.nngroup.com/articles/form-design-placeholders/" }
---
## Quy tắc
Mọi `input` và `textarea` có placeholder là **một giá trị mẫu cụ thể**, mở đầu bằng "VD:":
- Tên tài khoản: "VD: @beecenter.edu"
- Đường dẫn: "VD: tiktok.com/@beecenter.edu"
- Tiêu đề bài: "VD: Ra mắt khoá IELTS tháng 12"

Nhãn vẫn luôn hiện phía trên ô. Placeholder chỉ cho biết **giá trị trông thế nào** (định dạng, độ dài, có `@` hay không).

## Vì sao
Nhãn nói ô cần gì, ví dụ cho thấy điền thế nào. "Tên tài khoản" có `@` không? Đường dẫn có `https://` không? Một ví dụ trả lời ngay mà không cần thêm dòng hướng dẫn. Ô trống không có gợi ý bắt người dùng đoán, rồi sửa khi bị báo sai định dạng.

## Sai và đúng
**Sai:** Form "Lên lịch bài" có ba ô với nhãn rõ ràng nhưng ô trống trơn. Người dùng không biết ngày ghi kiểu gì, hashtag có cần dấu `#` không.
**Đúng:** Cùng form, mỗi ô có ví dụ mờ: "VD: Ra mắt khoá IELTS tháng 12", "VD: 05/12/2026 19:30", "VD: #ielts #hoctienganh".
**Tại sao khác:** Người dùng thấy định dạng mong đợi trước khi gõ, nên điền đúng ngay lần đầu.

## Ngoại lệ
- Ô đã có giá trị sẵn (sửa bản ghi): placeholder không hiện, không sao, nhưng vẫn khai để khi xoá trắng còn gợi ý.
- Ô mật khẩu, ô mã OTP: không đưa ví dụ trông như giá trị thật; ghi yêu cầu (độ dài, ký tự) ở dòng mô tả dưới ô.
- Ô tìm lớn ở đầu trang có ví dụ **tự gõ, tự xoá** lần lượt (gợi ý những gì tìm được): không cần chữ "VD:" ở đầu, vì chuyển động gõ đã cho thấy đó là ví dụ. Gõ đủ chậm để đọc kịp (Bee Center dùng trung bình 110 ms một ký tự, xoá 45 ms), mỗi lượt chạy dưới 5 giây rồi đứng yên (WCAG 2.2.2), bấm vào ô thì dừng, giảm chuyển động thì chỉ hiện một ví dụ đứng yên. Chỉ áp cho ô tìm lớn ở đầu trang, không cho ô nhập trong form.
- Placeholder kiểu "Nhập tên tài khoản" chỉ nhắc lại nhãn, không phải ví dụ, nên không đạt quy tắc này.

## Cách kiểm
- Tìm mọi `<input` (trừ `hidden`, `checkbox`, `radio`) và `<textarea`: phải có `placeholder` bắt đầu bằng "VD:" (trừ ô tìm lớn tự gõ ví dụ, theo Ngoại lệ).
- Mỗi ô có nhãn hiện thật (`<label>` hoặc `aria-labelledby`), không dùng placeholder thay nhãn.
- Ví dụ phải hợp lệ: dán nguyên ví dụ vào ô thì form chấp nhận.
