---
id: readable-line-length
name_vi: Cột chữ vừa đọc, cột phụ lấp chỗ trống
rule: "Đoạn văn dài giữ khoảng 50–75 ký tự mỗi dòng (không quá 80) bằng max-width. Màn rộng thì phần thừa bên phải là cột phụ có ích (mục lục trang, tóm tắt, việc cần làm), không để trống; màn hẹp thì cột phụ xuống dưới hoặc thu gọn."
short: "Đoạn văn dài giữ 50–75 ký tự/dòng (tối đa 80) bằng max-width; màn rộng thì phần thừa là cột phụ có ích, không để trống."
group: layout
kind: guideline
strength: should
origin: proposed
components: [page, card, modal]
interaction: static
related: [reflow-320, limited-type-scale, spacing-scale, illustration-beside-text]
status: approved
review_note: ""
sources:
  - { title: "Baymard — Readability: The Optimal Line Length", url: "https://baymard.com/blog/line-length-readability" }
  - { title: "WCAG 2.2 — Understanding SC 1.4.8 Visual Presentation (AAA)", url: "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html" }
---
## Quy tắc
- Áp dụng cho **đoạn văn để đọc**: mô tả, hướng dẫn, nội dung bài, thông báo nhiều câu.
- Mỗi dòng khoảng **50–75 ký tự**, tính cả khoảng trắng (Baymard). Không quá **80 ký tự** (WCAG 1.4.8, mức AAA).
- Đặt `max-width` cho cột chữ, thường theo đơn vị `ch`. Giá trị cụ thể không có trong nguồn: chọn một mức khởi đầu rồi đếm ký tự một dòng thật bằng chữ tiếng Việt để chỉnh cho lọt 50–75.
- **Màn rộng:** phần thừa bên phải cột chữ là **cột phụ có ích**, không để trống. Nội dung hợp cho cột phụ: mục lục trang ("Trên trang này"), tóm tắt, việc cần làm, thông tin hay liên kết liên quan, minh hoạ (xem `illustration-beside-text`).
- Bố cục hai cột bằng lưới, ví dụ `grid-template-columns: minmax(0, 68ch) 1fr`: cột chữ giữ bề rộng đọc được, cột phụ lấy phần còn lại.
- **Màn hẹp:** cột phụ xuống dưới cột chữ, hoặc thu gọn thành một mục mở ra được (ví dụ mục lục thành nút "Trên trang này"). Không ép hai cột cạnh nhau làm cột chữ hẹp dưới 50 ký tự.
- **Không có nội dung phụ đáng đặt:** đừng để trống bên phải và đừng bịa nội dung cho đầy. Đổi cách trình bày: chia nội dung thành thẻ hoặc lưới (mỗi phần một thẻ, nhiều cột thẻ) để lấp bề ngang; chữ ngắn đi kèm một thao tác thì đặt trong dialog hoặc drawer thay vì cả trang một cột.
- Không kéo cỡ chữ lên để lấp chỗ.
- Bảng, form, lưới thẻ không chịu giới hạn này; chỉ chữ trong chúng mới chịu.

## Vì sao
Dòng quá dài làm mắt khó bám chữ và khó tìm đầu dòng tiếp theo, nên người đọc đọc lại dòng cũ hoặc nhảy sót dòng. Baymard ghi nhận người dùng bỏ đi khi gặp khối chữ dòng dài, và khuyên 50–75 ký tự mỗi dòng. Nhưng chỉ thu hẹp cột chữ trên màn rộng thì để lại một mảng trống lớn, trông như trang chưa làm xong. Cột phụ dùng chỗ đó cho thứ người đọc cần, như mục lục hay việc phải làm, mà vẫn giữ dòng chữ vừa đọc.

## Sai và đúng
**Sai:** Trang "Hướng dẫn kết nối kênh TikTok" trên cửa sổ 1440 px: cột chữ giới hạn khoảng 70 ký tự mỗi dòng, nhưng gần nửa cửa sổ bên phải bỏ trống. Cách sai còn lại là bỏ giới hạn, cho đoạn văn trải hết bề ngang, khoảng 140 ký tự mỗi dòng.
**Đúng:** Cùng đoạn văn, cùng cột chữ khoảng 70 ký tự. Bên phải là cột phụ: "Trên trang này" (Cần chuẩn bị gì, Các bước kết nối, Sau khi kết nối) và "Việc cần làm" (Đổi sang Business, Mở cửa sổ bật lên).
**Tại sao khác:** Dòng chữ vẫn vừa đọc, còn phần bề ngang thừa thành chỗ để nhảy tới từng phần và xem việc phải làm, không còn mảng trống.

## Ngoại lệ
- Màn điện thoại: dòng tự ngắn hơn 50 ký tự do bề rộng; không thu nhỏ cỡ chữ để nhồi thêm ký tự. Cột phụ nằm dưới cột chữ hoặc thu gọn.
- Nhãn, tiêu đề, chú thích một dòng, ô bảng: không áp dụng.

## Cách kiểm
- Mở trang có đoạn văn dài trên màn rộng nhất (1440 px trở lên).
- Đếm ký tự một dòng giữa đoạn (chép vào công cụ đếm ký tự): nằm trong 50–75, không quá 80.
- Kiểm tra CSS cột chữ có `max-width` theo `ch` hoặc theo cột lưới, không phải `width: 100%` trải hết trang.
- Nhìn phần bên phải cột chữ: có cột phụ hữu ích, không phải mảng trống. Nếu trang không có nội dung phụ, bố cục đã đổi sang thẻ/lưới.
- Thu cửa sổ xuống bề rộng điện thoại: cột phụ nằm dưới cột chữ hoặc thu gọn, không đè lên chữ.
