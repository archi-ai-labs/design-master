---
id: scene-sequence-by-video-kind
name_vi: "Mạch cảnh theo loại video"
rule: "Slideshow là chuỗi image (mỗi ảnh một cảnh, heading ngắn hoặc bỏ); cắt ghép footage là chuỗi clip, xen text khi cần nhấn ý; quay màn hình, demo là title → các screen (mỗi bước một cảnh) → outro. Trộn nhiều loại thì chọn từng cảnh theo nội dung."
short: "Slideshow: chuỗi image. Footage: clip xen text. Demo: title → mỗi bước một screen → outro. Trộn: theo nội dung."
group: structure
kind: pattern
strength: should
origin: user
quote: "**slideshow** = chuỗi `image` (mỗi ảnh một cảnh, `heading` ngắn hoặc bỏ); **cắt ghép footage** = chuỗi `clip`, xen `text` khi cần nhấn ý; **quay màn hình / demo** = `title` → các `screen` (mỗi bước một cảnh, cùng file nguồn, `start`/`end` nối tiếp) → `outro`"
components: [image, clip, text, title, screen, outro]
interaction: static
demo: false
related: [scene-type-by-content, long-video-chapters]
status: approved
review_note: ""
---
## Quy tắc
- Slideshow: chuỗi `image`, mỗi ảnh một cảnh, `heading` ngắn hoặc bỏ.
- Cắt ghép footage: chuỗi `clip`, xen `text` khi cần nhấn ý.
- Quay màn hình, demo: `title` → các `screen` (mỗi bước một cảnh, cùng file nguồn, `start`/`end` nối tiếp) → `outro`.
- Video trộn nhiều loại (ảnh, footage, bản quay): chọn từng cảnh theo `scene-type-by-content`. _(Claude đề xuất, người dùng đã duyệt.)_
- Video dài 3–15 phút: xem `long-video-chapters`.

## Vì sao
Loại video quyết định mạch cảnh: biết video là slideshow, footage hay demo là biết khung dựng trước khi viết từng cảnh. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Video demo phần mềm dựng thành một cảnh `screen` dài cả bản quay, không có `title` mở và `outro` kết.
**Đúng:** `title` → `screen` s02 (bước Brief, `start` 0, `end` 12) → `screen` s03 (`start` 12, `end` 25) → `outro`.
**Tại sao khác:** Bản đúng tách mỗi bước thành một cảnh có lời riêng, các đoạn cắt nối tiếp nên hình không nhảy; bản sai dồn mọi bước vào một cảnh.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Xác định loại video từ brief và `assets/`.
- Đối chiếu chuỗi `type` trong `scenes.json` với mạch của loại đó.
- Video demo: các `screen` cùng file có `start` của cảnh sau bằng `end` của cảnh trước.
