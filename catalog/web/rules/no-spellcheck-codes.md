---
id: no-spellcheck-codes
name_vi: Tắt soát chính tả, tự sửa, tự viết hoa ở ô mã và tên tài khoản
rule: "Ô type=text chứa tên tài khoản, mã (mã lớp, mã giảm giá), đường dẫn rút gọn hay mã nội bộ đặt spellcheck=\"false\", autocorrect=\"off\", autocapitalize=\"none\", để bàn phím không tự viết hoa, tự sửa và không gạch đỏ chữ đúng."
short: "Ô nhập tên tài khoản, mã, đường dẫn rút gọn đặt `spellcheck=\"false\"` `autocorrect=\"off\"` `autocapitalize=\"none\"`."
group: form
kind: guideline
strength: should
origin: proposed
components: [input]
interaction: tap
related: [right-input-type, password-manager-friendly, example-placeholder, red-means-danger]
autoplay:
  - [type, "input[name=handle]", "beecenter.edu"]
  - [wait, 500]
  - [type, "input[name=coupon]", "ielts2026"]
  - [wait, 1800]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — HTML attribute: autocapitalize", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize" }
  - { title: "MDN — HTML attribute: autocorrect", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocorrect" }
  - { title: "MDN — HTML attribute: spellcheck", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck" }
---
## Quy tắc
- Áp cho ô `type="text"` mà giá trị không phải câu chữ: tên tài khoản ("beecenter.edu"), mã lớp, mã giảm giá, mã giới thiệu, đường dẫn rút gọn, mã đơn hàng.
- Đặt đủ ba thuộc tính: `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Ô `type="email"`, `type="url"`, `type="password"` không cần `autocorrect` hay `autocapitalize`: theo MDN, trình duyệt không bao giờ tự viết hoa hay tự sửa ở các loại ô này. Chọn đúng type theo `right-input-type` trước.
- Ô mật khẩu, mã bí mật: đặt thêm `spellcheck="false"` vì MDN ghi nội dung soát chính tả có thể bị gửi cho bên thứ ba.
- Ô câu chữ (tiêu đề bài, nội dung, ghi chú) giữ mặc định: soát chính tả và tự viết hoa đầu câu có ích ở đó.

## Vì sao
Bàn phím điện thoại tự viết hoa chữ đầu và tự "sửa" từ lạ, nên "beecenter.edu" thành "Beecenter.edu" và mã đúng thành mã sai mà người dùng không để ý. MDN ghi Chrome và Safari mặc định tự viết hoa đầu câu khi không khai `autocapitalize`, và ô sửa được mặc định bật tự sửa. Gạch đỏ dưới một tên tài khoản đúng làm người dùng tưởng mình gõ sai.

## Sai và đúng
**Sai:** Form "Thêm kênh": ô Tên tài khoản và ô Mã ưu đãi để mặc định. Gõ "beecenter.edu" thì thành "Beecenter.edu", gõ "ielts2026" thì thành "Ielts2026", và cả hai bị gạch lượn sóng đỏ như lỗi chính tả.
**Đúng:** Cùng form, hai ô đặt `spellcheck="false" autocorrect="off" autocapitalize="none"`. Chữ giữ đúng như gõ: "beecenter.edu", "ielts2026", không có gạch đỏ.
**Tại sao khác:** Giá trị gửi đi đúng từng ký tự người dùng gõ, và màu đỏ chỉ còn cho lỗi thật. Demo mô phỏng việc tự viết hoa và gạch đỏ của bàn phím điện thoại; trên máy tính bàn phím thật không tự viết hoa.

## Ngoại lệ
- Ô tên người ("Nguyễn Thị Lan"): bỏ soát chính tả, nhưng được dùng `autocapitalize="words"`.
- Mã mà hệ thống không phân biệt hoa thường: vẫn tắt tự viết hoa để chữ trên màn khớp chữ người dùng gõ.

## Cách kiểm
- Tìm các ô tên tài khoản, mã, đường dẫn: mỗi ô `type="text"` có đủ `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Mở form trên điện thoại thật, gõ "beecenter.edu" vào ô tên tài khoản: chữ đầu vẫn là "b", không có gợi ý sửa.
- Trên máy tính, gõ "ielts2026" vào ô mã rồi để con trỏ trong ô: không có gạch lượn sóng đỏ.
- Gõ một câu vào ô nội dung bài: soát chính tả vẫn chạy như cũ.
