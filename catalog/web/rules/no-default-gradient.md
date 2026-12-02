---
id: no-default-gradient
name_vi: Màu phẳng, không gradient mặc định
rule: "Nền, chữ và nút dùng màu phẳng. Không dùng gradient (nhất là tím–xanh hay nhiều màu) cho hero, thẻ, chữ hay nút, trừ khi thương hiệu hoặc người dùng yêu cầu rõ."
short: "Nền, chữ, nút dùng màu phẳng; không gradient cho hero, thẻ, chữ hay nút, trừ khi thương hiệu hoặc người dùng yêu cầu rõ."
group: style
kind: guideline
strength: should
origin: proposed
components: [hero, card, button]
interaction: static
related: [mostly-neutral-color, no-glow-affordance, one-accent-per-view, contrast-aa, gradient-ambient-bg, page-banner-always]
status: changes
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "ibelick/skills — baseline-ui (Design: gradients)", url: "https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md" }
  - { title: "Anthropic skills — frontend-design (dấu hiệu thiết kế AI mặc định)", url: "https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/SKILL.md" }
  - { title: "NN/g — Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better", url: "https://www.nngroup.com/articles/flat-design/" }
  - { title: "W3C — F83: chữ trên ảnh nền không đủ tương phản", url: "https://www.w3.org/WAI/WCAG22/Techniques/failures/F83" }
---
## Quy tắc
- Nền trang, hero, thẻ, nút và chữ dùng **một màu phẳng** lấy từ token màu của dự án.
- Không dùng gradient làm nền hero hay thẻ, không tô chữ bằng gradient (`background-clip: text`), không làm nút gradient.
- Đặc biệt tránh gradient tím–xanh, tím–hồng, cầu vồng: đó là kiểu mặc định của template, không phải lựa chọn.
- Chỉ dùng gradient khi thương hiệu đã có gradient riêng (ghi trong DESIGN.md) hoặc người dùng yêu cầu rõ.
- Muốn tách hero khỏi phần dưới thì dùng cỡ chữ, khoảng cách, đường kẻ hoặc nền trung tính khác một bậc.

## Vì sao
Gradient trang trí là thứ đầu tiên làm giao diện trông như template AI dựng, không như sản phẩm có người quyết định. Bộ quy tắc baseline-ui ghi thẳng "không dùng gradient trừ khi được yêu cầu", và skill frontend-design của Anthropic xếp "gradient làm trang trí" vào nhóm dấu hiệu thiết kế mặc định. NN/g gọi hiệu ứng thuần thẩm mỹ là thứ không thêm thông tin cho người dùng. Chữ trên gradient còn khó kiểm tương phản: nền đổi màu theo từng chữ, phải đo ở chỗ bất lợi nhất như với chữ trên ảnh nền (WCAG F83).

## Sai và đúng
**Sai:** Thẻ "Doanh thu tháng 12" có phần đầu nền gradient tím sang xanh, chữ trắng, và nút "Xem báo cáo" gradient tím sang hồng.
**Đúng:** Cùng thẻ, cùng nội dung. Phần đầu nền trắng, ngăn với phần dưới bằng một đường kẻ; số tiền màu mực; nút "Xem báo cáo" một màu nhấn phẳng.
**Tại sao khác:** Mắt đi thẳng vào con số 248.500.000 ₫ thay vì dải màu. Thẻ trông như một phần của công cụ, và màu nhấn còn lại một chỗ duy nhất là nút.

## Ngoại lệ
- Thương hiệu có gradient chính thức (logo, banner): dùng đúng gradient đó ở phần hình ảnh thương hiệu, không lan ra nút và thẻ dữ liệu.
- Hiệu ứng nền gradient đã duyệt cho hero trang marketing (`gradient-ambient-bg`): theo đúng giới hạn của hiệu ứng đó.
- Gradient kỹ thuật không phải để trang trí: mặt nạ mờ dần ở mép minh hoạ (`page-banner-always`), bóng mờ báo còn nội dung khi cuộn, skeleton đang tải.

## Cách kiểm
- Tìm trong code `linear-gradient`, `radial-gradient`, `conic-gradient`, `bg-gradient-`, `from-` / `to-` của Tailwind.
- Với mỗi chỗ tìm được: xác nhận nó thuộc một ngoại lệ ở trên; không thuộc thì đổi sang màu phẳng.
- Tìm `background-clip: text` / `bg-clip-text`: chữ phải là màu phẳng.
- Nhìn màn hình: không có khối nền nào đổi màu từ đầu này sang đầu kia.
