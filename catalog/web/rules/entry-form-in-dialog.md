---
id: entry-form-in-dialog
name_vi: Form nhập liệu nằm trong dialog, không inline trên trang phân tích
rule: "Form nhập liệu mở trong dialog hoặc drawer bằng một nút rõ ràng (\"Cập nhật số liệu\"), không nằm inline trên trang phân tích. Deep link vẫn chạy: URL hash mở thẳng dialog."
group: page
kind: pattern
strength: must
origin: user
components: [modal, sheet, page, button]
interaction: tap
related: [tab-own-content, analytics-order, submit-after-required, modal-scale-fade, drawer-slide]
autoplay:
  - [click, "text=Cập nhật số liệu"]
  - [wait, 900]
  - [type, "input[name=luot-xem]", "12.500"]
  - [wait, 1300]
  - [click, "text=Huỷ"]
  - [wait, 900]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Dialog (modal) pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
---
## Quy tắc
- Trang phân tích (số liệu, biểu đồ, bảng) **chỉ để đọc**. Form nhập hay cập nhật dữ liệu không nằm inline trên trang đó.
- Đặt một nút rõ ràng có icon + chữ ở header trang ("✎ Cập nhật số liệu"). Bấm mở **dialog** (form ngắn) hoặc **drawer** (form dài) chứa form.
- Dialog đúng mẫu modal: `role="dialog"`, `aria-modal`, có tiêu đề, focus vào ô đầu tiên khi mở, giữ focus bên trong, Esc và "Huỷ" đóng, đóng xong trả focus về nút đã mở.
- **Deep link:** dialog gắn với một URL hash (ví dụ `#cap-nhat-so-lieu`). Mở trang với hash đó thì dialog mở sẵn; mở dialog thì thêm hash, đóng thì gỡ hash; nút Quay lại của trình duyệt đóng dialog. Link cũ từng trỏ tới form inline vẫn đưa người dùng tới đúng form.
- Form trong dialog vẫn theo các quy tắc form: `submit-after-required`, xác nhận khi lưu thay đổi.

## Vì sao
Trang phân tích để đọc nhanh: nhận định, số chính, biểu đồ. Một form inline chiếm chỗ ngay giữa, đẩy biểu đồ xuống dưới mép màn hình cho một việc chỉ làm vài lần mỗi tuần. Đưa form vào dialog giữ trang gọn cho người đọc, còn người nhập vẫn tới form bằng một nút rõ ràng. Deep link giữ được thói quen "gửi link để người khác cập nhật số".

## Sai và đúng
**Sai:** Trang "Phân tích · Tháng 11" có khối "Cập nhật số liệu" (hai ô + nút Lưu) nằm giữa số chính và biểu đồ. Biểu đồ bị đẩy xuống, gần như ra khỏi màn hình.
**Đúng:** Trang chỉ có số chính và biểu đồ; header có nút "✎ Cập nhật số liệu". Bấm nút mở dialog chứa đúng hai ô đó, focus ở ô đầu, Huỷ hoặc Esc đóng.
**Tại sao khác:** Trang đọc được trọn trên một màn hình. Form vẫn chỉ cách một lần bấm, và chỉ hiện khi người dùng thật sự cần nhập.

## Ngoại lệ
- Trang mà nhập liệu là việc chính (trang soạn bài, trang cài đặt): form là nội dung trang, không cần dialog.
- Sửa nhanh một ô (đổi tên, đổi số trong bảng) có thể sửa tại chỗ, nhưng lưu vẫn theo `confirm-delete-and-edit`.
- Form dài nhiều bước: dùng drawer hoặc trang riêng có đường dẫn riêng thay dialog.

## Cách kiểm
- Mở trang phân tích: không thấy ô nhập nào trên trang.
- Bấm nút mở form: focus vào ô đầu tiên; Tab không thoát ra ngoài dialog; Esc đóng và focus quay về nút.
- Mở URL có hash của dialog trong tab mới: dialog mở sẵn. Đóng dialog: hash bị gỡ; bấm Quay lại khi dialog đang mở thì dialog đóng.
