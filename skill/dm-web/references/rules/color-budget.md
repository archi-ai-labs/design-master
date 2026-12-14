<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# color-budget — Màu của giao diện: ít màu, một màu nhấn, gradient đúng chỗ
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · nên

> Khoảng 90% giao diện là màu trung tính. Mọi thứ bấm được dùng chung một màu nhấn. Gradient màu thương hiệu dùng cho hero, banner và thẻ nổi bật; bảng và ô nhập nên để phẳng.

- **Liên quan:** `red-means-danger`, `attention-is-warm`, `selected-is-neutral`, `like-burst`, `row-highlight-flash`, `home-link-distinct`, `contrast-aa`, `one-primary-action`, `gradient-ambient-bg`, `no-glow-affordance`, `page-banner-always`


- **Code và lý do từng phần:** `references/rules/mostly-neutral-color.md` (nên), `references/rules/one-accent-per-view.md` (nên), `references/rules/gradient-for-depth.md` (nên)

## Quy tắc
**1. Khoảng 90% màu trung tính** (nên)

- Khoảng **90% bề mặt** (nền, card, chữ, viền, icon) là màu trung tính: trắng, xám, màu mực.
- Muốn phân biệt các phần thì dùng **cấu trúc**: cỡ và độ đậm chữ, khoảng cách, nhóm, đường kẻ, vị trí.
- Màu chỉ xuất hiện khi nó **mã hoá trạng thái** với nghĩa cố định: cam là chờ xử lý, xanh lá là đang chạy hoặc thành công, đỏ là lỗi hoặc xoá. Logo thương hiệu giữ màu thật.
- Không tô mỗi card, mỗi mục một màu chỉ để "cho vui mắt".

**2. Một màu nhấn cho mọi thứ bấm được** (nên)

- Dự án chọn **một** màu nhấn (accent) cho thứ bấm được: nút chính, link, công tắc và ô chọn đang bật, vòng focus.
- Màu nhấn có thể là màu thương hiệu hoặc màu mực (nút chính màu mực cũng là một màu nhấn).
- Trên một màn hình không có màu nhấn thứ hai: link không tím khi nút xanh, công tắc không xanh ngọc khi link xanh dương.
- Màu nhấn không dùng cho mục đang chọn của menu, tab (`selected-is-neutral`) và không dùng làm màu trang trí, trừ gradient ở hero, banner, thẻ nổi bật (`gradient-for-depth`).
- Các màu trạng thái (đỏ lỗi, cam chờ, xanh lá thành công) không tính là màu nhấn và giữ nguyên nghĩa của chúng.

**3. Gradient có chiều sâu: nền yên, màu dồn về một phía** (nên)

- Chọn một trong ba kiểu, lấy code từ demo Đúng, không tự kéo gradient mới:
  - **Rạng sáng** (`dawn`): mặc định cho app. Nền gần trắng, ánh sáng mềm tụ ở góc phải, chữ màu mực.
  - **Chàm đêm** (`night`): một thẻ cần nổi bật trên trang. Nền rất tối, sáng dần từ mép dưới, có hạt mịn, chữ trắng.
  - **Lụa** (`Silk`): trang giới thiệu, hero. Nền trắng, một dải lụa dệt từ sợi mảnh ở bên phải.
- Cả ba lấy màu từ **một biến màu thương hiệu**. Đổi biến đó theo DESIGN.md, không chép mã màu chàm của demo.
- Phần lớn nền để yên. Màu dồn về một phía, gồm 2–4 lớp sáng mờ chồng nhau.
- Chữ và nút nằm ở phần nền yên. Nút trên đó để màu đặc.
- Trộn màu bằng `in oklab` hoặc `oklch()`, để chỗ chuyển màu không bị xỉn.
- Một màn hình app có tối đa một khối gradient; bảng, ô nhập và thẻ số liệu thường để phẳng.
- Không dùng đỏ, cam đậm của màu trạng thái để trang trí (`red-means-danger`, `attention-is-warm`). Ánh ấm rất nhạt thì được.
- Muốn có chuyển động thì cho các lớp sáng trôi thật chậm, có nút tạm dừng khi chạy quá 5 giây, đứng yên khi bật giảm chuyển động (`gradient-ambient-bg`).

