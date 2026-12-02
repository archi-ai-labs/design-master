---
id: scroll-margin-anchor
name_vi: Nhảy tới mục bằng link neo thì tiêu đề không nằm dưới header dính
rule: "Trang có header dính thì mục được nhảy tới bằng link #neo (mục lục, link chia sẻ tới một phần) dừng ngay dưới header: đặt scroll-margin-top trên tiêu đề đích, hoặc scroll-padding-top trên khung cuộn, bằng chiều cao header cộng một khoảng nhỏ."
short: "Có header dính thì đích link #neo đặt `scroll-margin-top` (hoặc `scroll-padding-top`) bằng chiều cao header cộng chút."
group: hierarchy
kind: guideline
strength: should
origin: proposed
components: [navigation, page]
interaction: tap
related: [visible-focus, skip-to-content, headings-in-order, url-keeps-state, sticky-table-header]
autoplay:
  - [click, "text=Lên lịch"]
  - [wait, 1300]
  - [click, "text=Duyệt bài"]
  - [wait, 1300]
  - [click, "text=Chuẩn bị"]
  - [wait, 900]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "W3C — CSS Scroll Snap Module Level 1 (scroll-margin, scroll-padding)", url: "https://www.w3.org/TR/css-scroll-snap-1/" }
  - { title: "MDN — scroll-margin-top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top" }
  - { title: "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html" }
---
## Quy tắc
- Mục có thể là đích của link neo (`<h2 id="schedule">` trong mục lục, link "Sao chép liên kết tới phần này") phải hiện **trọn vẹn ngay dưới header dính** khi nhảy tới, không khuất sau header.
- Cách gọn, dùng chung với `visible-focus`: đặt `scroll-padding-top` trên khung cuộn (thường là `html`) bằng chiều cao header. Một chỗ lo cả focus bàn phím lẫn link neo.
- Khi đích cần khoảng riêng (khung cuộn khác, tiêu đề cần thêm khoảng thở): đặt `scroll-margin-top` trên chính tiêu đề, ví dụ `scroll-margin-top: calc(var(--header-h) + 8px)`.
- Lấy chiều cao header từ một biến CSS (`--header-h`), không gõ số riêng ở nhiều chỗ. Header đổi cao theo cỡ màn hình thì biến đổi theo.

## Vì sao
Bấm mục lục mà tiêu đề đích nằm khuất sau header dính thì người dùng tưởng nhảy sai chỗ và phải cuộn ngược lên tìm. Đặc tả CSS Scroll Snap của W3C ghi rằng khi nhảy tới một phần tử theo neo, trình duyệt dùng vùng có tính `scroll-margin` của phần tử đó, kể cả khi không dùng snap. Cũng theo đặc tả, `scroll-padding` dùng để loại khỏi khung nhìn phần bị thanh công cụ cố định che. WCAG 2.4.11 nêu header dính là thứ hay che mất phần tử đang focus, và kỹ thuật C43 dùng `scroll-padding` để sửa.

## Sai và đúng
**Sai:** Trang "Hướng dẫn đăng bài" có header dính chứa mục lục "Chuẩn bị · Lên lịch · Duyệt bài". Bấm "Lên lịch": khung cuộn nhảy tới, nhưng tiêu đề "Lên lịch" và dòng đầu của đoạn văn nằm khuất sau header.
**Đúng:** Cùng trang, tiêu đề có `scroll-margin-top` bằng chiều cao header cộng 8 px. Bấm "Lên lịch" hay "Duyệt bài": tiêu đề dừng ngay dưới header, đọc được trọn.
**Tại sao khác:** Trình duyệt trừ sẵn phần bị header che khi tính chỗ dừng. Người dùng thấy ngay mình đã tới đúng mục.

## Ngoại lệ
- Trang không có header dính hay thanh cố định ở trên: không cần.
- Header tự ẩn khi cuộn xuống: vẫn đặt khoảng, vì header có thể hiện lại đúng lúc nhảy.

## Cách kiểm
- Mở trang có mục lục, bấm từng mục: tiêu đề đích hiện trọn ngay dưới header, không bị che chữ nào.
- Mở thẳng URL có `#neo` trong tab mới: tiêu đề đích cũng không bị header che.
- Đổi sang cỡ mobile (header thường cao khác): lặp lại hai bước trên.
- Nhấn Tab qua các link trong nội dung khi đã cuộn: phần tử đang focus không nằm dưới header (dùng chung khoảng với `visible-focus`).
