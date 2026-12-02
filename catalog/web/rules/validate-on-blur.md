---
id: validate-on-blur
name_vi: Kiểm định dạng khi rời ô, không báo lỗi khi đang gõ
rule: "Kiểm định dạng một ô khi người dùng rời ô đó, không báo lỗi khi họ đang gõ dở. Lỗi đã hiện thì kiểm lại mỗi lần gõ và tắt ngay khi đúng. Ô bắt buộc còn trống không báo lỗi: nút gửi bị khoá và bong bóng trên nút lo việc đó."
short: "Kiểm định dạng khi rời ô, không khi gõ dở; lỗi đã hiện thì kiểm lại khi gõ, đúng là tắt; ô bắt buộc trống không báo lỗi."
group: form
kind: pattern
strength: should
origin: proposed
components: [input]
interaction: tap
related: [submit-after-required, helpful-error-messages, keep-input-on-error, right-input-type, validation-shake]
autoplay:
  - [type, "input[name=email]", "lan@beecenter"]
  - [wait, 700]
  - [focus, "input[name=phone]"]
  - [wait, 1500]
  - [type, "input[name=email]", "lan@beecenter.vn"]
  - [wait, 1300]
status: approved
review_note: ""
sources:
  - { title: "Baymard — Usability Testing of Inline Form Validation", url: "https://baymard.com/blog/inline-form-validation" }
  - { title: "NN/g — 10 Design Guidelines for Reporting Errors in Forms", url: "https://www.nngroup.com/articles/errors-forms-design-guidelines/" }
---
## Quy tắc
- **Khi nào kiểm:** lúc người dùng rời ô (`blur`), với ô đã có giá trị. Trong lúc gõ không hiện lỗi định dạng.
- **Khi đã có lỗi:** kiểm lại mỗi lần gõ, tắt lỗi **ngay** khi giá trị đúng, không chờ rời ô lần nữa.
- **Ô bắt buộc còn trống:** rời ô trống không phải là lỗi, không tô đỏ. Nút gửi đang khoá và bong bóng "Còn thiếu: …" trên nút đã nói còn thiếu gì (`submit-after-required`).
- **Ô có độ dài cố định** (mã xác nhận 6 số, số điện thoại): có thể kiểm ngay khi gõ đủ số ký tự, không cần chờ rời ô.
- Câu lỗi theo `helpful-error-messages`: dưới ô, đỏ + icon, nói sửa thế nào.
- Lỗi chỉ biết sau khi gửi (trùng tên, máy chủ từ chối) vẫn báo sau khi gửi, cạnh ô liên quan.

## Vì sao
Báo lỗi khi người dùng chưa gõ xong là mắng họ vì một việc họ chưa làm xong. Baymard gọi đó là kiểm tra sớm quá mức và khuyên kiểm khi rời ô, rồi tắt lỗi ngay khi đã sửa đúng. NN/g cũng ghi "không kiểm trước khi nhập xong". Kiểm khi rời ô vẫn báo sớm hơn nhiều so với chờ bấm gửi, nên người dùng sửa lúc còn nhớ ô đó.

## Sai và đúng
**Sai:** Gõ chữ đầu tiên vào ô "Email nhận báo cáo" là dòng đỏ "Cần có dạng tên@miền" hiện ngay, đỏ suốt lúc đang gõ.
**Đúng:** Gõ `lan@beecenter` không có gì đỏ. Chuyển sang ô Số điện thoại thì lỗi mới hiện dưới ô email. Quay lại gõ `lan@beecenter.vn`: lỗi tắt ngay khi email đúng, chưa cần rời ô.
**Tại sao khác:** Người dùng chỉ nghe báo lỗi khi họ nghĩ mình đã xong. Khi họ sửa, lỗi biến mất đúng lúc sửa xong, không còn đỏ oan.

## Ngoại lệ
- Ô cần phản hồi liên tục để người dùng chọn giá trị (độ mạnh mật khẩu, tên tài khoản còn trống hay không): hiện gợi ý trung tính khi gõ, không dùng đỏ cho tới khi rời ô.
- Ô có độ dài cố định: kiểm khi đủ ký tự, như ở phần Quy tắc.

## Cách kiểm
- Gõ chậm một email sai vào ô: không có chữ đỏ nào hiện khi đang gõ.
- Nhấn Tab rời ô: lỗi hiện dưới ô.
- Quay lại ô và sửa đúng: lỗi tắt ngay ở phím cuối cùng, trước khi rời ô.
- Tab qua một ô bắt buộc mà không gõ gì: ô không đỏ; rê chuột hoặc Tab tới nút gửi đang khoá thì bong bóng vẫn nêu tên ô đó.
