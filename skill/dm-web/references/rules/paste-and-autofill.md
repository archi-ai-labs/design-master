<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# paste-and-autofill — Dán và tự điền được
Form · Mẫu giải pháp UX (pattern) · cố định (DESIGN.md không ghi đè được)

> Không chặn dán ở bất kỳ ô nào. Form đăng nhập để trình quản lý mật khẩu tự điền được.

- **Liên quan:** `right-input-type`, `char-limit-counter`, `keep-input-on-error`, `example-placeholder`, `no-spellcheck-codes`, `submit-after-required`


- **Code và lý do từng phần:** `references/rules/allow-paste.md` (cố định), `references/rules/password-manager-friendly.md` (cố định)

## Quy tắc
**1. Không chặn dán vào ô nhập** (cố định)

- Không chặn sự kiện dán: không `onPaste={e => e.preventDefault()}`, không xoá giá trị vừa dán, không hiện "Vui lòng tự gõ".
- Áp cho mọi ô, nhất là ô mật khẩu, ô mã xác nhận (OTP, mã 2 lớp) và ô "Nhập lại email".
- Ô mã xác nhận chia thành nhiều ô một chữ số: dán cả dãy vào ô đầu thì điền đủ các ô, không chỉ giữ chữ số đầu.
- Chữ dán vào có khoảng trắng thừa ở đầu, cuối (hay gặp khi chép từ tin nhắn): tự cắt đi trước khi kiểm, không báo lỗi vì nó.
- Ô có giới hạn ký tự: dán quá giới hạn vẫn giữ đủ chữ, theo `char-limit-counter`.

**2. Form đăng nhập, đăng ký để trình quản lý mật khẩu điền được** (cố định)

- Đặt các ô trong một `<form>` thật có `<button type="submit">`. MDN ghi trình duyệt có thể chỉ tự điền ô có `name`/`id`, nằm trong `<form>` có nút gửi.
- Ô tài khoản (email hay tên đăng nhập): `autocomplete="username"`. Trên form đăng nhập, đăng ký, giá trị này thay cho `autocomplete="email"` của `right-input-type`; ô vẫn `type="email"`.
- Ô mật khẩu khi đăng nhập: `autocomplete="current-password"`. Ô mật khẩu mới và ô nhập lại mật khẩu mới (đăng ký, đổi mật khẩu): `autocomplete="new-password"`.
- `name` và `id` cố định, không sinh ngẫu nhiên mỗi lần tải trang; form đăng nhập và form đăng ký dùng `id` khác nhau (theo web.dev).
- Không đặt `autocomplete="off"` trên ô tài khoản hay mật khẩu, không xoá giá trị trình duyệt vừa điền, không đổi tên ô để né tự điền.
- Đăng nhập hai bước (email trước, mật khẩu sau): giữ chung một `<form>`, chỉ ẩn hiện từng ô, để trình quản lý mật khẩu vẫn thấy cặp tài khoản và mật khẩu.
- Ô mã xác nhận theo `right-input-type` (`one-time-code`) và luôn dán được theo `allow-paste`.

## Vì sao
Bắt nhớ và gõ lại mật khẩu hay mã là rào cản với nhiều người, và đẩy họ sang mật khẩu dễ đoán.

## Sai và đúng
**Sai:** Ô mã xác nhận báo "Không được dán", mật khẩu phải nhớ và gõ lại.
**Đúng:** Dán một lần là đủ 6 số. Ô mật khẩu có gợi ý dùng mật khẩu đã lưu.
**Tại sao khác:** Đăng nhập không cần trí nhớ và không gõ nhầm.

## Ngoại lệ
**1. Không chặn dán vào ô nhập** (cố định)

- Không có ngoại lệ cho ô mật khẩu hay mã xác nhận.
- Ô nhập lại để xác nhận ("Gõ tên dự án để xoá") vẫn cho dán; muốn người dùng dừng lại suy nghĩ thì dùng dialog xác nhận theo `confirm-delete-and-edit`, không chặn dán.

**2. Form đăng nhập, đăng ký để trình quản lý mật khẩu điền được** (cố định)

- Màn quản trị đặt mật khẩu cho người khác: dùng `new-password`, không dùng `current-password`.

## Cách kiểm
**1. Không chặn dán vào ô nhập** (cố định)

- Tìm trong code `onPaste`, `paste` và `preventDefault`: không chỗ nào chặn dán.
- Chép một mật khẩu rồi dán vào ô mật khẩu: giá trị vào đủ.
- Chép "482913" kèm dấu cách ở đầu rồi dán vào ô mã: ô nhận 482913, không báo lỗi.
- Ô mã chia 6 ô: dán cả dãy vào ô đầu, cả 6 ô được điền.
- Dùng trình quản lý mật khẩu điền form đăng nhập: không có ô nào bị xoá hay chặn.

**2. Form đăng nhập, đăng ký để trình quản lý mật khẩu điền được** (cố định)

- Mở form đăng nhập trên trình duyệt đã lưu mật khẩu cho trang: bấm vào ô tài khoản thì có gợi ý tự điền.
- Đăng nhập thử bằng tài khoản mới: trình duyệt hỏi lưu mật khẩu.
- Mở form đăng ký hoặc đổi mật khẩu: trình duyệt gợi ý mật khẩu mạnh, không điền mật khẩu cũ.
- Xem mã: mỗi ô có `name`/`id` cố định và đúng giá trị `autocomplete`; không có `autocomplete="off"` trên ô đăng nhập.
- Tải lại trang hai lần: `name`, `id` của các ô không đổi.

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WCAG 2.2 Understanding 3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) · [web.dev — Sign-in form best practices](https://web.dev/articles/sign-in-form-best-practices) · [MDN — HTML attribute: autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)
