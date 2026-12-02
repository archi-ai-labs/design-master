---
id: thumb-zone-actions
name_vi: Hành động chính trong tầm ngón cái trên mobile
rule: "Trên mobile, hành động chính của màn hình nằm ở nửa dưới, trong tầm ngón cái (ví dụ thanh dưới cố định). Hành động nguy hiểm cấp trang (xoá cả bài, huỷ chiến dịch) không đặt ở chỗ ngón cái chạm nhiều nhất, không sát nút chính, không mang kiểu nút chính."
short: "Mobile: hành động chính ở nửa dưới (tầm ngón cái); nguy hiểm cấp trang tránh chỗ đó, không sát, không giống nút chính."
group: layout
kind: guideline
strength: should
origin: proposed
components: [navigation, button, page]
interaction: static
related: [touch-target-size, one-primary-action, consistent-placement, delete-on-item, confirm-delete-and-edit, red-means-danger]
status: approved
review_note: ""
sources:
  - { title: "Apple HIG — Designing for iOS (Best practices)", url: "https://developer.apple.com/design/human-interface-guidelines/designing-for-ios" }
  - { title: "Apple HIG — Buttons (Role)", url: "https://developer.apple.com/design/human-interface-guidelines/buttons" }
  - { title: "NN/g — Dangerous UX: Consequential Options Close to Benign Options", url: "https://www.nngroup.com/articles/proximity-consequential-options/" }
---
## Quy tắc
- Màn hình mobile có một hành động chính (Đăng bài, Lưu, Thanh toán): đặt ở **nửa dưới** màn hình, thường là thanh dưới cố định, nút đủ rộng để chạm bằng ngón cái.
- Thanh dưới cố định không che nội dung cuối trang: chừa `padding-bottom` bằng chiều cao thanh, cộng `env(safe-area-inset-bottom)`.
- Hành động nguy hiểm **cấp trang** (Xoá bài nháp, Huỷ chiến dịch, Đăng xuất) không nằm ở thanh dưới, không đứng sát nút chính, không dùng kiểu nút chính. Đặt nó ở thanh trên, vẫn hiện rõ, không giấu vào menu.
- Nút xoá trên **từng mục** trong danh sách vẫn theo `delete-on-item`: ngay trên mục, cạnh nút sửa. Quy tắc này chỉ nói về thanh cố định và hành động cấp trang.
- Bấm hành động nguy hiểm vẫn mở dialog xác nhận (`confirm-delete-and-edit`).
- Cỡ vùng bấm theo `touch-target-size`; quy tắc này chỉ nói về vị trí.

## Vì sao
Trên điện thoại, nút chính ở góc trên bắt người dùng đổi cách cầm máy, còn chỗ dễ chạm nhất lại dễ bị chạm nhầm nhất. Apple HIG ghi rằng điều khiển ở vùng giữa hoặc dưới màn hình dễ với và thoải mái hơn. Apple cũng dặn không gán vai trò nút chính cho hành động phá huỷ, vì người ta hay bấm nút nổi bật mà không đọc. NN/g cho thấy hành động hậu quả lớn đặt đúng chỗ tay quen bấm thì dễ bị chạm nhầm; với thanh cố định cấp trang trên điện thoại, chỗ đó là thanh dưới.

## Sai và đúng
**Sai:** Màn "Bài nháp" trên điện thoại: nút "Đăng" nhỏ ở góc trên bên phải, xa ngón cái. Thanh dưới cố định, chỗ ngón cái nghỉ, lại là nút "Xoá bản nháp" rộng cả màn.
**Đúng:** Cùng màn đó: thanh dưới cố định có "Lưu nháp" (viền) và "Đăng bài" (nút chính), trong tầm ngón cái. Nút xoá (icon thùng rác đỏ) vẫn hiện rõ ở thanh trên, có nhãn "Xoá bản nháp".
**Tại sao khác:** Việc làm nhiều nhất nằm đúng chỗ ngón cái tới dễ nhất. Việc không lấy lại được phải với tay lên mới bấm được, nên khó chạm nhầm.

## Ngoại lệ
- Màn hình máy tính, máy tính bảng dùng bàn phím và chuột: hành động chính đặt theo bố cục chung (`consistent-placement`), không cần dồn xuống dưới.
- Màn có bàn phím ảo đang mở (đang gõ bình luận): nút gửi nằm ngay trên bàn phím, cạnh ô nhập.
- Màn mà xoá là việc chính (thùng rác, dọn bản nháp hàng loạt): nút xoá được ở thanh dưới, vẫn qua dialog xác nhận.

## Cách kiểm
- Mở màn hình ở giả lập điện thoại: hành động chính nằm ở nửa dưới.
- Cầm điện thoại thật một tay: chạm được nút chính mà không đổi cách cầm.
- Xem thanh dưới cố định: không có nút xoá, huỷ hay đăng xuất.
- Cuộn tới cuối trang: thanh dưới không che dòng nội dung cuối.
- Nút xoá cấp trang vẫn thấy ngay, không nằm trong menu ⋯.
