---
id: max-three-text-scenes
name_vi: "Không quá 3 cảnh chữ liền nhau"
rule: "Mọi video tránh hơn 3 cảnh chữ (text, bullets, quote, chapter) liền nhau; cảnh chữ có background là ảnh hay footage không tính."
short: "Tránh hơn 3 cảnh chữ (text, bullets, quote, chapter) liền nhau; cảnh có background là ảnh hay footage không tính."
group: structure
kind: guideline
strength: should
origin: user
quote: "tránh hơn 3 cảnh chữ (`text`, `bullets`, `quote`, `chapter`) liền nhau"
components: [text, bullets, quote, chapter]
interaction: static
demo: false
related: [long-video-chapters]
status: approved
review_note: ""
---
## Quy tắc
- Cảnh chữ: `text`, `bullets`, `quote`, `chapter`.
- Mọi video, ngắn hay dài: không để quá 3 cảnh chữ đứng liền nhau. _(Claude đề xuất, người dùng đã duyệt.)_

## Vì sao
Nhiều cảnh chữ liền nhau làm video thành chuỗi trang chữ, không còn hình để xem. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Video có `chapter` → `text` → `bullets` → `quote` → `text`: năm cảnh chữ liền nhau.
**Đúng:** `chapter` → `text` → `image` → `bullets` → `clip` → `quote`: không chuỗi cảnh chữ nào dài quá 3.
**Tại sao khác:** Bản đúng xen cảnh có hình giữa các cảnh chữ; bản sai để người xem đọc năm trang chữ liền.

## Ngoại lệ
- Cảnh chữ có `background` là footage: không tính là cảnh chữ. _(Claude đề xuất, người dùng đã duyệt.)_
- Cảnh chữ có `background` là ảnh: cũng không tính. _(Người dùng chốt 03/12/2026.)_

## Cách kiểm
- Đi theo thứ tự `scenes` trong `scenes.json`.
- Đếm chuỗi liên tiếp có `type` thuộc `text`, `bullets`, `quote`, `chapter`, bỏ cảnh có `background` là ảnh hay footage; chuỗi dài hơn 3 là lệch.
