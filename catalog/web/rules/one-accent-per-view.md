---
id: one-accent-per-view
name_vi: Một màu nhấn cho mọi thứ bấm được
rule: "Mọi thứ bấm được trên một màn hình (nút chính, link, công tắc đang bật, vòng focus) dùng chung một màu nhấn. Không thêm màu nhấn thứ hai, ngoài màu trạng thái có nghĩa cố định."
short: "Mọi thứ bấm được trên một màn hình (nút chính, link, công tắc bật, vòng focus) dùng chung một màu nhấn."
group: style
kind: guideline
strength: should
origin: proposed
components: [button, toggle, card]
interaction: static
related: [mostly-neutral-color, selected-is-neutral, red-means-danger, attention-is-warm, home-link-distinct, gradient-for-depth]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "ibelick/skills — baseline-ui (Design: one accent per view)", url: "https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md" }
  - { title: "Apple HIG — Color", url: "https://developer.apple.com/design/human-interface-guidelines/color" }
---
## Quy tắc
- Dự án chọn **một** màu nhấn (accent) cho thứ bấm được: nút chính, link, công tắc và ô chọn đang bật, vòng focus.
- Màu nhấn có thể là màu thương hiệu hoặc màu mực (nút chính màu mực cũng là một màu nhấn).
- Trên một màn hình không có màu nhấn thứ hai: link không tím khi nút xanh, công tắc không xanh ngọc khi link xanh dương.
- Màu nhấn không dùng cho mục đang chọn của menu, tab (`selected-is-neutral`) và không dùng làm màu trang trí, trừ gradient ở hero, banner, thẻ nổi bật (`gradient-for-depth`).
- Các màu trạng thái (đỏ lỗi, cam chờ, xanh lá thành công) không tính là màu nhấn và giữ nguyên nghĩa của chúng.

## Vì sao
Khi mỗi loại điều khiển một màu, người dùng phải học lại "màu nào bấm được" ở từng chỗ, và màu mất nghĩa. Bộ quy tắc baseline-ui khuyên giới hạn màu nhấn ở một màu cho mỗi màn hình. Apple HIG dặn không dùng cùng một màu cho nhiều nghĩa khác nhau, và mô tả màu nhấn của app là một màu áp cho nút và điều khiển. Quy tắc này bổ sung cho `mostly-neutral-color`: quy tắc đó lo màu chiếm bao nhiêu diện tích, quy tắc này lo phần màu còn lại cho thứ bấm được chỉ là một màu.

## Sai và đúng
**Sai:** Thẻ "Kênh đăng bài": link "Xem tất cả" màu tím, công tắc "Tự đăng" đang bật màu xanh ngọc, nút "+ Thêm kênh" màu xanh dương. Ba màu cho cùng một nghĩa "bấm được".
**Đúng:** Cùng thẻ, cùng điều khiển. Link, công tắc đang bật và nút "+ Thêm kênh" cùng một màu xanh dương; phần còn lại trung tính.
**Tại sao khác:** Nhìn một lần là biết chỗ nào bấm được: chỗ có màu xanh. Không có màu nào khiến người dùng tự hỏi nó mang nghĩa gì khác.

## Ngoại lệ
- Màu trạng thái có nghĩa cố định: đỏ cho lỗi và xoá (`red-means-danger`), cam cho chờ xử lý (`attention-is-warm`), xanh lá cho thành công.
- Link home/workspace có màu riêng theo `home-link-distinct`.
- Logo nền tảng và biểu đồ nhiều chuỗi giữ màu riêng (xem ngoại lệ của `mostly-neutral-color`).

## Cách kiểm
- Liệt kê màu của mọi nút chính, link, công tắc, ô chọn, vòng focus trên màn hình: chỉ được một màu (không tính màu trạng thái).
- Tìm trong CSS các màu không phải token: mỗi màu nhấn mới phải bỏ hoặc thay bằng token màu nhấn.
- Chụp màn hình, che phần chữ: mọi chỗ có màu nhấn đều là thứ bấm được.
