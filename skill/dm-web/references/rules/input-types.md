<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# input-types — Ô nhập đúng loại
Form · Mẫu giải pháp UX (pattern) · bắt buộc

> Ô nhập khai đúng loại (email, điện thoại, số) và tự điền đúng. Ô mã và tên tài khoản tắt tự sửa, tự viết hoa.

- **Liên quan:** `validate-on-blur`, `vi-number-date-format`, `aligned-form-grid`, `example-placeholder`, `password-manager-friendly`, `red-means-danger`


- **Code và lý do từng phần:** `references/rules/right-input-type.md` (bắt buộc), `references/rules/no-spellcheck-codes.md` (nên)

## Quy tắc
**1. Ô nhập khai đúng type, inputmode, autocomplete** (bắt buộc)

- **Họ tên:** `autocomplete="name"`.
- **Email:** `type="email" autocomplete="email"`.
- **Số điện thoại:** `type="tel" autocomplete="tel"`.
- **Mã xác nhận qua SMS:** `inputmode="numeric" autocomplete="one-time-code"`.
- **Số tiền, số lượng (số nguyên):** `type="text" inputmode="numeric"`.
- **Số có phần thập phân:** `type="text" inputmode="decimal"`.
- **Địa chỉ, tên công ty:** `autocomplete="street-address"`, `autocomplete="organization"`.

- Không dùng `type="number"` cho tiền, số lượng, số điện thoại: theo GOV.UK, người dùng dễ vô tình tăng giảm số khi đang làm việc khác, và ô không báo rõ khi gõ phải ký tự không phải số.
- Tắt kiểm chính tả (`spellcheck="false"`) cho email, mã, tên riêng.
- Ô tiền hiện lại theo kiểu Việt khi rời ô ("2.000.000"), xem `vi-number-date-format`; giá trị gửi đi là số trơn.

**2. Tắt soát chính tả, tự sửa, tự viết hoa ở ô mã và tên tài khoản** (nên)

- Áp cho ô `type="text"` mà giá trị không phải câu chữ: tên tài khoản ("beecenter.edu"), mã lớp, mã giảm giá, mã giới thiệu, đường dẫn rút gọn, mã đơn hàng.
- Đặt đủ ba thuộc tính: `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Ô `type="email"`, `type="url"`, `type="password"` không cần `autocorrect` hay `autocapitalize`: theo MDN, trình duyệt không bao giờ tự viết hoa hay tự sửa ở các loại ô này. Chọn đúng type theo `right-input-type` trước.
- Ô mật khẩu, mã bí mật: đặt thêm `spellcheck="false"` vì MDN ghi nội dung soát chính tả có thể bị gửi cho bên thứ ba.
- Ô câu chữ (tiêu đề bài, nội dung, ghi chú) giữ mặc định: soát chính tả và tự viết hoa đầu câu có ích ở đó.

## Vì sao
Đúng loại thì điện thoại mở đúng bàn phím và trình duyệt điền hộ; sai loại thì người dùng phải gõ và sửa tay.

## Sai và đúng
**Sai:** Ô số điện thoại mở bàn phím chữ. Mã lớp bị tự viết hoa và gạch đỏ như sai chính tả.
**Đúng:** Ô số điện thoại mở bàn phím số. Mã lớp giữ đúng chữ đã gõ, không gạch đỏ.
**Tại sao khác:** Gõ ít hơn và không phải sửa lại thứ máy tự sửa.

## Ngoại lệ
**1. Ô nhập khai đúng type, inputmode, autocomplete** (bắt buộc)

- Ô không hỏi thông tin của chính người dùng (tên chiến dịch, ghi chú bài): không bắt buộc `autocomplete` theo 1.3.5, nhưng vẫn nên đặt type/inputmode đúng.
- Số có thể âm: bỏ `inputmode` vì một số bàn phím số không có dấu trừ (theo GOV.UK).
- Ngày tháng và lựa chọn một-trong-nhiều không nằm trong quy tắc này: theo các quy tắc riêng của dự án (`custom-dropdown`).

**2. Tắt soát chính tả, tự sửa, tự viết hoa ở ô mã và tên tài khoản** (nên)

- Ô tên người ("Nguyễn Thị Lan"): bỏ soát chính tả, nhưng được dùng `autocapitalize="words"`.
- Mã mà hệ thống không phân biệt hoa thường: vẫn tắt tự viết hoa để chữ trên màn khớp chữ người dùng gõ.

## Cách kiểm
**1. Ô nhập khai đúng type, inputmode, autocomplete** (bắt buộc)

- Tìm `type="number"`: mỗi chỗ phải có lý do được ghi lại.
- Mỗi ô hỏi tên, email, số điện thoại, địa chỉ có `autocomplete` đúng giá trị trong danh sách trên.
- Mở trên điện thoại thật, chạm từng ô: email có phím `@`, số điện thoại và số tiền ra bàn phím số.
- Thử tự điền của trình duyệt: các ô tên, email, số điện thoại được điền đúng chỗ.

**2. Tắt soát chính tả, tự sửa, tự viết hoa ở ô mã và tên tài khoản** (nên)

- Tìm các ô tên tài khoản, mã, đường dẫn: mỗi ô `type="text"` có đủ `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Mở form trên điện thoại thật, gõ "beecenter.edu" vào ô tên tài khoản: chữ đầu vẫn là "b", không có gợi ý sửa.
- Trên máy tính, gõ "ielts2026" vào ô mã rồi để con trỏ trong ô: không có gạch lượn sóng đỏ.
- Gõ một câu vào ô nội dung bài: soát chính tả vẫn chạy như cũ.

Nguồn: [W3C — Understanding SC 1.3.5 Identify Input Purpose (AA)](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) · [MDN — HTML attribute: autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete) · [MDN — inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode) · [GOV.UK Design System — Text input: asking for numbers](https://design-system.service.gov.uk/components/text-input/) · [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — HTML attribute: autocapitalize](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize) · [MDN — HTML attribute: autocorrect](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocorrect) · [MDN — HTML attribute: spellcheck](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck)
