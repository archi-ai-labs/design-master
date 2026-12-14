<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# current-item — Đánh dấu mục đang ở
Thứ bậc & định hướng · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Mỗi trang đánh dấu đúng một mục menu đang ở. Nhấn bằng màu trung tính (nền và chữ đậm hơn), không tô màu nhấn.

- **Liên quan:** `red-means-danger`, `mostly-neutral-color`, `home-link-distinct`, `tab-indicator-shared`, `clear-breadcrumb`, `page-title-matches-nav`


- **Code và lý do từng phần:** `references/rules/selected-is-neutral.md` (bắt buộc), `references/rules/current-location-visible.md` (nên)

## Quy tắc
**1. Mục đang chọn nhấn trung tính** (bắt buộc)

Mục đang chọn trong sidebar, tab hay segmented control được nhấn bằng **màu trung tính**:
- nền đậm hơn các mục khác một bậc (xám nhạt trên nền trắng, hoặc ngược lại trên nền tối);
- icon và chữ chuyển sang màu chữ chính, chữ đậm hơn;
- mục chưa chọn giữ icon xám.

Không tô mục đang chọn bằng màu accent chói (xanh, đỏ, tím…). Báo cho trình đọc màn hình bằng `aria-current="page"` (link) hoặc `aria-selected` (tab), không chỉ bằng màu.

**2. Menu luôn cho biết mình đang ở đâu** (nên)

- Mọi trang có đúng **một** mục menu được đánh dấu "đang ở đây", ở mỗi cấp menu.
- Trang khớp đúng một mục menu: mục đó có `aria-current="page"`.
- Trang con, trang chi tiết (vd. `/campaigns/lunar-new-year-2026`): đánh dấu mục cha "Chiến dịch" với `aria-current="true"`. So khớp theo tiền tố đường dẫn, không so khớp tuyệt đối.
- Cách nhấn mạnh (nền, độ đậm, màu) theo `selected-is-neutral`; quy tắc này chỉ yêu cầu dấu đó luôn có mặt.
- Mục đang chọn vẫn là link bấm được (về trang gốc của mục đó).

## Vì sao
Dấu đang ở đây phải luôn có, nhưng không được giành chú ý với nội dung trang.

## Sai và đúng
**Sai:** Ở trang chi tiết chiến dịch không mục nào được đánh dấu; chỗ có đánh dấu thì hồng chói át cả trang.
**Đúng:** Mục Chiến dịch có nền xám và chữ đậm, kể cả khi đang ở trang chi tiết bên trong.
**Tại sao khác:** Luôn biết mình ở đâu mà mắt vẫn nhìn vào nội dung.

## Ngoại lệ
**1. Mục đang chọn nhấn trung tính** (bắt buộc)

- Sidebar nền tối (màu mực): mục đang chọn có thể là nền sáng (ví dụ tab thư mục màu nền trang). Vẫn là trung tính, không phải accent.
- Link home/workspace cấp cao nhất có màu riêng, xem `home-link-distinct`. Đó không phải trạng thái chọn.

**2. Menu luôn cho biết mình đang ở đâu** (nên)

- Trang không thuộc mục menu nào (trang lỗi, trang đăng nhập): không đánh dấu mục nào là đúng.
- Link về trang chủ / workspace cấp cao nhất theo `home-link-distinct`, không tính là một mục menu thường.
- Tab trong trang dùng `aria-selected`, không dùng `aria-current`.

## Cách kiểm
**1. Mục đang chọn nhấn trung tính** (bắt buộc)

- Mở từng trang: mục đang chọn trên menu và tab không dùng màu accent hay đỏ, cam, xanh lá làm nền hoặc chữ.
- Tắt màu (chế độ xám của trình duyệt hoặc ảnh chụp đen trắng): vẫn nhận ra mục đang chọn nhờ nền và độ đậm.
- Kiểm code: mục đang chọn có `aria-current="page"` hoặc `aria-selected="true"`.

**2. Menu luôn cho biết mình đang ở đâu** (nên)

- Mở từng mục menu: mục đó được nhấn, có `aria-current="page"`.
- Mở một trang chi tiết bằng cách dán thẳng URL: mục cha vẫn được nhấn, có `aria-current="true"`.
- Trên mỗi trang, đếm mục có `aria-current` trong mỗi menu: đúng một.

Nguồn: [NN/g — Navigation: You Are Here](https://www.nngroup.com/articles/navigation-you-are-here/) · [W3C WAI Tutorials — Menu Structure: indicate the current item](https://www.w3.org/WAI/tutorials/menus/structure/) · [MDN — aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current)
