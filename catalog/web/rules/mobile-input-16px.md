---
id: mobile-input-16px
name_vi: Chữ trong ô nhập trên mobile từ 16px
rule: "Trên màn hình điện thoại, chữ trong input và textarea có font-size ≥ 16px, để Safari iOS không tự phóng to trang khi chạm vào ô. Không sửa bằng cách chặn phóng to."
short: "Trên điện thoại, chữ trong input, textarea có font-size ≥ 16px; không sửa việc iOS tự phóng to bằng cách chặn phóng to."
group: mobile
kind: guideline
strength: should
origin: proposed
components: [input]
interaction: focus
related: [allow-zoom, right-input-type, limited-type-scale, aligned-form-grid]
autoplay:
  - [wait, 500]
  - [focus, "input[name=comment]"]
  - [wait, 1800]
  - [blur, "input[name=comment]"]
  - [wait, 700]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "CSS-Tricks — 16px or Larger Text Prevents iOS Form Zoom", url: "https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/" }
---
## Quy tắc
- Ở bề rộng điện thoại, chữ trong `input` và `textarea` (kể cả ô gõ để lọc trong dropdown tự vẽ) có `font-size` **≥ 16px**.
- Đặt trong media query cho màn hẹp nếu bản máy tính muốn ô nhỏ hơn, vd. `@media (max-width: 640px) { input, textarea { font-size: 16px } }`.
- Không dùng `maximum-scale=1` hay `user-scalable=no` để chặn việc tự phóng to: cách đó chặn luôn người cần phóng to, sai `allow-zoom`.
- Không thu nhỏ chữ bằng `transform: scale()` để giả cỡ 16px.
- Chiều cao ô và khoảng cách vẫn theo thang chung (`limited-type-scale`, `aligned-form-grid`); chỉ cỡ chữ trong ô cần lên 16px.

## Vì sao
Safari trên iPhone tự phóng to cả trang khi chạm vào ô có chữ nhỏ hơn 16px, làm người dùng mất bố cục và phải tự thu nhỏ lại sau khi gõ. CSS-Tricks ghi ngưỡng cụ thể: ô 16px trở lên thì không phóng, từ 15px trở xuống thì trang phóng vào ô. Đặt chữ đủ 16px sửa được việc này mà vẫn giữ quyền phóng to của người dùng.

## Sai và đúng
**Sai:** Trang bài "Ra mắt khoá IELTS" trên điện thoại, ô "Viết bình luận" chữ 14px. Chạm vào ô: cả trang phóng to vào ô, tiêu đề và nút Gửi bị đẩy ra ngoài màn.
**Đúng:** Cùng trang, ô "Viết bình luận" chữ 16px. Chạm vào ô: trang giữ nguyên, vẫn thấy tiêu đề, ô và nút Gửi.
**Tại sao khác:** Người dùng gõ xong là thấy ngay nút Gửi, không phải chụm thu nhỏ để tìm lại. Phần phóng to trong demo mô phỏng hành vi của Safari iOS, trình duyệt máy tính không làm vậy.

## Ngoại lệ
- Màn chỉ dùng trên máy tính (công cụ quản trị nội bộ): ô được nhỏ hơn 16px.
- Ô chỉ đọc hoặc không bao giờ nhận focus (hiển thị giá trị): không áp dụng.

## Cách kiểm
- DevTools giả lập điện thoại: chọn từng input, textarea, xem `font-size` đã tính ≥ 16px.
- Mở trên iPhone thật bằng Safari, chạm vào từng ô: trang không tự phóng to.
- Xem thẻ viewport: không có `maximum-scale=1` hay `user-scalable=no` dùng để che lỗi này.
