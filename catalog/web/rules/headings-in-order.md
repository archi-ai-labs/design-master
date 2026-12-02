---
id: headings-in-order
name_vi: Tiêu đề là thẻ heading thật, đúng cấp
rule: "Chữ trông như tiêu đề phải là thẻ h1–h6 thật. h1 là tên trang, phần dùng h2, phần con h3, tránh nhảy cấp. Chọn cấp theo cấu trúc, chỉnh cỡ chữ bằng CSS."
short: "Chữ trông như tiêu đề dùng thẻ h1–h6 thật: h1 tên trang, h2 phần, h3 phần con, tránh nhảy cấp; cỡ chữ chỉnh bằng CSS."
group: hierarchy
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [page, card, hero]
interaction: static
related: [page-title-matches-nav, analytics-order, tab-own-content]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 1.3.1 Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" }
  - { title: "WCAG 2.2 Understanding 2.4.6 Headings and Labels", url: "https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html" }
  - { title: "W3C WAI Tutorials — Headings", url: "https://www.w3.org/WAI/tutorials/page-structure/headings/" }
---
## Quy tắc
- **Bắt buộc:** chữ đóng vai tiêu đề (tên trang, tên phần, tên thẻ) là `<h1>`–`<h6>`, không phải `<div>` hay `<b>` chữ to.
- **Bắt buộc:** tiêu đề nói rõ nội dung bên dưới ("Bài sắp đăng", không phải "Phần 2").
- Nên: `<h1>` là tên trang (xem `page-title-matches-nav`); quy ước chung là mỗi trang một `<h1>`.
- Nên: lồng theo cấp, phần là `h2`, phần con hoặc thẻ trong phần là `h3`. Tránh nhảy từ `h2` xuống `h4`.
- Được quay lên cấp cao hơn khi mở phần mới (sau `h3` là `h2`).
- Chọn cấp theo cấu trúc, rồi đặt cỡ chữ bằng CSS. Không chọn `h4` "vì nó nhỏ vừa".
- Vùng cố định (sidebar, footer) giữ cùng cấp tiêu đề ở mọi trang.

## Vì sao
Người dùng trình đọc màn hình đi qua trang bằng cách nhảy giữa các tiêu đề, như người sáng mắt lướt chữ đậm. Tiêu đề chỉ là chữ to thì với họ trang là một khối chữ liền không có mục. Cấp lộn xộn làm họ hiểu sai phần nào nằm trong phần nào.

## Sai và đúng
**Sai:** Trang "Chiến dịch Tết 2026" nhìn ổn, nhưng nhãn bên trái cho thấy: tên trang là `div`, "Bài sắp đăng" là `h4`, tên hai thẻ bài là `h2`, "Ghi chú" chỉ là `b`.
**Đúng:** Giao diện giống hệt. Tên trang là `h1`, "Bài sắp đăng" và "Ghi chú" là `h2`, tên hai thẻ bài là `h3`.
**Tại sao khác:** Mắt thường không thấy khác, nhưng trình đọc màn hình đọc ra đúng mục lục: một trang, hai phần, hai bài nằm trong phần đầu. Cỡ chữ vẫn do CSS quyết định nên thiết kế không phải đổi.

## Ngoại lệ
- Chữ to chỉ để trang trí hoặc nhấn mạnh một con số (thẻ KPI): không phải tiêu đề, không cần thẻ heading.
- Dialog có tiêu đề riêng gắn qua `aria-labelledby`; cấp của nó không cần nối tiếp trang bên dưới.

## Cách kiểm
- Mở công cụ xem tiêu đề (HeadingsMap, hoặc rotor của VoiceOver).
- Danh sách tiêu đề đọc lên như một mục lục đúng của trang.
- `h1` là tên trang; không có chỗ nhảy cấp đi xuống (h2 → h4).
- Tìm chữ trông như tiêu đề (đậm, to) mà không phải thẻ heading: phải không còn.
