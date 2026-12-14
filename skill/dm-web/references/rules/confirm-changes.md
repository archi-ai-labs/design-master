<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# confirm-changes — Xác nhận khi xoá và sửa
Xác nhận xoá & sửa · Mẫu giải pháp UX (pattern) · bắt buộc

> Xoá và lưu thay đổi hỏi lại bằng hộp thoại, nói rõ mất hay đổi gì. Dự án có hoàn tác thật thì xoá ngay kèm nút Hoàn tác; việc không đảo ngược được vẫn hỏi.

- **Liên quan:** `delete-on-item`, `red-means-danger`, `modal-scale-fade`, `swipe-actions`, `success-fades-error-stays`, `toast-stack`, `list-add-remove`


- **Code và lý do từng phần:** `references/rules/confirm-delete-and-edit.md` (bắt buộc), `references/rules/undo-instead-of-confirm.md` (nên)

## Quy tắc
**1. Hỏi xác nhận khi xoá và khi sửa** (bắt buộc)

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

**2. Có hoàn tác thật thì làm ngay, khỏi hỏi** (nên)

- Mặc định vẫn là `confirm-delete-and-edit`: xoá và lưu thay đổi phải qua dialog. Quy tắc này là cách làm chi tiết cho ngoại lệ "có hoàn tác thật" của quy tắc đó, và chỉ áp khi DESIGN.md của dự án đã ghi chọn ngoại lệ này.
- Việc **đảo ngược được** (xoá vào thùng rác, lưu trữ, gỡ khỏi danh sách, bỏ gán nhãn): làm ngay khi bấm, không mở dialog.
- Ngay sau đó hiện toast `role="status"`: nói đã làm gì với mục nào ("Đã xoá Hoá đơn #1042") và có nút **"Hoàn tác"**.
- Toast có Hoàn tác ở lại khoảng 6–8 giây, dừng đếm khi rê chuột hoặc focus vào nó (`success-fades-error-stays`). Hết giờ thì việc vẫn đảo ngược được ở nơi khác (thùng rác, mục đã lưu trữ).
- Bấm Hoàn tác: mục quay lại đúng chỗ cũ, focus về mục đó.
- Việc **không đảo ngược được** hoặc **ảnh hưởng lớn** (xoá vĩnh viễn, xoá nhiều mục, kéo theo dữ liệu liên kết, gửi ra ngoài, liên quan tiền) vẫn hỏi bằng dialog theo `confirm-delete-and-edit`.

## Vì sao
Người dùng cần một cơ hội dừng lại trước khi mất dữ liệu, hoặc một cách lấy lại ngay sau đó.

## Sai và đúng
**Sai:** Hộp thoại của trình duyệt hỏi "Bạn có chắc không?", không nói xoá gì.
**Đúng:** Hộp thoại ghi "Xoá Hoá đơn #1042?" và mất những gì, con trỏ nằm ở Huỷ. Dự án có thùng rác thì xoá ngay và có nút Hoàn tác.
**Tại sao khác:** Quyết định có đủ thông tin, hoặc sửa lại được.

## Ngoại lệ
**1. Hỏi xác nhận khi xoá và khi sửa** (bắt buộc)

Không cần xác nhận khi:
- **Tạo mới:** nút gửi đã bị khoá tới khi điền đủ, xem `submit-after-required`.
- **Toggle dễ hoàn tác:** đánh dấu xong việc, phần lớn các lần đổi trạng thái.

Đổi trạng thái dễ bấm nhầm và khó quay lại (ví dụ sang "Đã huỷ") vẫn phải hỏi.

Nếu sản phẩm có hoàn tác thật (thùng rác, nút "Hoàn tác" trong vài giây), có thể bỏ dialog xoá. Phải ghi rõ ngoại lệ này trong DESIGN.md của dự án.

**2. Có hoàn tác thật thì làm ngay, khỏi hỏi** (nên)

- Dự án chưa ghi ngoại lệ hoàn tác trong DESIGN.md: theo `confirm-delete-and-edit`, không theo quy tắc này.
- Lưu thay đổi trong form sửa: vẫn theo dialog liệt kê cũ → mới của `confirm-delete-and-edit`.

## Cách kiểm
**1. Hỏi xác nhận khi xoá và khi sửa** (bắt buộc)

- Tìm `confirm(` và `window.confirm`: phải không còn.
- Bấm xoá: phải thấy tên mục và hậu quả, focus nằm ở Huỷ, Esc đóng mà không xoá.
- Sửa một form rồi lưu: dialog liệt kê đúng các trường đã đổi. Không đổi gì: nút lưu không mở dialog.

**2. Có hoàn tác thật thì làm ngay, khỏi hỏi** (nên)

- Đọc DESIGN.md: có ghi chọn hoàn tác thật không. Không có thì dừng ở đây.
- Liệt kê các nút xoá, gỡ, lưu trữ; đánh dấu cái nào lấy lại được.
- Bấm một việc lấy lại được: không có dialog; toast có "Hoàn tác" hiện ra và ở lại khoảng 6–8 giây; rê chuột vào thì không tắt.
- Bấm Hoàn tác: mục quay lại đúng chỗ, focus về mục đó.
- Bấm một việc không lấy lại được: dialog xác nhận vẫn mở.

Nguồn: [WAI-ARIA APG — Alert and message dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/) · [NN/g: Confirmation Dialogs Can Prevent User Errors (If Not Overused)](https://www.nngroup.com/articles/confirmation-dialog/) · [Material 3: Snackbar](https://m3.material.io/components/snackbar/overview) · [WCAG 2.2 Understanding 2.2.1: Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
