---
id: z-index-scale
name_vi: Thứ tự lớp theo thang có tên
rule: "Thứ tự lớp lấy từ một thang có tên: nền, dropdown, header dính, lớp phủ, dialog, toast. Không viết z-index tuỳ hứng như 999 hay 9999 để đè lên cho chắc."
short: "z-index lấy từ thang có tên (nền, dropdown, header dính, lớp phủ, dialog, toast); không viết số tuỳ hứng như 999, 9999."
group: style
kind: guideline
strength: should
origin: proposed
components: [modal, navigation, popover, toast]
interaction: static
related: [entry-form-in-dialog, detail-in-drawer, visible-focus, spacing-scale, radius-scale]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "ibelick/skills — baseline-ui (Layout: fixed z-index scale)", url: "https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md" }
  - { title: "Bootstrap 5.3 — Z-index", url: "https://getbootstrap.com/docs/5.3/layout/z-index/" }
  - { title: "MDN — Stacking context", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context" }
---
## Quy tắc
- Khai **một thang lớp** thành token có tên, theo thứ tự từ thấp lên cao, ví dụ:
  - `base` 0: nội dung thường;
  - `dropdown` 100: dropdown, popover gắn với nút;
  - `sticky` 200: header, thanh công cụ dính;
  - `overlay` 300: nền tối sau dialog, drawer;
  - `modal` 400: dialog, drawer;
  - `toast` 500: thông báo nổi.
- Code chỉ viết `z-index: var(--z-modal)` hay `Z.modal`, không viết số trực tiếp.
- Không dùng 999, 9999, 99999 để "đè cho chắc". Lớp bị che thì kiểm lại stacking context, không tăng số.
- Lớp phủ và dialog luôn cao hơn mọi thứ dính trên trang, để nền tối che được cả header.

## Vì sao
Số z-index tuỳ hứng sinh ra cuộc đua 999 lên 9999, và tới lúc đó header dính nằm đè lên cả dialog. Bootstrap giữ một bộ giá trị chuẩn cho dropdown, header dính, lớp phủ, dialog, popover, tooltip, toast để các lớp cư xử nhất quán, và khuyên đổi một giá trị thì đổi cả thang. baseline-ui ghi bắt buộc dùng thang z-index cố định, không dùng số tuỳ ý. MDN giải thích vì sao số lớn không cứu được: z-index chỉ so sánh trong cùng stacking context, nên 9999 bên trong một khối có `transform` hay `opacity` vẫn nằm dưới lớp khác.

## Sai và đúng
**Sai:** Header "Lịch đăng" có z-index 9999, dialog "Đổi giờ đăng" chỉ 100. Khi dialog mở, nền tối che danh sách nhưng header vẫn sáng, nút "+ Tạo bài" trông như còn bấm được.
**Đúng:** Cùng màn hình, z-index lấy từ thang `Z`: header `sticky` 200, nền tối `overlay` 300, dialog `modal` 400. Nền tối che cả header; chỉ dialog sáng.
**Tại sao khác:** Khi dialog mở, mọi thứ phía sau đều mờ như nhau, người dùng biết chỉ được làm việc trong dialog. Thêm lớp mới chỉ cần chọn đúng tên trong thang.

## Ngoại lệ
- Thứ tự trong một component (icon đè lên ảnh, nhãn đè lên thanh tiến độ) dùng số nhỏ cục bộ như 1, 2 bên trong một stacking context riêng (`isolation: isolate`), không cần token.
- Phần tử dùng top layer của trình duyệt (`<dialog>` mở bằng `showModal()`, `popover`) không cần z-index; vẫn giữ thang cho phần còn lại.

## Cách kiểm
- Tìm `z-index` và `z-[` trong code: mọi giá trị là token của thang, hoặc số nhỏ cục bộ trong một component.
- Tìm 999, 9999: không còn.
- Mở dialog trên trang có header dính: nền tối che cả header, không bấm được gì phía sau.
- Mở dropdown ngay dưới header dính, rồi mở toast khi dialog đang mở: mỗi lớp nằm đúng thứ tự của thang.
