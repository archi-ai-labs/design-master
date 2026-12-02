---
id: undo-instead-of-confirm
name_vi: Có hoàn tác thật thì làm ngay, khỏi hỏi
rule: "Khi dự án đã chọn có hoàn tác thật (ghi trong DESIGN.md), xoá đảo ngược được thì làm ngay và hiện toast có nút Hoàn tác khoảng 6–8 giây, thay cho dialog. Việc không đảo ngược được hoặc ảnh hưởng lớn vẫn hỏi theo confirm-delete-and-edit."
short: "Có hoàn tác (DESIGN.md): xoá đảo ngược được làm ngay + toast Hoàn tác 6–8 giây; mất hẳn hay ảnh hưởng lớn vẫn hỏi."
group: confirm
kind: pattern
strength: should
origin: proposed
components: [toast, list, button]
interaction: tap
related: [confirm-delete-and-edit, delete-on-item, success-fades-error-stays, toast-stack, list-add-remove, swipe-actions]
autoplay:
  - [click, "[aria-label^=Xoá]"]
  - [wait, 1500]
  - [click, "[role=alertdialog] button:last-child"]
  - [wait, 1000]
  - [click, "text=Hoàn tác"]
  - [wait, 1500]
status: approved
review_note: ""
sources:
  - { title: "NN/g: Confirmation Dialogs Can Prevent User Errors (If Not Overused)", url: "https://www.nngroup.com/articles/confirmation-dialog/" }
  - { title: "Material 3: Snackbar", url: "https://m3.material.io/components/snackbar/overview" }
  - { title: "WCAG 2.2 Understanding 2.2.1: Timing Adjustable", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html" }
---
## Quy tắc
- Mặc định vẫn là `confirm-delete-and-edit`: xoá và lưu thay đổi phải qua dialog. Quy tắc này là cách làm chi tiết cho ngoại lệ "có hoàn tác thật" của quy tắc đó, và chỉ áp khi DESIGN.md của dự án đã ghi chọn ngoại lệ này.
- Việc **đảo ngược được** (xoá vào thùng rác, lưu trữ, gỡ khỏi danh sách, bỏ gán nhãn): làm ngay khi bấm, không mở dialog.
- Ngay sau đó hiện toast `role="status"`: nói đã làm gì với mục nào ("Đã xoá Hoá đơn #1042") và có nút **"Hoàn tác"**.
- Toast có Hoàn tác ở lại khoảng 6–8 giây, dừng đếm khi rê chuột hoặc focus vào nó (`success-fades-error-stays`). Hết giờ thì việc vẫn đảo ngược được ở nơi khác (thùng rác, mục đã lưu trữ).
- Bấm Hoàn tác: mục quay lại đúng chỗ cũ, focus về mục đó.
- Việc **không đảo ngược được** hoặc **ảnh hưởng lớn** (xoá vĩnh viễn, xoá nhiều mục, kéo theo dữ liệu liên kết, gửi ra ngoài, liên quan tiền) vẫn hỏi bằng dialog theo `confirm-delete-and-edit`.

## Vì sao
Dialog hỏi cho mọi lần xoá khiến người dùng bấm "Xoá" theo phản xạ, nên tới lúc cần thì dialog không còn chặn được lỗi. NN/g ghi nhận điều này: xác nhận dùng quá nhiều sẽ mất tác dụng, và với việc đảo ngược được thì hoàn tác tốt hơn hỏi trước. Làm ngay kèm Hoàn tác giữ nhịp làm việc mà vẫn cứu được lần bấm nhầm.

## Sai và đúng
**Sai:** Dự án đã ghi trong DESIGN.md là chọn hoàn tác (thùng rác giữ 30 ngày), nhưng bấm ✕ trên bản nháp nào cũng mở dialog "Xoá bản nháp …?", phải bấm thêm "Xoá bản nháp". Xoá rồi không có cách lấy lại ngay.
**Đúng:** Cùng danh sách, bấm ✕ là bản nháp biến mất ngay. Toast "Đã xoá “Ưu đãi tháng 12”" có nút "Hoàn tác" ở lại 7 giây, dừng đếm khi rê chuột hoặc focus. Bấm "Hoàn tác": bản nháp quay lại đúng chỗ cũ, focus về nó.
**Tại sao khác:** Việc lấy lại được thì không bắt hỏi, nên dialog còn hiếm và người dùng đọc nó thật khi gặp việc mất hẳn (xoá vĩnh viễn trong thùng rác vẫn hỏi theo `confirm-delete-and-edit`).

## Ngoại lệ
- Dự án chưa ghi ngoại lệ hoàn tác trong DESIGN.md: theo `confirm-delete-and-edit`, không theo quy tắc này.
- Lưu thay đổi trong form sửa: vẫn theo dialog liệt kê cũ → mới của `confirm-delete-and-edit`.

## Cách kiểm
- Đọc DESIGN.md: có ghi chọn hoàn tác thật không. Không có thì dừng ở đây.
- Liệt kê các nút xoá, gỡ, lưu trữ; đánh dấu cái nào lấy lại được.
- Bấm một việc lấy lại được: không có dialog; toast có "Hoàn tác" hiện ra và ở lại khoảng 6–8 giây; rê chuột vào thì không tắt.
- Bấm Hoàn tác: mục quay lại đúng chỗ, focus về mục đó.
- Bấm một việc không lấy lại được: dialog xác nhận vẫn mở.
