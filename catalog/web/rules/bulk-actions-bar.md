---
id: bulk-actions-bar
name_vi: Thanh hành động hàng loạt khi chọn nhiều mục
rule: "Chọn từ 1 mục trở lên thì hiện thanh hành động hàng loạt ở đầu danh sách: số đã chọn (\"Đã chọn 3\"), \"Chọn tất cả\", \"Bỏ chọn\" và các hành động. Xoá hàng loạt vẫn qua dialog xác nhận nói rõ số mục."
short: "Chọn ≥ 1 mục thì hiện thanh đầu danh sách: số đã chọn, Chọn tất cả, Bỏ chọn, hành động; xoá vẫn qua dialog nêu số mục."
group: controls
kind: pattern
strength: should
origin: proposed
components: [list, toggle, button, modal]
interaction: tap
related: [confirm-delete-and-edit, delete-on-item, red-means-danger, icon-first, selected-is-neutral, control-beside-target, not-color-alone]
autoplay:
  - [click, "li:nth-child(1) input[type=checkbox]"]
  - [wait, 300]
  - [click, "li:nth-child(2) input[type=checkbox]"]
  - [wait, 900]
  - [click, "[data-bulk-delete]"]
  - [wait, 1500]
  - [click, "text=Huỷ"]
  - [wait, 600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Bulk Actions: 3 Design Guidelines (Select All, contextual action bar)", url: "https://www.nngroup.com/videos/bulk-actions-design-guidelines/" }
  - { title: "NN/g — Checkboxes: Design Guidelines (parent checkbox, indeterminate state)", url: "https://www.nngroup.com/articles/checkboxes-design-guidelines/" }
  - { title: "WCAG 2.2 Understanding 4.1.3 — Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" }
---
## Quy tắc
- Mỗi mục có ô chọn; bấm cả nhãn cũng chọn được (ô chọn nằm trong `<label>`).
- Chưa chọn gì: không có thanh hành động hàng loạt, đầu danh sách chỉ có tiêu đề và ô "Chọn tất cả".
- Chọn từ 1 mục: đầu danh sách đổi thành thanh hành động, ngay trên các mục nó tác động. Thanh gồm:
  - ô chọn chung: đã chọn một phần thì ở trạng thái lửng (dấu gạch, `indeterminate`), chọn hết thì đánh dấu;
  - số đã chọn: "Đã chọn 3", trong vùng `role="status"` để trình đọc màn hình đọc khi số đổi;
  - "Chọn tất cả (12)" khi chưa chọn hết, nêu tổng số;
  - "Bỏ chọn" để xoá lựa chọn;
  - các hành động hàng loạt, theo `icon-first` (icon + `aria-label` nêu số mục: "Xoá 3 hoá đơn").
- Xoá hàng loạt mở dialog xác nhận của `confirm-delete-and-edit`: tiêu đề nêu số mục ("Xoá 3 hoá đơn?"), liệt kê tên khi ít mục, nút xác nhận đỏ ghi số mục.
- Nút xoá từng mục vẫn nằm trên mục, cạnh nút sửa (`delete-on-item`). Thanh hàng loạt là thêm, không thay.
- Mục đang chọn có nền đậm hơn một bậc, màu trung tính (`selected-is-neutral`), kèm dấu ✓ trong ô chọn.
- Chọn tất cả chỉ chọn các mục khớp bộ lọc đang bật. Danh sách nhiều trang thì nói rõ phạm vi ("Chọn cả 48 hoá đơn khớp bộ lọc").

## Vì sao
Người dùng cần biết mình đang tác động lên bao nhiêu mục trước khi bấm một hành động hàng loạt. NN/g khuyên có "Chọn tất cả" và đặt hành động trong một thanh theo ngữ cảnh. Thanh chỉ hiện khi có lựa chọn nên không chiếm chỗ lúc không dùng. Số đã chọn đặt cạnh nút xoá giúp người dùng phát hiện chọn nhầm trước khi xoá.

## Sai và đúng
**Sai:** Danh sách hoá đơn có nút "Xoá đã chọn" luôn nằm sẵn ở đầu, kể cả khi chưa chọn gì. Tick hai ô: đầu danh sách không đổi, không có số đã chọn, không có "Chọn tất cả" hay "Bỏ chọn". Bấm xoá mở dialog "Xoá các mục đã chọn?" không nói bao nhiêu mục.
**Đúng:** Chưa chọn gì thì đầu danh sách chỉ là tiêu đề. Tick hai ô: đầu danh sách đổi thành thanh "Đã chọn 2 · Chọn tất cả (4) · Bỏ chọn" kèm nút thùng rác "Xoá 2 hoá đơn". Bấm xoá mở dialog "Xoá 2 hoá đơn?" nêu tên hai hoá đơn; Huỷ được focus. Mỗi dòng vẫn có nút sửa và xoá riêng.
**Tại sao khác:** Người dùng luôn thấy mình đang chọn bao nhiêu mục và có lối chọn hết hay bỏ hết. Dialog xoá nêu đúng số mục nên khó xoá nhầm.

## Ngoại lệ
- Danh sách không có hành động hàng loạt nào: không cần ô chọn.
- Danh sách rất ngắn (2–3 mục) mà hành động hàng loạt hiếm dùng: có thể bỏ "Chọn tất cả", vẫn giữ số đã chọn.
- Màn hẹp: thanh có thể dính ở đáy màn hình thay vì đầu danh sách, vẫn đủ các phần trên.

## Cách kiểm
- Mở danh sách, chưa chọn gì: không thấy thanh hành động hàng loạt.
- Tick một mục: thanh hiện, ghi "Đã chọn 1"; ô chọn chung ở trạng thái lửng.
- Bấm "Chọn tất cả": mọi mục được chọn, số khớp tổng; bấm "Bỏ chọn": thanh biến mất.
- Chọn vài mục, bấm xoá: dialog nêu đúng số mục và tên, Huỷ được focus, Esc đóng mà không xoá.
- Mỗi dòng vẫn có nút sửa và xoá riêng.
- Bật trình đọc màn hình, tick thêm một mục: nghe số đã chọn mới.
