---
id: tooltip-delay-group
name_vi: Tooltip đầu tiên chờ một chút, tooltip kế bên hiện ngay
rule: "Tooltip của một nhóm nút (thanh công cụ, hàng icon) chỉ chờ ở tooltip đầu tiên; đã có một tooltip mở thì rê sang nút kế bên hiện ngay. Focus bàn phím hiện ngay. Màn cảm ứng có cách khác để xem cùng nội dung."
short: "Tooltip trong nhóm nút chỉ chờ ở cái đầu, rê sang nút kế hiện ngay; focus phím hiện ngay; cảm ứng có cách khác để xem."
group: controls
kind: pattern
strength: should
origin: proposed
components: [popover, button]
interaction: hover
related: [tooltip-delay, icon-first, disabled-explains-why, submit-after-required, truncate-with-full-text, keyboard-reachable]
autoplay:
  - [hover, "[data-tool=bold]"]
  - [wait, 800]
  - [move, "[role=group]", [[0.12, 0.5], [0.37, 0.5], [0.62, 0.5], [0.87, 0.5]]]
  - [wait, 1000]
  - [leave, "[role=group]"]
  - [wait, 600]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WAI-ARIA APG — Tooltip pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/" }
  - { title: "NN/g — Tooltip Guidelines", url: "https://www.nngroup.com/articles/tooltip-guidelines/" }
---
## Quy tắc
- Tooltip đầu tiên trong một nhóm nút chỉ mở khi con trỏ dừng lại; con trỏ lướt ngang qua thì không mở.
- Đã có một tooltip đang mở (hoặc vừa đóng) mà rê sang nút cùng nhóm: tooltip của nút đó hiện **ngay**, không chờ lại.
- Thời gian chờ, thời gian "vừa đóng" và chuyển động lấy theo hiệu ứng `tooltip-delay`; quy tắc này không đặt số riêng.
- Focus bằng bàn phím: tooltip hiện ngay, không chờ. Esc tắt (theo APG). Rê chuột từ nút sang tooltip thì tooltip không tắt.
- Màn cảm ứng không có rê chuột: nội dung tooltip phải xem được cách khác, như nhãn chữ thật dưới icon hoặc bong bóng mở khi chạm (NN/g gọi là popup tip).
- Không để thông tin cần để làm xong việc chỉ nằm trong tooltip (NN/g).
- Bong bóng giải thích nút đang khoá (`disabled-explains-why`, `submit-after-required`) không chờ: hiện ngay khi rê hay focus.

## Vì sao
Tooltip bật ngay khi con trỏ chạm làm cả thanh công cụ nhấp nháy mỗi lần người dùng lướt qua, còn tooltip nào cũng bắt chờ thì xem lần lượt từng nút rất chậm. APG mô tả tooltip "thường hiện sau một khoảng trễ nhỏ"; khi người dùng đã dừng lại đọc một tooltip, họ đang dò cả nhóm, nên các tooltip kế bên nên hiện ngay. NN/g nhắc tooltip cần hover nên không dùng được trên màn cảm ứng.

## Sai và đúng
**Sai:** Thanh công cụ soạn bài có 4 nút icon: Đậm, Nghiêng, Chèn liên kết, Chèn ảnh. Dừng ở nút Đậm thì tooltip "Đậm (Ctrl B)" hiện. Lướt sang ba nút còn lại: không tooltip nào hiện kịp, phải dừng lại chờ ở từng nút; chỉ nút cuối hiện sau một lúc.
**Đúng:** Cùng thanh công cụ. Tooltip "Đậm (Ctrl B)" vẫn chờ một chút mới hiện. Lướt sang Nghiêng, Chèn liên kết, Chèn ảnh: tooltip mỗi nút hiện ngay khi con trỏ tới.
**Tại sao khác:** Lướt qua không gây nhấp nháy, còn khi người dùng đã bắt đầu dò từng nút thì không phải chờ lại. Thời gian chờ trong demo theo hiệu ứng `tooltip-delay`.

## Ngoại lệ
- Tooltip đứng lẻ, không có nút cùng nhóm bên cạnh: chỉ cần phần chờ ở tooltip đầu.
- Điểm dữ liệu trên biểu đồ: hiện ngay và đi theo con trỏ, không chờ (xem `tooltip-delay`).

## Cách kiểm
- Rê chuột lướt nhanh qua thanh công cụ mà không dừng: không tooltip nào bật lên.
- Dừng ở một nút tới khi tooltip hiện, rồi rê sang nút bên cạnh: tooltip mới hiện ngay.
- Rời thanh công cụ một lúc rồi quay lại: tooltip đầu lại chờ như ban đầu.
- Tab qua từng nút: tooltip hiện ngay ở mỗi nút; Esc tắt.
- Mở trên điện thoại: xem được nhãn của từng nút mà không cần rê chuột.