## Vì sao
Màu xuất hiện ít thì mỗi chỗ có màu mới nói lên được điều gì. Chỗ nào cũng có màu thì không chỗ nào nổi, còn phẳng hết thì trang nhạt nhoà.

## Sai và đúng
**Sai:** Ba thẻ số liệu ba màu nền, nút xanh lá, link tím, công tắc cam. Riêng khối doanh thu quan trọng nhất lại xám phẳng.
**Đúng:** Thẻ số liệu trắng. Nút, link và công tắc cùng một màu xanh. Chỉ khối doanh thu có ánh gradient ở góc phải.
**Tại sao khác:** Nhìn một lần là biết số nào chính và thứ gì bấm được.

## Ngoại lệ
**1. Khoảng 90% màu trung tính** (nên)

- Hero, banner và thẻ nổi bật được có gradient màu thương hiệu (`gradient-for-depth`).
- Banner đầu trang và minh hoạ được có màu, vì đó là phần hình ảnh của sản phẩm, không phải dữ liệu.
- Biểu đồ nhiều chuỗi cần màu phân loại. Dùng bảng màu dịu, nhất quán, không lấy đỏ, cam làm màu chuỗi.
- Logo nền tảng, logo workspace giữ màu thương hiệu thật.

**2. Một màu nhấn cho mọi thứ bấm được** (nên)

- Màu trạng thái có nghĩa cố định: đỏ cho lỗi và xoá (`red-means-danger`), cam cho chờ xử lý (`attention-is-warm`), xanh lá cho thành công.
- Link home/workspace có màu riêng theo `home-link-distinct`.
- Logo nền tảng và biểu đồ nhiều chuỗi giữ màu riêng (xem ngoại lệ của `mostly-neutral-color`).

**3. Gradient có chiều sâu: nền yên, màu dồn về một phía** (nên)

- Gradient kỹ thuật (mép minh hoạ mờ dần, bóng báo còn nội dung khi cuộn, khung xương đang tải) theo quy tắc riêng của chúng.
- Thương hiệu có gradient chính thức ghi trong DESIGN.md: dùng đúng gradient đó.

## Cách kiểm
**1. Khoảng 90% màu trung tính** (nên)

- Chụp màn hình rồi chuyển sang ảnh xám: bố cục vẫn đọc được, các phần vẫn phân biệt được.
- Đếm diện tích có màu (không tính logo, minh hoạ): ước lượng không quá khoảng 10% màn hình.
- Mỗi chỗ có màu trả lời được câu "màu này báo trạng thái gì?". Không trả lời được thì bỏ màu.

**2. Một màu nhấn cho mọi thứ bấm được** (nên)

- Liệt kê màu của mọi nút chính, link, công tắc, ô chọn, vòng focus trên màn hình: chỉ được một màu (không tính màu trạng thái).
- Tìm trong CSS các màu không phải token: mỗi màu nhấn mới phải bỏ hoặc thay bằng token màu nhấn.
- Chụp màn hình, che phần chữ: mọi chỗ có màu nhấn đều là thứ bấm được.

**3. Gradient có chiều sâu: nền yên, màu dồn về một phía** (nên)

- Che phần có màu đi: hơn nửa khối vẫn là nền yên, và toàn bộ chữ nằm trong phần đó.
- Đổi biến màu thương hiệu sang màu khác: cả khối đổi theo, không còn sót màu chàm của demo.
- Đo tương phản ở cuối dòng chữ, chỗ gần màu nhất, cả trên màn 390 px: chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1.
- Đếm trên một màn hình app: không quá một khối gradient.
- Có chuyển động thì bật giảm chuyển động rồi tải lại: nền đứng yên.

Nguồn: [ibelick/skills — baseline-ui (Design: one accent per view)](https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md) · [Apple HIG — Color](https://developer.apple.com/design/human-interface-guidelines/color) · [Stripe — trang chủ: nền trắng, màu là một dải sáng lệch phải](https://stripe.com) · [Josh W. Comeau — Make Beautiful Gradients (vùng xám ở giữa, trộn màu OKLCH)](https://www.joshwcomeau.com/css/make-beautiful-gradients/) · [CSS-Tricks — Grainy Gradients](https://css-tricks.com/grainy-gradients/) · [W3C — F83: chữ trên ảnh nền không đủ tương phản](https://www.w3.org/WAI/WCAG22/Techniques/failures/F83) · [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
