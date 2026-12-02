---
id: enter-submits
name_vi: Enter gửi ô một dòng, Ctrl/⌘ Enter gửi ô nhiều dòng
rule: "Ô một dòng nằm trong <form> có nút type=submit, nên Enter gửi form như bấm nút chính. Trong textarea, Enter xuống dòng, Ctrl/⌘ Enter gửi. Enter đi cùng đường với bấm nút: nút đang khoá hay đang gửi thì Enter cũng không gửi."
short: "Ô một dòng đặt trong `<form>` có nút `type=submit` để Enter gửi; textarea: Enter xuống dòng, Ctrl/⌘ Enter gửi."
group: form
kind: pattern
strength: should
origin: proposed
components: [input, button]
interaction: tap
related: [submit-after-required, busy-submit, keyboard-reachable, custom-dropdown, confirm-delete-and-edit]
autoplay:
  - [type, "input[name=query]", "IELTS"]
  - [wait, 400]
  - [click, "[data-enter]"]
  - [wait, 1800]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WHATWG HTML — 4.10.22.2 Implicit submission", url: "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#implicit-submission" }
  - { title: "MDN — KeyboardEvent.isComposing", url: "https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing" }
---
## Quy tắc
- Ô nhập một dòng nằm trong `<form>` thật, có `<button type="submit">`. Trình duyệt tự cho Enter gửi form; không tự viết `onKeyDown` để bắt Enter.
- Enter đi đúng đường của nút gửi chính: nút đang khoá (`submit-after-required`) thì Enter không gửi mà đưa focus tới ô thiếu; nút đang gửi (`busy-submit`) thì Enter lần hai bị bỏ qua; form cần xác nhận thì Enter mở cùng dialog đó.
- Trong `<textarea>` (nội dung bài, bình luận dài): Enter xuống dòng. Ctrl Enter (Windows) hoặc ⌘ Enter (Mac) gửi. Ghi lối tắt đó cạnh nút gửi, vd. "Gửi (Ctrl Enter)".
- Bắt phím tắt trong textarea thì bỏ qua khi `event.isComposing` đúng: Enter lúc bộ gõ đang ghép chữ là để chốt chữ, không phải để gửi.
- Form có nhiều ô thì vẫn phải có nút gửi: theo chuẩn HTML, form có nhiều ô một dòng mà không có nút gửi thì Enter không làm gì.

## Vì sao
Người dùng bàn phím gõ xong là nhấn Enter; ô tìm kiếm hay form đăng nhập không phản hồi Enter thì họ phải với chuột chỉ để bấm một nút. Chuẩn HTML gọi đây là gửi ngầm (implicit submission): Enter trong ô một dòng bấm nút gửi đầu tiên của form. Chỉ cần đặt ô và nút trong `<form>` là có, và vì Enter đi qua chính nút đó, mọi chặn và khoá của nút vẫn còn nguyên.

## Sai và đúng
**Sai:** Ô "Tìm bài viết" và nút "Tìm" đặt trong một `<div>`, nút chỉ có `onClick`. Gõ "IELTS" rồi nhấn Enter: không có gì xảy ra, danh sách vẫn như cũ.
**Đúng:** Cùng ô và nút, đặt trong `<form role="search">` với nút `type="submit"`. Gõ "IELTS" rồi nhấn Enter: kết quả "2 bài khớp "IELTS"" hiện ngay, như khi bấm "Tìm".
**Tại sao khác:** Enter làm đúng việc người dùng chờ đợi mà không cần thêm code. Phím "⏎ Enter" trong demo chỉ mô phỏng; nhấn Enter thật trong ô cũng cho đúng kết quả đó.

## Ngoại lệ
- Ô đang mở danh sách gợi ý hay dropdown tự vẽ (`custom-dropdown`): Enter chọn mục đang trỏ, không gửi form.
- Ô một dòng đứng riêng để lọc ngay khi gõ (lọc danh sách tại chỗ): không cần nút, không cần Enter.

## Cách kiểm
- Ở mỗi form, đứng trong một ô một dòng và nhấn Enter: form gửi như bấm nút chính.
- Để trống một ô bắt buộc rồi nhấn Enter: không gửi, focus tới ô thiếu, giống bấm nút đang khoá.
- Nhấn Enter hai lần thật nhanh: chỉ có một yêu cầu gửi đi.
- Trong textarea, nhấn Enter: xuống dòng. Nhấn Ctrl Enter hoặc ⌘ Enter: gửi.
- Bật bộ gõ tiếng Việt kiểu Telex trên máy có bộ gõ dùng ô ghép chữ, gõ chữ rồi Enter để chốt: form không bị gửi.
