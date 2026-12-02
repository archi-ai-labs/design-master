---
id: relative-time-with-exact
name_vi: Thời gian tương đối kèm thời điểm chính xác
rule: "Mốc vừa xảy ra trong 7 ngày ghi tương đối (\"2 giờ trước\") bằng <time datetime>, rê chuột hoặc focus thì hiện thời điểm chính xác. Cũ hơn 7 ngày ghi ngày tuyệt đối theo vi-number-date-format. Lịch hẹn trong tương lai (giờ đăng bài) luôn ghi ngày giờ tuyệt đối."
short: "Mốc trong 7 ngày ghi tương đối, rê/focus hiện giờ chính xác; cũ hơn: ngày tuyệt đối; giờ hẹn tương lai luôn tuyệt đối."
group: content
kind: content
strength: should
origin: proposed
components: [list, popover]
interaction: hover
related: [vi-number-date-format, truncate-with-full-text, plain-words, keyboard-reachable, tooltip-delay]
autoplay:
  - [hover, "[data-when='a']"]
  - [wait, 1300]
  - [leave, "[data-when='a']"]
  - [wait, 300]
  - [focus, "[data-when='b']"]
  - [wait, 1300]
  - [blur, "[data-when='b']"]
  - [wait, 500]
status: approved
review_note: ""
sources:
  - { title: "MDN — <time>: The (Date) Time element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time" }
  - { title: "MDN — Intl.RelativeTimeFormat", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat" }
  - { title: "WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" }
---
## Quy tắc
- **Việc đã xảy ra trong 7 ngày** (đăng lúc, sửa lúc, bình luận): ghi tương đối, "25 phút trước", "2 giờ trước", "Hôm qua", "3 ngày trước". Mốc 7 ngày là **tự chọn**, các nguồn không nêu số.
- **Cũ hơn 7 ngày:** ghi ngày tuyệt đối `05/11/2026` theo `vi-number-date-format`.
- **Lịch hẹn trong tương lai** (giờ đăng bài, hạn chót, giờ họp): luôn ghi tuyệt đối `02/12/2026 19:30`, không ghi "sau 2 ngày nữa".
- Mọi mốc nằm trong `<time datetime="2026-11-30T13:05+07:00">`, giá trị máy đọc có múi giờ.
- Mốc tương đối: rê chuột **và** focus bàn phím đều hiện thời điểm chính xác `30/11/2026 13:05`. Phần tử nhận focus được (`tabindex="0"`), ô hiện thời điểm nối bằng `aria-describedby` để trình đọc màn hình đọc kèm.
- Ô hiện thời điểm theo WCAG 1.4.13: rê vào không mất, Esc đóng được. Không dùng `title` thay cho ô này.
- Chữ tương đối do `Intl.RelativeTimeFormat("vi-VN", { numeric: "auto" })` tạo. Code tự chọn đơn vị (phút, giờ, ngày), vì hàm này không tự chọn.
- Trang để mở lâu: chữ tương đối tự cập nhật (mỗi phút), không đứng yên ở "Vừa xong".

## Vì sao
"2 giờ trước" cho biết ngay độ mới, nhưng khi cần đối chiếu (báo cáo, khiếu nại) người dùng phải biết đúng giờ. Ghi "3 tuần trước" bắt người đọc tự trừ ngày, còn lịch hẹn ghi "sau 2 ngày nữa" thì không biết mấy giờ đăng và sai dần nếu trang để mở lâu. MDN cho thấy `<time datetime>` mang giá trị máy đọc được bên cạnh chữ hiển thị. `Intl.RelativeTimeFormat` lo câu chữ tiếng Việt, kể cả "Hôm qua".

## Sai và đúng
**Sai:** Hoạt động của trang Lịch đăng: "2 giờ trước", "Hôm qua", "3 tuần trước", và bài hẹn giờ ghi "sau 2 ngày nữa". Rê chuột hay Tab tới đều không hiện giờ chính xác.
**Đúng:** "2 giờ trước" và "Hôm qua" rê chuột hoặc Tab tới thì hiện "30/11/2026 13:05", "29/11/2026 09:40". Mốc 3 tuần trước ghi thẳng "09/11/2026". Bài hẹn giờ ghi "02/12/2026 19:30".
**Tại sao khác:** Mốc gần vẫn đọc nhanh, mốc cũ không bắt ai tự tính, giờ đăng sắp tới chính xác tới phút. Ai cần giờ cụ thể đều xem được bằng chuột hay bàn phím.

## Ngoại lệ
- Bảng cần sắp xếp hoặc so sánh nhiều mốc (nhật ký thay đổi, đối soát): ghi tuyệt đối cho mọi dòng, có thể thêm tương đối ở dòng phụ.
- Màn hình in, xuất tệp, gửi email: luôn tuyệt đối, vì người đọc mở ra vào lúc khác.
- Mốc trong cùng ngày có thể ghi giờ trần "13:05" thay cho "2 giờ trước" nếu cả trang đều làm vậy.

## Cách kiểm
- Mở danh sách hoạt động: mốc dưới 7 ngày ghi tương đối, mốc cũ hơn ghi `dd/mm/yyyy`.
- Rê chuột vào một mốc tương đối: hiện ngày giờ đầy đủ. Tab tới nó: cũng hiện. Esc: ô đóng.
- Xem bài đã hẹn giờ: ghi `dd/mm/yyyy hh:mm`, không có "sau …", "ngày mai".
- Kiểm tra mã: mỗi mốc là `<time datetime>` có múi giờ.
- Để trang mở 2 phút: "Vừa xong" đổi thành "2 phút trước".
