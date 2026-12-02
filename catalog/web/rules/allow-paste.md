---
id: allow-paste
name_vi: Không chặn dán vào ô nhập
rule: "Không bao giờ chặn dán (paste) vào input hay textarea, kể cả ô mật khẩu, ô nhập lại email và ô mã xác nhận (OTP). Ô mã chia nhiều ô thì dán vào ô đầu điền đủ cả dãy."
short: "Không bao giờ chặn dán vào input/textarea, kể cả mật khẩu, nhập lại email, OTP; dán vào ô mã đầu điền đủ cả dãy."
group: form
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [input]
interaction: tap
related: [password-manager-friendly, right-input-type, char-limit-counter, keep-input-on-error, example-placeholder]
autoplay:
  - [wait, 600]
  - [click, "[data-paste]"]
  - [wait, 2000]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WCAG 2.2 Understanding 3.3.8 Accessible Authentication (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html" }
---
## Quy tắc
- Không chặn sự kiện dán: không `onPaste={e => e.preventDefault()}`, không xoá giá trị vừa dán, không hiện "Vui lòng tự gõ".
- Áp cho mọi ô, nhất là ô mật khẩu, ô mã xác nhận (OTP, mã 2 lớp) và ô "Nhập lại email".
- Ô mã xác nhận chia thành nhiều ô một chữ số: dán cả dãy vào ô đầu thì điền đủ các ô, không chỉ giữ chữ số đầu.
- Chữ dán vào có khoảng trắng thừa ở đầu, cuối (hay gặp khi chép từ tin nhắn): tự cắt đi trước khi kiểm, không báo lỗi vì nó.
- Ô có giới hạn ký tự: dán quá giới hạn vẫn giữ đủ chữ, theo `char-limit-counter`.

## Vì sao
Chặn dán bắt người dùng chép tay từng ký tự, nên gõ sai nhiều hơn và trình quản lý mật khẩu không dùng được. WCAG 2.2 tiêu chí 3.3.8 (mức AA) coi việc chặn dán vào ô đăng nhập là trượt chuẩn, vì nó buộc người dùng ghi nhớ hoặc chép tay. Trang đó cũng nói rõ: với mã xác nhận, người dùng phải dán được mã.

## Sai và đúng
**Sai:** Màn "Xác nhận số điện thoại", tin nhắn "Bee Center: mã xác nhận của bạn là 482913" hiện ở trên. Bấm "Dán mã" thì ô vẫn trống, dưới ô hiện lỗi đỏ "Không được dán. Vui lòng tự gõ mã".
**Đúng:** Cùng màn đó. Bấm "Dán mã" thì ô nhận ngay 482913 và dòng "✓ Đã xác nhận số điện thoại" hiện ra.
**Tại sao khác:** Người dùng chép mã một lần là xong, không phải nhớ 6 chữ số rồi gõ lại. Nút "Dán mã" trong demo chỉ mô phỏng thao tác dán của điện thoại; dán thật bằng Ctrl/⌘ V cũng cho đúng kết quả đó.

## Ngoại lệ
- Không có ngoại lệ cho ô mật khẩu hay mã xác nhận.
- Ô nhập lại để xác nhận ("Gõ tên dự án để xoá") vẫn cho dán; muốn người dùng dừng lại suy nghĩ thì dùng dialog xác nhận theo `confirm-delete-and-edit`, không chặn dán.

## Cách kiểm
- Tìm trong code `onPaste`, `paste` và `preventDefault`: không chỗ nào chặn dán.
- Chép một mật khẩu rồi dán vào ô mật khẩu: giá trị vào đủ.
- Chép "482913" kèm dấu cách ở đầu rồi dán vào ô mã: ô nhận 482913, không báo lỗi.
- Ô mã chia 6 ô: dán cả dãy vào ô đầu, cả 6 ô được điền.
- Dùng trình quản lý mật khẩu điền form đăng nhập: không có ô nào bị xoá hay chặn.
