---
id: real-brand-logos
name_vi: Nền tảng luôn dùng logo thật
rule: "Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu."
short: "Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu."
group: icons
kind: guideline
strength: must
origin: user
components: [badge, list, popover]
interaction: static
related: [icon-first, custom-dropdown, mostly-neutral-color]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Ở mọi chỗ nhắc tới một nền tảng (danh sách kênh, lịch đăng, bộ lọc, dropdown, bảng số liệu), nền tảng hiện bằng **logo thật** của nó:
- dùng SVG logo chính thức hoặc bộ logo chuẩn (ví dụ Simple Icons), đúng màu thương hiệu;
- không thay bằng chip chữ ("Facebook"), chữ viết tắt ("FB"), chấm màu hay icon chung chung (hình địa cầu, hình loa);
- logo đứng một mình thì có `role="img"` + `aria-label` tên nền tảng (và `title` để hiện tooltip); logo đi kèm tên nền tảng thì `aria-hidden="true"`.

## Vì sao
Logo nền tảng là loại icon tự nói rõ nhất: người dùng đã thấy nó hàng nghìn lần và nhận ra trước khi kịp đọc chữ. Chip chữ bắt người dùng đọc từng dòng. Chấm màu thì không ai nhớ màu nào là nền tảng nào: Facebook và Zalo cùng là xanh dương. Logo thật cũng giữ màu thương hiệu, nên một cột logo trong danh sách xám vẫn nổi mà không cần tô màu trang trí.

## Sai và đúng
**Sai:** Danh sách "Kênh đã kết nối" ghi nền tảng bằng chip xám có chấm màu: "• Facebook", "• TikTok", "• YouTube", "• Zalo". Facebook và Zalo trông gần như giống nhau.
**Đúng:** Cùng danh sách, mỗi dòng mở đầu bằng logo của nền tảng. Logo có `aria-label` tên nền tảng.
**Tại sao khác:** Nhìn cột logo là biết ngay kênh nào thuộc nền tảng nào, không phải đọc. Hai nền tảng cùng tông xanh vẫn phân biệt được nhờ hình logo.

Demo dùng ô màu + ký tự để giả lập logo. Ở app thật phải dùng SVG logo thật.

## Ngoại lệ
- Chỗ rất nhỏ (dưới khoảng 14px) mà logo không đọc được: dùng bản logo đơn sắc, vẫn là logo thật, không đổi sang chữ.
- Nền màu đậm làm logo màu bị chìm: dùng biến thể logo trắng hoặc đơn sắc của chính thương hiệu đó.

## Cách kiểm
- Tìm mọi chỗ hiện tên nền tảng: mỗi chỗ có logo thật, không phải chip chữ, chữ viết tắt hay chấm màu.
- Logo đứng một mình có `role="img"` và `aria-label`. Logo cạnh tên nền tảng có `aria-hidden`.
- Logo đúng màu và đúng hình của thương hiệu, không tự vẽ lại.
