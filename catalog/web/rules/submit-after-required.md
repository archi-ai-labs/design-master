---
id: submit-after-required
name_vi: Khoá nút gửi tới khi điền đủ, rê vào để biết thiếu gì
rule: "Nút gửi/tạo chính luôn hiện nhưng bị khoá (aria-disabled, không dùng disabled) khi còn trường bắt buộc trống. Rê chuột hoặc Tab tới nút thì bong bóng nói \"Còn thiếu: …\". Bấm khi đang khoá: không gửi, focus tới ô thiếu đầu tiên."
short: "Nút gửi luôn hiện, khoá bằng `aria-disabled` (không `disabled`) khi còn ô bắt buộc trống; bong bóng “Còn thiếu: …”."
group: form
kind: pattern
strength: must
origin: user
quote: "Tôi muốn button disable không phải ẩn cả đi như vậy"
components: [input, button, popover]
interaction: tap
related: [disabled-explains-why, required-mark-warm, confirm-delete-and-edit, entry-form-in-dialog, busy-submit, validation-shake, tooltip-delay]
autoplay:
  - [hover, "button[type=submit]"]
  - [focus, "button[type=submit]"]
  - [wait, 900]
  - [click, "button[type=submit]"]
  - [wait, 800]
  - [leave, "button[type=submit]"]
  - [type, "input[name=title]", "Ra mắt khoá IELTS"]
  - [wait, 300]
  - [type, "input[name=publish-date]", "05/12/2026"]
  - [wait, 1100]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Nút gửi chính của form (Tạo, Lưu, Gửi) **luôn hiện**, không ẩn. Khi còn trường bắt buộc trống, nút **bị khoá**.
- Cách khoá, cách trông khi khoá và cơ chế bong bóng (`aria-disabled`, `role="tooltip"`, Esc, WCAG 1.4.13, màn cảm ứng) theo `disabled-explains-why`. Quy tắc này chỉ nói phần riêng của form:
- Bong bóng nói **"Còn thiếu: …"** và chỉ nêu tên các trường bắt buộc còn trống ("Còn thiếu: Tiêu đề bài và Ngày đăng"). Điền tới đâu, bong bóng bớt tên tới đó.
- **Không** thêm dòng gợi ý riêng trên form để báo thiếu gì.
- Bấm (hoặc Enter, Space) vào nút đang khoá: không gửi; **focus nhảy tới ô đầu tiên còn thiếu**; các ô còn thiếu **viền cam**. Ô nào điền xong thì hết viền cam.
- Điền đủ thì nút mở khoá ngay, bong bóng biến mất.

## Vì sao
Nút gửi luôn nằm đúng chỗ nên người dùng biết form gửi ở đâu, còn trạng thái khoá cho biết form chưa gửi được. Nút hiện sẵn mà bấm được khi form chưa đủ thì bắt người dùng đi một vòng sai rồi sửa. Nút xám dùng `disabled` thì im lặng: không nói thiếu gì, Tab bỏ qua nó, trình đọc màn hình không thấy. Bong bóng trên chính nút trả lời "thiếu gì" đúng lúc người dùng hỏi, mà không thêm chữ nào lên form.

## Sai và đúng
**Sai:** Form "Tạo bài" có nút "＋ Tạo bài" xám dùng `disabled` thật. Rê chuột vào không có gì hiện ra, bấm không phản hồi, Tab nhảy qua nút. Cách sai thứ hai cũng hay gặp: nút luôn bấm được, bấm rồi mới báo lỗi.
**Đúng:** Cùng form, nút "＋ Tạo bài" xám nhưng vẫn focus được. Rê chuột vào nút thì bong bóng "Còn thiếu: Tiêu đề bài và Ngày đăng" hiện ngay trên nút. Bấm nút: không gửi, con trỏ nhảy vào ô Tiêu đề bài, hai ô còn thiếu viền cam. Gõ đủ hai ô thì nút chuyển sang màu đậm, bấm được.
**Tại sao khác:** Người dùng luôn thấy nút ở đâu và biết vì sao chưa bấm được, chỉ bằng một lần rê chuột hay Tab. Form không bao giờ gửi đi khi chưa đủ.

## Ngoại lệ
- Form không có trường bắt buộc: nút mở khoá ngay từ đầu.
- Lỗi chỉ biết được sau khi gửi (trùng tên, máy chủ từ chối) vẫn báo sau khi gửi, bằng màu đỏ cạnh trường lỗi.
- Nút phụ (Huỷ, Lưu nháp) không khoá; quy tắc chỉ áp cho hành động chính.
- Màn cảm ứng không có rê chuột: chạm vào nút đang khoá vẫn đưa focus tới ô thiếu đầu tiên và tô cam; bong bóng mở theo `disabled-explains-why`.
- Form tạo mới đi theo quy tắc này thì không cần dialog xác nhận khi gửi, xem `confirm-delete-and-edit`.

## Cách kiểm
- Mở form trống: nút gửi chính hiện, trông khoá rõ ràng; trên form không có dòng "Điền … để …" nào.
- Chạy các bước kiểm của `disabled-explains-why` trên nút gửi (khoá bằng `aria-disabled`, Tab tới được, Esc tắt bong bóng).
- Rê chuột hoặc Tab tới nút: bong bóng "Còn thiếu: …" nêu đủ tên trường bắt buộc còn trống.
- Bấm nút khi còn thiếu: không có yêu cầu gửi đi; focus ở ô thiếu đầu tiên; các ô thiếu viền cam, không đỏ, không lắc.
- Điền từng trường: bong bóng bớt dần tên trường; điền đủ thì nút mở khoá. Xoá trắng một trường: nút khoá lại.
