---
id: confirm-delete-and-edit
name_vi: Hỏi xác nhận khi xoá và khi sửa
rule: "Xoá và lưu thay đổi đều phải qua dialog xác nhận (role=alertdialog) nói rõ cái gì sẽ mất hoặc đổi. Huỷ là focus mặc định. Không dùng confirm() của trình duyệt."
short: "Xoá và lưu thay đổi qua dialog `role=alertdialog` nói rõ cái gì mất/đổi; Huỷ là focus mặc định; không dùng `confirm()`."
group: confirm
kind: pattern
strength: must
origin: user
quote: "Khi xoá hay sửa phải hỏi và có confirm"
components: [modal, button, list]
interaction: tap
related: [delete-on-item, red-means-danger, modal-scale-fade, swipe-actions, undo-instead-of-confirm]
autoplay:
  - [click, "[aria-label^=Xoá]"]
  - [wait, 1800]
  - [click, "text=Huỷ"]
  - [wait, 1000]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Alert and message dialogs", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/" }
  - { title: "NN/g — Confirmation Dialogs Can Prevent User Errors", url: "https://www.nngroup.com/articles/confirmation-dialog/" }
---
## Quy tắc
- **Khi xoá:** mở dialog `role="alertdialog"` (`aria-modal`, giữ focus bên trong) gồm:
  - tên mục sẽ bị xoá;
  - dữ liệu liên kết sẽ ra sao;
  - câu "không hoàn tác được".

  Nút xác nhận màu đỏ, ghi rõ hành động ("Xoá hoá đơn"), không ghi "OK".
- **Khi sửa (lưu thay đổi):** cùng loại dialog, liệt kê các trường đã đổi (cũ → mới). Nút xác nhận màu trung tính. Nếu không có trường nào đổi thì không có gì để lưu: không mở dialog.
- **Cả hai trường hợp:**
  - Huỷ là nút được focus khi mở.
  - Esc đóng dialog.
  - Dùng modal của app, không dùng `confirm()` của trình duyệt, không hỏi inline.

## Vì sao
Xoá và sửa làm mất hoặc đổi dữ liệu. Một cú bấm nhầm không được đủ để gây ra điều đó. Dialog nói rõ hậu quả giúp người dùng dừng lại đúng lúc. Focus mặc định ở Huỷ để người lỡ tay bấm Enter không xác nhận luôn. `confirm()` của trình duyệt không mang tên mục, không mang hậu quả, không theo giao diện sản phẩm, và chặn cả trang.

## Sai và đúng
**Sai:** Bấm ✕ trên dòng là dòng biến mất ngay. Không hỏi, không có cách lấy lại.
**Đúng:** Bấm ✕ mở dialog "Xoá Hoá đơn #1042?" kèm hậu quả "2 thanh toán liên kết sẽ bị gỡ. Không hoàn tác được." Huỷ đang được focus; Xoá màu đỏ.
**Tại sao khác:** Người dùng thấy hậu quả trước khi nó xảy ra, và cách thoát an toàn nhất (Huỷ, Esc, Enter) là mặc định.

## Ngoại lệ
Không cần xác nhận khi:
- **Tạo mới:** nút gửi đã bị khoá tới khi điền đủ, xem `submit-after-required`.
- **Toggle dễ hoàn tác:** đánh dấu xong việc, phần lớn các lần đổi trạng thái.

Đổi trạng thái dễ bấm nhầm và khó quay lại (ví dụ sang "Đã huỷ") vẫn phải hỏi.

Nếu sản phẩm có hoàn tác thật (thùng rác, nút "Hoàn tác" trong vài giây), có thể bỏ dialog xoá. Phải ghi rõ ngoại lệ này trong DESIGN.md của dự án.

## Cách kiểm
- Tìm `confirm(` và `window.confirm`: phải không còn.
- Bấm xoá: phải thấy tên mục và hậu quả, focus nằm ở Huỷ, Esc đóng mà không xoá.
- Sửa một form rồi lưu: dialog liệt kê đúng các trường đã đổi. Không đổi gì: nút lưu không mở dialog.
