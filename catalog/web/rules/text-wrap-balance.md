---
id: text-wrap-balance
name_vi: Tiêu đề ngắt dòng cân, không để một chữ lẻ ở dòng cuối
rule: "Tiêu đề và chữ ngắn vài dòng (tiêu đề trang, thẻ, banner, dialog) dùng text-wrap: balance để các dòng dài gần bằng nhau, không còn một chữ đứng lẻ ở dòng cuối. Đoạn văn dài được thêm text-wrap: pretty."
short: "Tiêu đề, chữ ngắn vài dòng dùng `text-wrap: balance`; đoạn văn dài dùng `text-wrap: pretty`."
group: layout
kind: guideline
strength: should
origin: proposed
components: [card, hero, modal]
interaction: static
related: [readable-line-length, limited-type-scale, headings-in-order, page-banner-always]
status: rejected
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — text-wrap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap" }
  - { title: "Chrome for Developers — CSS text-wrap: balance", url: "https://developer.chrome.com/blog/css-text-wrap-balance" }
---
## Quy tắc
- `h1`–`h3`, tiêu đề thẻ, banner, dialog, chú thích ảnh, trích dẫn ngắn: `text-wrap: balance`.
- Đặt một lần trong CSS chung (ví dụ `h1, h2, h3 { text-wrap: balance; }`), không rải từng chỗ.
- Chỉ dùng cho chữ ngắn: trình duyệt chỉ cân khi khối chữ có ít dòng (Chromium tối đa 6 dòng, Firefox tối đa 10 dòng), dài hơn thì ngắt như thường.
- Không đặt `balance` cho đoạn văn dài. Đoạn văn dài được thêm `text-wrap: pretty` để giảm chữ lẻ dòng cuối; đây là cải thiện thêm, trình duyệt chưa hỗ trợ thì vẫn đọc bình thường.
- Khung chứa tiêu đề cần có bề rộng giới hạn (theo `readable-line-length`); `balance` chỉ đổi chỗ ngắt dòng, không đổi bề rộng khối.
- Khối co theo nội dung (nút, chip, bong bóng chat có `width: fit-content`): kiểm lại sau khi cân, vì khối vẫn giữ bề rộng cũ và có thể trông lệch.

## Vì sao
Một chữ đứng lẻ ở dòng cuối của tiêu đề làm mắt dừng lại ở chỗ không có nghĩa, và khiến tiêu đề trông như bị cắt dở. MDN mô tả `balance` là ngắt sao cho số ký tự mỗi dòng cân nhau, giúp bố cục đẹp và dễ đọc hơn, và chỉ áp cho khối ít dòng nên ảnh hưởng hiệu năng không đáng kể. Bài của Chrome nói tiêu đề là chỗ dùng chính, không nên áp cho cả trang; MDN dành `pretty` cho đoạn văn dài vì nó chậm hơn.

## Sai và đúng
**Sai:** Thẻ thông báo "Khai giảng lớp IELTS cấp tốc cho người đi làm vào tháng này" ngắt theo mặc định: hai dòng đầu kín, dòng ba chỉ còn chữ "này" đứng lẻ.
**Đúng:** Cùng thẻ, cùng bề rộng. Tiêu đề có `text-wrap: balance` nên ba dòng dài gần bằng nhau; đoạn mô tả bên dưới có thêm `text-wrap: pretty`.
**Tại sao khác:** Chỗ ngắt dòng rơi vào giữa câu theo độ dài cân, không để chữ cuối đứng một mình. Tiêu đề đọc thành một khối liền, cùng nội dung và cùng cỡ chữ.

## Ngoại lệ
- Tiêu đề một dòng: không có gì để cân, đặt chung trong CSS cũng không sao.
- Chữ trong ô bảng, nhãn nút, mục menu: không cần.
- Tiêu đề cố ý canh trái dồn theo lưới (bản tin dạng báo): nhóm thiết kế quyết định, ghi vào DESIGN.md.

## Cách kiểm
- Thu hẹp cửa sổ từ từ, nhìn các tiêu đề nhiều dòng: không có dòng cuối chỉ một chữ, các dòng dài gần bằng nhau.
- DevTools → chọn `h1`, `h2`, `h3`: `text-wrap` đã tính là `balance`.
- Chọn một đoạn văn dài: không có `balance`.
- Tiêu đề trong nút, chip co theo nội dung: khối không lệch sau khi cân.
