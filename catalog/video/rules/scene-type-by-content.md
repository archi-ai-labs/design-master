---
id: scene-type-by-content
name_vi: "Chọn kiểu cảnh theo nội dung"
rule: "Chọn kiểu cảnh theo nội dung: mở đầu title; một ý mạnh text; liệt kê bullets; ảnh đúng ý image (hoặc background cho text); footage đúng ý clip; demo phần mềm, web screen; lời khách quote; kết outro (kêu gọi)."
short: "Kiểu cảnh theo nội dung: title mở, text một ý, bullets liệt kê, image/clip/screen khi có hình đúng ý, quote, outro kết."
group: structure
kind: guideline
strength: should
origin: user
quote: "Chọn kiểu: mở đầu `title`; một ý mạnh `text`; liệt kê `bullets`; có ảnh đúng ý `image` (hoặc `background` cho `text`); footage đúng ý `clip`; demo phần mềm/web `screen` (+ `zooms` vào chỗ đang nói); lời khách `quote`; kết `outro` (kêu gọi)."
components: [title, text, bullets, image, quote, outro, chapter, clip, screen]
interaction: static
demo: false
related: [hook-first-cta-last, scene-sequence-by-video-kind, screen-zoom-to-spoken-point]
status: approved
review_note: ""
---
## Quy tắc
- Mở đầu: `title`.
- Một ý mạnh: `text`.
- Liệt kê: `bullets`.
- Có ảnh đúng ý: `image`, hoặc dùng ảnh làm `background` cho `text`.
- Footage đúng ý: `clip`.
- Demo phần mềm, web: `screen` (khi nào cần `zooms`: xem `screen-zoom-to-spoken-point`).
- Lời khách: `quote`.
- Kết: `outro` (kêu gọi).

## Vì sao
Mỗi kiểu cảnh của engine dựng cho một loại nội dung; nội dung đặt vào đúng kiểu thì hình hợp với điều đang nói. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Ba lý do nên thử viết thành ba cảnh `text` liền nhau; ảnh ly cà phê có trong `assets/` nhưng không dùng; video kết bằng cảnh `text` "Cảm ơn đã xem".
**Đúng:** Ba lý do gộp trong một cảnh `bullets`; ảnh ly cà phê thành cảnh `image` có `heading` "Đậm vị Robusta"; video kết bằng `outro` có `cta` "Giảm 20%".
**Tại sao khác:** Bản đúng ghép từng loại nội dung với kiểu cảnh dành cho nó: liệt kê vào `bullets`, ảnh đúng ý vào `image`, lời kêu gọi vào `outro`.

## Ngoại lệ
- Ảnh đúng ý có thể làm `background` cho cảnh `text` thay vì thành cảnh `image`.
- Video trong series theo kiểu cảnh của video mẫu (`series-keeps-example-rhythm`).

## Cách kiểm
- Đọc lời đọc từng cảnh, gọi tên loại nội dung: mở, một ý, liệt kê, có ảnh, có footage, demo, lời khách, kêu gọi.
- So với `type` của cảnh cùng id trong `scenes.json`.
- Cảnh đầu là `title`, cảnh cuối là `outro`.
