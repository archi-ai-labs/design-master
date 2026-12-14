<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# control-placement — Chỗ đặt điều khiển
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · bắt buộc

> Điều khiển nằm sát thứ nó điều khiển. Không thêm một hàng riêng nếu thứ đang hiện làm nút được, như tên dự án chính là nút đổi dự án.

- **Liên quan:** `icon-near-object`, `key-control-prominent`, `gesture-has-alternative`, `custom-dropdown`


- **Code và lý do từng phần:** `references/rules/control-beside-target.md` (bắt buộc), `references/rules/no-extra-control-row.md` (bắt buộc)

## Quy tắc
**1. Điều khiển nằm ngay cạnh thứ nó điều khiển** (bắt buộc)

- Mỗi điều khiển nằm **sát thứ nó tác động**: nút chuyển tuần ‹ Hôm nay › nằm ở header của lịch, cạnh nhãn "Tuần 49"; nút sắp xếp nằm trên đầu bảng; nút làm mới nằm trên card số liệu.
- **Hero (đầu trang) chỉ chứa hành động tạo chính** của trang (ví dụ "+ Tạo bài"). Không đặt ở hero các điều khiển của một phần cụ thể bên dưới.
- Nhóm các nút điều khiển liên quan bằng `role="group"` có nhãn. Nút chỉ có mũi tên cần `aria-label` ("Tuần trước", "Tuần sau").

**2. Không thêm hàng chỉ để chứa điều khiển** (bắt buộc)

Trước khi thêm một hàng mới chỉ để đặt một điều khiển, xem phần tử đang hiển thị thứ đó có tự làm điều khiển được không.
- **Tên dự án / workspace** ở đầu trang chính là nút đổi dự án: chevron ▾ đặt **ngay sau chữ**, bấm vào mở danh sách dự án.
- Nút đó vẫn là nút thật: `aria-haspopup`, `aria-expanded`, tên truy cập nói rõ cả giá trị lẫn việc nó làm ("Chiến dịch Tết, đổi dự án"). Menu mở ra đi được bằng ↑↓, Enter chọn, Esc đóng và trả focus về nút.
- Không đặt thêm hàng "Dự án: [dropdown]" phía trên hay dưới tiêu đề lặp lại đúng cái tên đó.

## Vì sao
Nút đặt xa thứ nó điều khiển thì người dùng phải bấm thử mới biết.

## Sai và đúng
**Sai:** Nút chuyển tuần nằm cạnh tên chiến dịch, cách lịch cả một khối thống kê. Thêm một hàng "Dự án" lặp lại tên vừa hiện.
**Đúng:** Nút chuyển tuần nằm ngay trên lịch. Tên chiến dịch là nút đổi dự án.
**Tại sao khác:** Nhìn vị trí là biết nút tác động vào đâu, và trang bớt một hàng.

## Ngoại lệ
**1. Điều khiển nằm ngay cạnh thứ nó điều khiển** (bắt buộc)

- Điều khiển tác động lên **cả trang** (khoảng thời gian chung cho mọi biểu đồ, chọn workspace) thì đặt ở đầu trang là đúng chỗ, vì thứ nó điều khiển chính là cả trang.
- Màn hẹp: điều khiển có thể xuống dòng dưới nhãn, nhưng vẫn nằm trong khối của thứ nó điều khiển.

**2. Không thêm hàng chỉ để chứa điều khiển** (bắt buộc)

- Điều khiển cần nhiều lựa chọn cùng lúc (thanh lọc nhiều tiêu chí) thì một thanh riêng là hợp lý, xem `compact-filter-bar`.
- Điều khiển quan trọng nhất trang (ví dụ trạng thái duyệt) cần nổi bật và có nhãn riêng, xem `key-control-prominent`. Không nhét nó vào chữ thường.

## Cách kiểm
**1. Điều khiển nằm ngay cạnh thứ nó điều khiển** (bắt buộc)

- Với mỗi điều khiển, hỏi: "nó đổi cái gì?". Đường từ nút tới thứ đó phải ngắn, cùng một khối (card, section, header bảng).
- Hero: chỉ có tiêu đề, mô tả và hành động tạo chính. Mọi nút khác phải có lý do tác động lên cả trang.

**2. Không thêm hàng chỉ để chứa điều khiển** (bắt buộc)

- Tìm các hàng chỉ có một nhãn + một điều khiển. Giá trị của điều khiển đó đã hiện ở đâu đó trên màn hình chưa? Nếu có, gộp điều khiển vào chỗ đó.
- Tiêu đề kiêm nút: có chevron ngay sau chữ, có trạng thái hover/focus, đọc được bằng trình đọc màn hình là một nút mở menu.

Nguồn: [WAI-ARIA APG — Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
