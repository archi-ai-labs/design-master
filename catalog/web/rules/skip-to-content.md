---
id: skip-to-content
name_vi: Link "Bỏ qua tới nội dung chính" là điểm Tab đầu tiên
rule: "Trang có menu hay header lặp lại thì phần tử focus được đầu tiên là link \"Bỏ qua tới nội dung chính\". Link ẩn khi không focus, hiện rõ khi Tab tới, bấm thì focus chuyển vào vùng <main>."
short: "Có menu/header lặp thì focus đầu tiên là link “Bỏ qua tới nội dung chính”, hiện khi Tab tới, đưa focus vào `<main>`."
group: hierarchy
kind: pattern
strength: should
origin: proposed
components: [navigation, page]
interaction: auto
autoplay:
  - [wait, 5200]
related: [keyboard-reachable, visible-focus, headings-in-order, scroll-margin-anchor, consistent-placement]
status: rejected
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "WCAG 2.2 Understanding 2.4.1 Bypass Blocks (A)", url: "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html" }
  - { title: "WCAG Technique G1: Adding a link at the top of each page that goes directly to the main content area", url: "https://www.w3.org/WAI/WCAG22/Techniques/general/G1" }
---
## Quy tắc
- Link đầu tiên trong `<body>` (trước logo, menu, ô tìm kiếm) là `<a href="#main" class="skip-link">Bỏ qua tới nội dung chính</a>`.
- Đích là vùng nội dung chính: `<main id="main" tabindex="-1">`. Bấm link thì focus vào `<main>`, Tab tiếp theo tới thứ focus được đầu tiên trong nội dung.
- Link được ẩn khỏi mắt khi không focus (dời ra ngoài khung bằng CSS), không dùng `display: none` hay `visibility: hidden` vì như vậy Tab bỏ qua nó.
- Tab tới thì link hiện rõ ở góc trên trái, nằm trên header, có vòng focus theo `visible-focus` và tương phản theo `contrast-aa`.
- Chữ trên link nói rõ đích: "Bỏ qua tới nội dung chính". Không dùng "Skip", "Bỏ qua".
- Header dính không che vùng `<main>` khi nhảy tới, xem `scroll-margin-anchor`.
- Vẫn giữ `<header>`, `<nav>`, `<main>` và tiêu đề đúng cấp (`headings-in-order`): đó cũng là cách bỏ qua khối lặp lại theo 2.4.1; link bỏ qua là thêm một lối tắt bằng Tab.

## Vì sao
Người dùng bàn phím phải nhấn Tab qua cả menu ở mọi trang mới tới được nội dung, nếu trang không có lối tắt. WCAG 2.4.1 (mức A) yêu cầu có cách bỏ qua khối lặp lại trên nhiều trang; kỹ thuật G1 là đặt link tới nội dung chính làm thứ focus được đầu tiên. G1 chấp nhận link chỉ hiện khi có focus, và kiểm rằng bấm link thì focus thật sự chuyển vào nội dung chính. Landmark và tiêu đề cũng là cách đạt 2.4.1 (kỹ thuật ARIA11, H69), nên quy tắc này để mức "nên".

## Sai và đúng
**Sai:** Trang "Lịch đăng tuần này" có menu 6 mục ở header. Mô phỏng nhấn Tab: focus đi qua Tổng quan, Lịch đăng, Kênh, Báo cáo, Học viên, Cài đặt, tới lần thứ 7 mới tới nút "Tạo bài".
**Đúng:** Cùng trang. Lần Tab đầu tiên, link "Bỏ qua tới nội dung chính" hiện ra ở góc trên trái. Nhấn Enter, focus vào vùng nội dung; thêm một lần Tab là tới "Tạo bài", tổng cộng 2 lần Tab và 1 lần Enter.
**Tại sao khác:** Số lần nhấn phím để tới nội dung không còn tăng theo số mục menu. Người dùng chuột không thấy link vì nó chỉ hiện khi có focus bàn phím.

## Ngoại lệ
- Trang không có khối lặp lại trước nội dung (trang đăng nhập một form, trang lỗi): không cần.
- Dialog, drawer: không cần, focus đã vào thẳng nội dung của nó.
- Ứng dụng có nhiều vùng lớn (sidebar dài, bộ lọc dài): được thêm link thứ hai, ví dụ "Bỏ qua tới kết quả", nhưng link tới nội dung chính vẫn đứng đầu.

## Cách kiểm
- Mở trang, bấm vào thanh địa chỉ rồi nhấn Tab một lần: link "Bỏ qua tới nội dung chính" hiện ra, rõ, có vòng focus.
- Nhấn Enter: trang nhảy tới nội dung chính, không bị header che.
- Nhấn Tab thêm một lần: focus ở thứ bấm được đầu tiên trong nội dung, không quay lại menu.
- Dùng chuột bình thường: không thấy link ở đâu.
- Xem mã: link không dùng `display: none` hay `visibility: hidden`; `<main>` có `id` khớp và `tabindex="-1"`.
