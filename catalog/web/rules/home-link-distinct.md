---
id: home-link-distinct
name_vi: Link home/workspace khác hẳn mục menu
rule: "Link home/workspace cấp cao nhất phải khác hẳn các mục menu: có màu riêng, tách khỏi danh sách bên dưới, không trông như một mục menu nữa."
short: "Link home/workspace cấp cao nhất khác hẳn mục menu: màu riêng, tách khỏi danh sách, không trông như một mục menu."
group: color
kind: guideline
strength: must
origin: user
components: [navigation]
interaction: static
related: [selected-is-neutral, mostly-neutral-color, clear-breadcrumb]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Link về home hoặc workspace (tên tổ chức, tên dự án cấp cao nhất) ở đầu sidebar:
- có **màu riêng**, khác hẳn kiểu của các mục menu (ví dụ một khối pill tô màu có logo workspace);
- **tách khỏi danh sách** bên dưới bằng khoảng cách hoặc đường kẻ;
- không dùng cùng cỡ chữ, cùng kiểu dòng với các mục menu.

Màu cụ thể do DESIGN.md của dự án chọn (ví dụ pill vàng).

## Vì sao
Link home là cấp cao hơn mọi mục menu: nó là "mình đang ở workspace nào", không phải "mình đang xem trang nào". Khi nó trông y như một mục menu, người dùng đọc nó như một trang ngang hàng với Lịch đăng hay Báo cáo, và không thấy được chỗ để quay về điểm xuất phát hay đổi workspace.

## Sai và đúng
**Sai:** "Bee Center" là dòng đầu tiên trong danh sách menu, cùng icon xám, cùng cỡ chữ với "Lịch đăng", "Bài viết", "Kênh".
**Đúng:** "Bee Center" là khối pill màu vàng có logo workspace, đặt riêng ở đầu sidebar, có đường kẻ ngăn với danh sách menu bên dưới.
**Tại sao khác:** Nhìn là biết đâu là workspace, đâu là các trang trong đó. Hai cấp không còn lẫn vào nhau.

## Ngoại lệ
- Sản phẩm chỉ có một workspace và không có trang home riêng: có thể chỉ đặt logo sản phẩm, không cần link.
- Sidebar thu gọn thành dải icon: link home thu thành ô logo workspace, vẫn giữ màu riêng.

## Cách kiểm
- Che chữ: vẫn phân biệt được link home với các mục menu nhờ màu và hình khối.
- Link home không nằm trong cùng `<ul>` với các mục menu, có tên truy cập rõ ("Bee Center, về trang chủ").
- Màu của link home khác màu nền của mục menu đang chọn.
