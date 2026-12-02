---
id: delete-on-item
name_vi: Nút xoá nằm ngay trên mục
rule: "Nút xoá hiện ngay trên từng mục (dòng, thẻ), cạnh nút sửa. Không giấu xoá trong panel hay form sửa. Bấm xoá vẫn mở dialog xác nhận."
short: "Nút xoá hiện ngay trên từng mục, cạnh nút sửa, không giấu trong panel hay form sửa; bấm xoá vẫn mở dialog xác nhận."
group: confirm
kind: pattern
strength: must
origin: user
components: [list, button, card]
interaction: tap
related: [confirm-delete-and-edit, red-means-danger, icon-near-object, recognizable-icons, swipe-actions, gesture-has-alternative, undo-instead-of-confirm]
autoplay:
  - [click, "li:first-child button:last-of-type"]
  - [wait, 1300]
  - [click, "[role=dialog] [aria-label^=Xoá]"]
  - [wait, 1300]
  - [click, "text=Huỷ"]
  - [wait, 900]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Mỗi mục trong danh sách, bảng hay lưới thẻ có **nút xoá riêng, hiện ngay trên mục**, đặt cạnh nút sửa, ở cuối dòng.
- Nút xoá là icon thùng rác màu đỏ, có `aria-label` + `title` nêu tên mục ("Xoá Hoá đơn #1042").
- Bấm xoá mở dialog xác nhận như `confirm-delete-and-edit`. Nút nằm ngay trên mục không có nghĩa là xoá ngay.
- Panel sửa có thể có thêm nút xoá, nhưng không được là **chỗ duy nhất** để xoá.

## Vì sao
Người dùng muốn xoá thì tìm trên chính mục đó. Khi xoá bị giấu cuối panel sửa, họ phải đoán rằng "sửa" là đường đi tới "xoá", mở panel, cuộn xuống tìm. Hai hành động khác hẳn nhau bị gộp vào một cửa. Đặt xoá cạnh sửa trên từng dòng cho thấy ngay mục nào xoá được, và dialog xác nhận vẫn chặn bấm nhầm.

## Sai và đúng
**Sai:** Dòng hoá đơn chỉ có nút ✎. Muốn xoá phải bấm ✎, mở panel "Sửa Hoá đơn #1042", tìm dòng "Xoá hoá đơn" ở đáy panel, rồi mới tới dialog xác nhận.
**Đúng:** Mỗi dòng có ✎ và nút thùng rác đỏ cạnh nhau. Bấm thùng rác mở thẳng dialog "Xoá Hoá đơn #1042?" kèm hậu quả, Huỷ được focus.
**Tại sao khác:** Xoá được nhìn thấy ngay trên mục và chỉ cách một bước (cộng bước xác nhận). Sửa và xoá là hai cửa riêng, không cái nào phải đoán.

## Ngoại lệ
- Màn chạm (mobile) với danh sách dày: có thể đưa xoá vào thao tác vuốt hoặc menu "⋯" ngay trên mục, miễn là nằm trên mục chứ không trong panel sửa.
- Mục hệ thống không xoá được: không hiện nút xoá (hoặc hiện mờ kèm tooltip lý do), không hiện nút rồi báo lỗi.

## Cách kiểm
- Nhìn một danh sách: mỗi mục xoá được phải có nút xoá thấy được mà không mở gì thêm.
- Tìm nút xoá chỉ nằm trong panel hay form sửa: phải không còn.
- Bấm nút xoá trên mục: mở dialog xác nhận, không xoá ngay.
