---
id: page-title-matches-nav
name_vi: Tiêu đề trang trùng tên mục vừa bấm
rule: "Tiêu đề trang (h1) và <title> dùng đúng chữ của mục menu, link hay nút đã dẫn tới trang đó. <title> đổi theo từng trang, kể cả trong app một trang."
short: "h1 và `<title>` dùng đúng chữ của mục menu, link, nút đã dẫn tới; `<title>` đổi theo từng trang, kể cả app một trang."
group: hierarchy
kind: content
strength: should
origin: proposed
components: [page, navigation]
interaction: tap
related: [current-location-visible, clear-breadcrumb, headings-in-order, one-ui-language]
autoplay:
  - [click, "text=Báo cáo"]
  - [wait, 1600]
  - [click, "text=Kênh"]
  - [wait, 1400]
  - [click, "text=Lịch đăng"]
  - [wait, 900]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.4.2 Page Titled", url: "https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html" }
  - { title: "NN/g — Navigation: You Are Here", url: "https://www.nngroup.com/articles/navigation-you-are-here/" }
---
## Quy tắc
- Bấm mục "Báo cáo" thì trang mở ra có h1 "Báo cáo", không phải một tên khác cùng nghĩa.
- `<title>` = tên trang · tên sản phẩm (vd. "Báo cáo · Bee Studio"). Trang chi tiết: tên mục · tên khu · tên sản phẩm.
- App một trang (SPA): đổi `document.title` mỗi lần đổi trang hoặc đổi khung nhìn chính.
- Mục cuối của breadcrumb cũng dùng đúng chữ đó.
- Muốn tên dài hơn để giải thích: giữ h1 ngắn trùng menu, thêm một dòng mô tả bên dưới.
- Đổi tên một trang thì đổi cùng lúc ở menu, h1, `<title>` và breadcrumb.

## Vì sao
Người dùng bấm một chữ và chờ thấy lại đúng chữ đó để chắc mình đã tới nơi. Gặp tên khác, họ phải dừng lại tự hỏi có bấm nhầm không. `<title>` là thứ trình đọc màn hình đọc đầu tiên và là tên của tab, của dấu trang, của lịch sử duyệt.

## Sai và đúng
**Sai:** Bấm "Báo cáo" trên menu, trang mở ra tên "Tổng hợp hiệu suất"; bấm "Kênh" ra "Quản lý tài khoản". Tab trình duyệt lúc nào cũng chỉ ghi "Bee Studio".
**Đúng:** Bấm "Báo cáo" ra trang h1 "Báo cáo", tab ghi "Báo cáo · Bee Studio"; dòng mô tả bên dưới giải thích thêm. Mục menu đang mở được nhấn.
**Tại sao khác:** Chữ đã bấm xuất hiện lại ở đúng chỗ mắt nhìn, nên người dùng biết ngay đã tới nơi. Nhiều tab mở cùng lúc vẫn phân biệt được bằng tên.

## Ngoại lệ
- Trang chi tiết của một mục (một bài, một hoá đơn) lấy tên của mục đó làm h1, không lấy tên menu.
- Trang tổng quan / trang chủ có thể dùng tên workspace làm h1.

## Cách kiểm
- Bấm lần lượt từng mục menu: h1 trùng đúng chữ của mục.
- Nhìn tab trình duyệt sau mỗi lần bấm: `<title>` đổi theo, bắt đầu bằng tên trang.
- Mở trang chi tiết: `<title>` có tên mục và tên khu chứa nó.
