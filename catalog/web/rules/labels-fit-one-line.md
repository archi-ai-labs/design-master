---
id: labels-fit-one-line
name_vi: Nhãn và tên ngắn do mình viết nằm trên một dòng
rule: "Nhãn, tên, tiêu đề ngắn do mình viết (tên gói, nút, tiêu đề thẻ, câu hỏi thường gặp) nằm trên một dòng ở 360, 390 và 1440 px. Không vừa thì viết ngắn lại hoặc sắp lại chỗ; không để một hai từ rớt xuống dòng dưới."
short: "Nhãn, tên, tiêu đề ngắn do mình viết nằm một dòng ở 360, 390, 1440 px; không vừa thì viết ngắn lại hoặc sắp lại chỗ."
group: layout
kind: content
strength: should
origin: user
quote: "để xuống 2 dòng nhìn rất xấu"
components: [card, button]
interaction: static
related: [truncate-with-full-text, resilient-content-length, action-button-labels, plain-words, reflow-320, equal-height-cards]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Áp cho chữ ngắn do đội mình viết và biết trước độ dài: tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi thường gặp, nhãn tab, dòng phụ dưới tiêu đề.
- Xem ở ba bề rộng **360, 390 và 1440 px**: mỗi chữ như vậy nằm gọn trên một dòng.
- Không vừa thì **viết ngắn lại** trước: dùng số thay chữ ("Gói 6 tháng"), bỏ từ thừa, đưa phần giải thích xuống dòng phụ.
- Viết ngắn vẫn không vừa thì **sắp lại chỗ**: thẻ xếp một cột ở màn hẹp, nút xuống hàng riêng, nhãn đứng trên ô thay vì bên cạnh.
- Không ép một dòng bằng `white-space: nowrap` (chữ tràn khung, hỏng `reflow-320`), không thu nhỏ cỡ chữ ra ngoài thang, không cắt bằng … chữ do mình viết.
- Tiêu đề dài, câu văn và chữ người dùng nhập theo các phần còn lại của `text-fits`: được xuống tối đa 2 dòng (`truncate-with-full-text`, `resilient-content-length`).

## Vì sao
Một hai từ rớt xuống dòng dưới làm nhãn trông như lỗi dàn trang, và kéo thẻ đó cao lệch so với thẻ bên cạnh. Chữ do mình viết thì mình biết trước độ dài, nên sửa câu chữ là cách chắc nhất: không phụ thuộc phông chữ hay trình duyệt. Tên gói, nút, tiêu đề thẻ được đọc trong một cái liếc; một dòng ngắn đọc nhanh hơn hai dòng lệch.

## Sai và đúng
**Sai:** Hai thẻ gói đứng cạnh nhau như ở màn 360 px, tên gói "Gói làm quen ba tháng" và "Gói đồng hành sáu tháng" dài hơn bề rộng thẻ: một hai từ cuối ("tháng", "sáu tháng") rớt xuống dòng thứ hai.
**Đúng:** Cùng hai thẻ, cùng bề rộng và cỡ chữ, tên gói viết lại thành "Gói 3 tháng" và "Gói 6 tháng", nằm gọn một dòng.
**Tại sao khác:** Chỉ câu chữ đổi, không có mẹo CSS nào. Tên gói đọc trong một liếc, không còn từ nào đứng lẻ ở dòng dưới.

## Ngoại lệ
- Tiêu đề dài, câu văn, chữ người dùng nhập: theo các phần khác của `text-fits`, được xuống tối đa 2 dòng.
- Chữ ngắn không rút được thêm mà vẫn cần hai dòng: chia thành tên và dòng phụ có chủ đích (hai phần tử riêng), không để trình duyệt tự ngắt giữa câu.

## Cách kiểm
- Mở trang ở bề rộng 360, 390 và 1440 px.
- Liệt kê tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi, nhãn tab do mình viết: mỗi cái nằm trên một dòng.
- Thấy một hai từ rớt xuống dòng: viết ngắn lại hoặc sắp lại chỗ, rồi kiểm lại cả ba bề rộng.
- Tìm `nowrap`, cỡ chữ ngoài thang hay dấu … được thêm vào chỉ để nhét chữ vừa: không có.
