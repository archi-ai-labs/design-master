---
id: selected-is-neutral
name_vi: Mục đang chọn nhấn trung tính
rule: "Mục đang chọn (menu, tab) nhấn bằng màu trung tính: nền đậm hơn một bậc, icon và chữ đậm hơn. Không tô màu accent chói."
short: "Mục đang chọn (menu, tab) nhấn bằng màu trung tính: nền đậm hơn một bậc, icon và chữ đậm hơn; không tô màu accent chói."
group: color
kind: guideline
strength: must
origin: user
components: [navigation, tabs]
interaction: static
related: [red-means-danger, mostly-neutral-color, home-link-distinct, tab-indicator-shared]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Mục đang chọn trong sidebar, tab hay segmented control được nhấn bằng **màu trung tính**:
- nền đậm hơn các mục khác một bậc (xám nhạt trên nền trắng, hoặc ngược lại trên nền tối);
- icon và chữ chuyển sang màu chữ chính, chữ đậm hơn;
- mục chưa chọn giữ icon xám.

Không tô mục đang chọn bằng màu accent chói (xanh, đỏ, tím…). Báo cho trình đọc màn hình bằng `aria-current="page"` (link) hoặc `aria-selected` (tab), không chỉ bằng màu.

## Vì sao
Mục đang chọn là thứ người dùng nhìn thấy suốt thời gian ở trang đó. Tô nó bằng màu accent chói thì khối màu đó lấn át nội dung trang và giành mắt với những chỗ thật sự cần chú ý (việc chờ duyệt, lỗi, nút tạo). Người dùng chỉ cần biết "mình đang ở đây", và nền đậm hơn một bậc cùng icon đậm là đủ để thấy điều đó.

## Sai và đúng
**Sai:** Sidebar có 5 mục, mục "Lịch đăng" đang chọn là khối xanh accent, chữ trắng. Khối xanh là thứ nổi nhất màn hình.
**Đúng:** Cùng sidebar, "Lịch đăng" có nền xám đậm hơn, icon và chữ màu mực, chữ đậm. Các mục khác icon xám. Màn hình không có khối màu nào.
**Tại sao khác:** Vẫn thấy ngay mình đang ở đâu, nhưng mắt không bị kéo về sidebar. Màu accent còn dành cho chỗ thật sự cần nó.

## Ngoại lệ
- Sidebar nền tối (màu mực): mục đang chọn có thể là nền sáng (ví dụ tab thư mục màu nền trang). Vẫn là trung tính, không phải accent.
- Link home/workspace cấp cao nhất có màu riêng, xem `home-link-distinct`. Đó không phải trạng thái chọn.

## Cách kiểm
- Mở từng trang: mục đang chọn trên menu và tab không dùng màu accent hay đỏ, cam, xanh lá làm nền hoặc chữ.
- Tắt màu (chế độ xám của trình duyệt hoặc ảnh chụp đen trắng): vẫn nhận ra mục đang chọn nhờ nền và độ đậm.
- Kiểm code: mục đang chọn có `aria-current="page"` hoặc `aria-selected="true"`.
