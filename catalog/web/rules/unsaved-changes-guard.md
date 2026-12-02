---
id: unsaved-changes-guard
name_vi: Hỏi trước khi rời form đang sửa dở
rule: "Rời trang, đóng drawer/dialog/panel, bấm Huỷ hay chuyển tab khi form có thay đổi chưa lưu thì hỏi bằng alertdialog tự vẽ: \"Ở lại\" là focus mặc định, \"Bỏ thay đổi\" màu đỏ. Chưa sửa gì thì không hỏi. Không dùng confirm()."
short: "Rời đi khi chưa lưu: alertdialog tự vẽ, focus “Ở lại”, “Bỏ thay đổi” đỏ; không dùng `confirm()`; chưa sửa thì không hỏi."
group: confirm
kind: pattern
strength: must
origin: proposed
components: [modal, sheet, tabs, button]
interaction: tap
related: [confirm-delete-and-edit, red-means-danger, keep-input-on-error, action-button-labels, detail-in-drawer, url-keeps-state, modal-scale-fade, drawer-slide]
autoplay:
  - [type, "input[name=title]", "Ra mắt khoá IELTS mùa hè"]
  - [wait, 500]
  - [click, "[aria-label=Đóng]"]
  - [wait, 1800]
  - [click, "text=Ở lại"]
  - [wait, 900]
status: approved
review_note: ""
sources:
  - { title: "MDN — Window: beforeunload event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event" }
  - { title: "WAI-ARIA APG — Dialog (modal): focus the least destructive action", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
  - { title: "WAI-ARIA APG — Alert and message dialogs", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/" }
  - { title: "NN/g — Confirmation Dialogs Can Prevent User Errors", url: "https://www.nngroup.com/articles/confirmation-dialog/" }
---
## Quy tắc
- Form "bẩn" là form có ít nhất một ô khác giá trị lúc mở. Sửa rồi sửa lại như cũ thì hết bẩn.
- Form bẩn mà người dùng định rời đi thì mở dialog `role="alertdialog"` của app trước khi rời. Các lối rời cần chặn:
  - bấm link hoặc menu (điều hướng trong app);
  - bấm ✕, Esc hay bấm ra ngoài drawer/dialog;
  - nút Quay lại khi drawer/dialog gắn URL;
  - chuyển tab, hoặc chọn dòng khác khi chi tiết đang mở trong drawer.
- Dialog nói cái gì sẽ mất ("Tiêu đề bài vừa sửa sẽ mất"). Hai nút ghi rõ hành động:
  - "Ở lại": nút viền, được focus khi mở; Esc cũng là Ở lại.
  - "Bỏ thay đổi": nút đỏ vì làm mất dữ liệu (`red-means-danger`).
- Form không bẩn thì rời ngay, không hỏi.
- Không dùng `confirm()` hay `window.confirm` cho các lối rời trong app.
- Đóng tab, tải lại trang, gõ địa chỉ khác: app không vẽ được dialog, chỉ dùng được sự kiện `beforeunload`. Giới hạn của nó:
  - trình duyệt hiện câu chung của nó, không hiện được câu của app;
  - chỉ hiện khi người dùng đã tương tác với trang;
  - không chắc chạy trên mobile.
- Gắn `beforeunload` chỉ khi form bẩn, gỡ ngay khi form sạch hoặc đã lưu.

## Vì sao
Một cú bấm ✕ hay một link menu không được xoá mất công sửa của người dùng mà không báo trước. Dialog cho họ dừng đúng lúc. Focus ở "Ở lại" để Enter lỡ tay không bỏ dữ liệu, giống Huỷ trong `confirm-delete-and-edit`. Hỏi cả khi chưa sửa gì thì người dùng quen bấm qua, và lần cần hỏi thật cũng bị bấm qua.

## Sai và đúng
**Sai:** Drawer "Sửa bài" đang mở, người dùng đổi tiêu đề thành "Ra mắt khoá IELTS mùa hè" rồi bấm ✕. Drawer đóng ngay, dòng trong danh sách vẫn là tiêu đề cũ: phần vừa gõ mất, không hỏi gì.
**Đúng:** Cùng thao tác. Bấm ✕ mở dialog "Bỏ thay đổi chưa lưu?" kèm câu "Tiêu đề bài vừa sửa sẽ mất". Nút "Ở lại" đang được focus, nút "Bỏ thay đổi" màu đỏ. Bấm Ở lại thì drawer vẫn mở, chữ vẫn còn.
**Tại sao khác:** Người dùng thấy trước rằng sẽ mất dữ liệu, và lựa chọn an toàn (Ở lại, Esc, Enter) là mặc định. Drawer chưa sửa gì thì ✕ vẫn đóng ngay.

## Ngoại lệ
- Form tự lưu nháp ngay khi gõ, rời đi không mất gì: không cần hỏi.
- Ô tìm kiếm, ô lọc: không tính là form, không hỏi.
- Lưu thay đổi vẫn qua dialog xác nhận sửa của `confirm-delete-and-edit`; quy tắc này chỉ lo lúc rời đi mà chưa lưu.

## Cách kiểm
- Mở form sửa, không đổi gì, bấm ✕ và bấm một mục menu: rời ngay, không có dialog.
- Đổi một ô, bấm ✕: dialog hiện, nói rõ cái gì sẽ mất, focus ở "Ở lại", "Bỏ thay đổi" màu đỏ.
- Trong dialog bấm Esc hoặc Enter: vẫn ở form, chữ đã gõ còn nguyên.
- Đổi một ô rồi lần lượt thử menu, chuyển tab, nút Quay lại: lần nào cũng hỏi.
- Đổi một ô rồi tải lại trang: trình duyệt hiện hộp hỏi của nó. Lưu xong rồi tải lại: không hỏi.
- Tìm `confirm(` trong code: phải không còn.
