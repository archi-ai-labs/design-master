---
id: choice-label-hit-area
name_vi: Bấm vào chữ của checkbox, radio cũng chọn được
rule: "Checkbox và radio có <label> gắn với ô, và nhãn cùng ô là một vùng bấm liền: bấm vào chữ, vào ô hay khoảng giữa đều đổi lựa chọn. Không đặt link hay nút bên trong nhãn."
short: "Checkbox/radio có `<label>` gắn ô; chữ, ô và khoảng giữa là một vùng bấm liền; không đặt link hay nút trong nhãn."
group: form
kind: guideline
strength: should
origin: proposed
components: [toggle, input, list]
interaction: tap
related: [touch-target-size, keyboard-reachable, visible-focus, aligned-form-grid]
autoplay:
  - [click, "[data-label=pin]"]
  - [wait, 1000]
  - [click, "[data-label=comments]"]
  - [wait, 1600]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — <label>: the Label element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label" }
---
## Quy tắc
- Mỗi checkbox, radio có `<label>`: bọc cả ô lẫn chữ, hoặc `<label for>` trỏ tới `id` của ô.
- Cả hàng (ô, khoảng cách, chữ) là một vùng bấm liền, không có khe chết giữa ô và chữ. Đặt `padding` trên `<label>`, không đặt `margin` giữa ô và chữ.
- Con trỏ trên cả hàng là `pointer`, để người dùng biết bấm vào chữ được.
- Không đặt link hay nút bên trong `<label>`: MDN ghi việc đó làm khó bấm vào ô. Link "Xem điều khoản" đặt ngoài nhãn, cạnh hoặc dưới hàng.
- Ô tự vẽ (ẩn ô gốc, vẽ ô riêng) vẫn giữ `<input type="checkbox">` thật bên trong nhãn, để bàn phím và trình đọc màn hình dùng được.
- Cỡ vùng bấm tối thiểu theo `touch-target-size`; nhãn bấm được là cách dễ nhất để đạt cỡ đó mà không phóng to ô.

## Vì sao
Ô vuông 16 px rất khó trúng, nhất là trên điện thoại, còn dòng chữ bên cạnh thì to và là chỗ mắt người dùng đang nhìn. MDN ghi rằng bấm hay chạm vào nhãn sẽ chuyển tới ô gắn với nó, và vùng bấm rộng hơn này giúp mọi người, kể cả người dùng màn cảm ứng. Gắn nhãn đúng cũng cho trình đọc màn hình đọc tên của ô.

## Sai và đúng
**Sai:** Phần "Tuỳ chọn đăng bài" có ba ô: Ghim bài lên đầu trang, Cho phép bình luận, Gửi thông báo cho học viên. Chữ là `<span>` đứng cạnh ô. Bấm vào chữ "Ghim bài lên đầu trang" hay "Cho phép bình luận": không có gì đổi, phải nhắm đúng ô vuông nhỏ. Viền chấm cho thấy vùng bấm chỉ bằng cái ô.
**Đúng:** Cùng ba dòng, mỗi dòng là một `<label>` bọc ô và chữ. Bấm vào chữ "Ghim bài lên đầu trang" thì ô được tick; bấm "Cho phép bình luận" thì ô bỏ tick. Viền chấm phủ cả hàng.
**Tại sao khác:** Người dùng bấm vào chỗ họ đang đọc và luôn trúng. Viền chấm chỉ để minh hoạ vùng bấm, giao diện thật không có.

## Ngoại lệ
- Checkbox trong ô bảng để chọn dòng: nhãn có thể ẩn (`aria-label` hoặc chữ chỉ cho trình đọc màn hình), nhưng vùng bấm nới ra cả ô bảng theo `touch-target-size`.
- Hàng có thêm nút riêng (sửa, xoá): nút đứng ngoài nhãn, vùng bấm của nhãn dừng trước nút.

## Cách kiểm
- Bấm vào chữ của từng checkbox, radio: lựa chọn đổi theo.
- Bấm vào khoảng trống giữa ô và chữ: lựa chọn cũng đổi.
- Rê chuột dọc cả hàng: con trỏ là bàn tay ở mọi điểm.
- Tab tới ô rồi nhấn Space: ô đổi; trình đọc màn hình đọc đúng chữ của nhãn.
- Tìm `<a>` hay `<button>` nằm trong `<label>`: phải không có.
