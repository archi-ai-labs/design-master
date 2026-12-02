---
id: password-manager-friendly
name_vi: Form đăng nhập, đăng ký để trình quản lý mật khẩu điền được
rule: "Form đăng nhập, đăng ký, đổi mật khẩu là <form> thật có nút gửi. Ô tài khoản autocomplete=\"username\", ô mật khẩu \"current-password\" hoặc \"new-password\", name/id cố định. Không tắt tự điền, không chặn trình quản lý mật khẩu."
short: "Form đăng nhập, đăng ký, đổi mật khẩu là `<form>` thật, autocomplete username, current-/new-password; không tắt tự điền."
group: form
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [input, button]
interaction: tap
related: [allow-paste, right-input-type, no-spellcheck-codes, submit-after-required, keep-input-on-error]
autoplay:
  - [focus, "[data-account]"]
  - [wait, 1200]
  - [click, "[data-autofill]"]
  - [wait, 1800]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WCAG 2.2 Understanding 3.3.8 Accessible Authentication (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html" }
  - { title: "web.dev — Sign-in form best practices", url: "https://web.dev/articles/sign-in-form-best-practices" }
  - { title: "MDN — HTML attribute: autocomplete", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete" }
---
## Quy tắc
- Đặt các ô trong một `<form>` thật có `<button type="submit">`. MDN ghi trình duyệt có thể chỉ tự điền ô có `name`/`id`, nằm trong `<form>` có nút gửi.
- Ô tài khoản (email hay tên đăng nhập): `autocomplete="username"`. Trên form đăng nhập, đăng ký, giá trị này thay cho `autocomplete="email"` của `right-input-type`; ô vẫn `type="email"`.
- Ô mật khẩu khi đăng nhập: `autocomplete="current-password"`. Ô mật khẩu mới và ô nhập lại mật khẩu mới (đăng ký, đổi mật khẩu): `autocomplete="new-password"`.
- `name` và `id` cố định, không sinh ngẫu nhiên mỗi lần tải trang; form đăng nhập và form đăng ký dùng `id` khác nhau (theo web.dev).
- Không đặt `autocomplete="off"` trên ô tài khoản hay mật khẩu, không xoá giá trị trình duyệt vừa điền, không đổi tên ô để né tự điền.
- Đăng nhập hai bước (email trước, mật khẩu sau): giữ chung một `<form>`, chỉ ẩn hiện từng ô, để trình quản lý mật khẩu vẫn thấy cặp tài khoản và mật khẩu.
- Ô mã xác nhận theo `right-input-type` (`one-time-code`) và luôn dán được theo `allow-paste`.

## Vì sao
Trình quản lý mật khẩu chỉ điền và lưu được khi nhận ra ô nào là tài khoản, ô nào là mật khẩu; nhận sai thì người dùng phải nhớ và gõ tay mật khẩu dài. WCAG 2.2 tiêu chí 3.3.8 (mức AA) ghi rõ: chặn trình duyệt và trình quản lý mật khẩu điền vào ô đăng nhập là trượt chuẩn. `new-password` còn giúp trình duyệt không điền nhầm mật khẩu cũ và gợi ý mật khẩu mạnh (MDN).

## Sai và đúng
**Sai:** Form "Đăng nhập Bee Center" có ô Email `type="text" name="f_1" autocomplete="off"` và ô Mật khẩu `name="f_2"`, không nằm trong `<form>`. Bấm vào ô Email: không có gợi ý nào hiện ra, phải tự gõ cả hai ô.
**Đúng:** Cùng form, đặt trong `<form>`: ô Email `autocomplete="username"`, ô Mật khẩu `autocomplete="current-password"`. Bấm vào ô Email: hiện gợi ý "🔑 lan@beecenter.vn"; chọn gợi ý thì cả hai ô được điền và nút "Đăng nhập" mở khoá.
**Tại sao khác:** Một lần chạm thay cho gõ email và mật khẩu dài. Khung gợi ý trong demo mô phỏng khung tự điền của trình duyệt; nó chỉ hiện được khi ô khai đúng như bản Đúng.

## Ngoại lệ
- Màn quản trị đặt mật khẩu cho người khác: dùng `new-password`, không dùng `current-password`.

## Cách kiểm
- Mở form đăng nhập trên trình duyệt đã lưu mật khẩu cho trang: bấm vào ô tài khoản thì có gợi ý tự điền.
- Đăng nhập thử bằng tài khoản mới: trình duyệt hỏi lưu mật khẩu.
- Mở form đăng ký hoặc đổi mật khẩu: trình duyệt gợi ý mật khẩu mạnh, không điền mật khẩu cũ.
- Xem mã: mỗi ô có `name`/`id` cố định và đúng giá trị `autocomplete`; không có `autocomplete="off"` trên ô đăng nhập.
- Tải lại trang hai lần: `name`, `id` của các ô không đổi.
