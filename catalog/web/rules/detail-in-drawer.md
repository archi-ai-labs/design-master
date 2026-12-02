---
id: detail-in-drawer
name_vi: Xem chi tiết một mục trong drawer bên phải
rule: "Mở chi tiết một mục từ danh sách thì dùng drawer bên phải, danh sách vẫn thấy và bấm được. Chi tiết phức tạp (nhiều tab, nhiều section) thì dùng trang riêng có URL. Không mở dialog chồng dialog, trừ alertdialog xác nhận."
short: "Chi tiết mục: drawer phải, danh sách vẫn bấm được; phức tạp: trang có URL; không dialog chồng dialog trừ alertdialog."
group: page
kind: pattern
strength: should
origin: proposed
components: [sheet, list, page]
interaction: tap
related: [entry-form-in-dialog, url-keeps-state, selected-is-neutral, unsaved-changes-guard, confirm-delete-and-edit, current-location-visible, drawer-slide]
autoplay:
  - [click, "[data-row='1']"]
  - [wait, 1300]
  - [click, "[data-row='2']"]
  - [wait, 1300]
  - [click, "[aria-label=Đóng]"]
  - [wait, 700]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Modal & Nonmodal Dialogs: When (& When Not) to Use Them", url: "https://www.nngroup.com/articles/modal-nonmodal-dialog/" }
  - { title: "NN/g — Bottom Sheets (về sheet: không chồng sheet, nội dung phức tạp, nút Quay lại)", url: "https://www.nngroup.com/articles/bottom-sheet/" }
  - { title: "WAI-ARIA APG — Dialog (modal): focus khi mở, Esc, trả focus", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
---
## Quy tắc
- Bấm một mục trong danh sách để xem chi tiết: mở **drawer bên phải**, không chuyển trang, không mở dialog giữa màn hình.
- Drawer không có lớp nền tối che danh sách; danh sách vẫn thấy và bấm được (drawer không modal).
- Bấm mục khác trong danh sách thì drawer đổi sang mục đó. Mục đang mở được đánh dấu bằng màu trung tính (`selected-is-neutral`) và `aria-current="true"`.
- Drawer có tiêu đề là tên mục, nút ✕ "Đóng" ở góc trên. Esc đóng drawer. Mở thì focus vào drawer; đóng thì focus quay về dòng đã mở nó.
- Drawer ghi vào URL (ví dụ `?post=1042`) theo `url-keeps-state`: gửi link mở thẳng drawer; nút Quay lại đóng drawer.
- **Chi tiết phức tạp** (nhiều tab, nhiều section, cần đọc lâu hay so sánh) thì mở **trang riêng có URL**, không nhồi vào drawer. Drawer có thể có link "Mở trang đầy đủ".
- **Không chồng dialog:** từ drawer hay dialog không mở thêm drawer hay dialog khác. Việc cần thêm chỗ (sửa, xem mục liên quan) thì làm ngay trong drawer, hoặc chuyển sang trang riêng.
- Ngoại lệ duy nhất được chồng lên drawer: alertdialog xác nhận (xoá, lưu thay đổi theo `confirm-delete-and-edit`; rời khi chưa lưu theo `unsaved-changes-guard`).

## Vì sao
Người xem chi tiết thường xem nhiều mục liên tiếp, nên danh sách phải còn đó để chọn mục kế tiếp mà không mất chỗ đang đứng. NN/g nhận xét hộp thoại không modal cho người dùng tiếp tục làm việc với nội dung chính, còn sheet giữ được một phần ngữ cảnh mà trang mới làm mất. Cũng theo NN/g, nội dung phức tạp không hợp với sheet, và chồng nhiều sheet bắt người dùng nhớ mình đang ở lớp nào.

## Sai và đúng
**Sai:** Bấm dòng "Ra mắt khoá IELTS" mở dialog giữa màn hình, nền tối che hết danh sách. Muốn xem "Ưu đãi Black Friday" phải đóng dialog, tìm lại dòng, rồi mở lại.
**Đúng:** Bấm cùng dòng mở drawer bên phải; danh sách vẫn thấy, dòng đang mở có nền xám đậm hơn. Bấm "Ưu đãi Black Friday" thì drawer đổi ngay sang bài đó. ✕ hoặc Esc đóng drawer.
**Tại sao khác:** Người dùng đi qua từng mục bằng một lần bấm và luôn thấy mình đang ở đâu trong danh sách. Dialog che mất ngữ cảnh và bắt mở, đóng lại cho mỗi mục.

## Ngoại lệ
- Form nhập liệu mở từ trang phân tích theo `entry-form-in-dialog`, không theo quy tắc này.
- Màn hẹp không đủ chỗ cho cả danh sách và drawer: drawer phủ hết bề ngang như một trang con, có nút quay lại danh sách, vẫn ghi vào URL.
- Danh sách mà mỗi mục chỉ có vài thông tin ngắn: mở rộng ngay trên dòng thay cho drawer.

## Cách kiểm
- Bấm một dòng: drawer mở bên phải, danh sách vẫn thấy, không có nền tối.
- Bấm dòng khác khi drawer đang mở: drawer đổi sang mục đó, dòng được đánh dấu đổi theo.
- Esc hoặc ✕: drawer đóng, focus về đúng dòng đã mở.
- Copy URL khi drawer đang mở, mở trong tab mới: drawer mở sẵn đúng mục. Bấm Quay lại: drawer đóng.
- Trong drawer, tìm thao tác mở dialog hay drawer thứ hai: chỉ được có alertdialog xác nhận.
- Mục có nhiều tab hay nhiều section: mở bằng trang riêng có URL, không bằng drawer.
