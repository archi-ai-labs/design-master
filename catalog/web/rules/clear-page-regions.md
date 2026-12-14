---
id: clear-page-regions
name_vi: Trang phân chia rõ khu vực
rule: "Màn hình làm việc chia thành các khu vực nhìn là thấy ranh giới: logo, menu, thanh đầu trang, nội dung. Menu chia nhóm và thu gọn, mở rộng được. Trong nội dung, mỗi chủ đề là một thẻ có tiêu đề riêng, cách đều nhau. Không đổ mọi thứ lên một nền liền."
short: "Trang chia khu vực rõ: logo, menu (chia nhóm, thu gọn được), đầu trang, nội dung; mỗi chủ đề một thẻ có tiêu đề."
group: layout
kind: pattern
strength: must
origin: user
quote: "Layout người ta phải phân chia rõ khu vực thế này. / Nên có phần rõ tách biệt vùng title với nội dung phía dưới. Menu đã dặn phải có thu vào phóng ra. Từng menuitem có thể được gom group. Logo cũng phải để tách biệt với menu. Layout phải đủ để user nhìn vào hiểu ngay đây là gì"
components: [page, navigation, card]
interaction: tap
motion: [sidebar-collapse]
related: [sidebar-app-nav, recognizable-icons, home-link-distinct, spacing-scale, equal-height-cards, consistent-placement, analytics-order]
autoplay:
  - [click, "[aria-expanded]"]
  - [wait, 1500]
  - [click, "[aria-expanded]"]
  - [wait, 1100]
status: approved
review_note: ""
---
## Quy tắc
- **Logo có chỗ riêng** ở đầu cột menu, ngăn với menu bằng đường kẻ; không nằm như một mục menu.
- **Menu tách khỏi nội dung** bằng đường viền hoặc nền khác một bậc. Các mục gom theo nhóm việc, giữa các nhóm có đường kẻ mảnh.
- **Menu thu gọn và mở rộng được:** thu thành cột icon để nội dung rộng ra, và nhớ lựa chọn cho lần sau. Nút thu gọn theo `recognizable-icons`.
- **Thanh đầu trang** là một dải riêng: tên trang và hành động tạo chính, có đường kẻ ngăn với nội dung. Vị trí từng thứ theo `consistent-placement`.
- **Mỗi chủ đề một thẻ:** có viền, có tiêu đề ở góc trên trái. Hai chủ đề khác nhau không nằm chung một thẻ.
- **Các thẻ thẳng lưới:** khoảng cách giữa các thẻ bằng nhau, mép thẻ thẳng hàng với nhau và với thanh đầu trang.
- Ranh giới làm bằng nền và viền trung tính, không tô mỗi khu vực một màu.
- Bên trong một thẻ thì nhóm bằng khoảng cách (`spacing-scale`).

## Vì sao
Người dùng tìm đúng khu vực trước rồi mới đọc chữ, nên ranh giới mờ bắt họ đọc cả trang để tìm một thứ. Màn hình làm việc như CRM, ERP có nhiều chủ đề cùng lúc; khu vực rõ giúp họ nhớ chỗ và lần sau nhìn thẳng vào đó. Menu thu gọn được thì bảng và biểu đồ rộng có thêm chỗ khi cần.

## Sai và đúng
**Sai:** Trang "Đơn hàng" có logo, menu, tên trang, hai số chính và danh sách đơn nằm chung một nền trắng, không có ranh giới nào. Menu không thu gọn được.
**Đúng:** Cùng nội dung và vị trí đó: logo và thanh đầu trang có đường kẻ ngăn, menu có viền và nút thu gọn ở giữa mép, vùng nội dung có nền xám, hai số chính và danh sách mỗi thứ một thẻ trắng.
**Tại sao khác:** Nhìn thoáng qua đã đếm được các khu vực và biết số nào thuộc tiêu đề nào, trước khi đọc chữ.

## Ngoại lệ
- Trang chỉ có một nội dung (một bảng, một form, một bài đọc): không cần bọc thẻ, vẫn tách logo, menu và thanh đầu trang.
- Trang giới thiệu, landing: chia phần bằng nền và khoảng trống lớn, không cần thẻ.
- Màn hẹp: menu theo `sidebar-app-nav`, các thẻ xếp một cột, ranh giới từng thẻ giữ nguyên.

## Cách kiểm
- Chụp màn hình rồi làm mờ tới khi không đọc được chữ: vẫn đếm đúng số khu vực.
- Chỉ vào một con số bất kỳ: thấy ngay nó thuộc thẻ nào và tiêu đề của thẻ đó.
- Đo khoảng cách giữa các thẻ: bằng nhau theo cả chiều ngang và dọc.
- Bấm nút thu gọn: menu còn cột icon, nội dung rộng ra. Tải lại trang: menu giữ trạng thái vừa chọn.
