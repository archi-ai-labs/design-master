---
id: portrait-text-shorter
name_vi: "Khung dọc 9:16: chữ càng ngắn càng tốt"
rule: "Video khung dọc 9:16 hẹp: chữ trên hình càng ngắn càng tốt, kể cả khi đã nằm trong mức tối đa của từng kiểu cảnh."
short: "Khung dọc 9:16: chữ trên hình càng ngắn càng tốt, dù đã trong mức tối đa."
group: text
kind: content
strength: should
origin: user
quote: "Khung dọc 9:16 hẹp: càng ngắn càng tốt."
components: [title, text, bullets, image, quote, outro, chapter, clip, screen]
interaction: static
demo: false
related: [on-screen-text-limits, no-narration-on-screen]
status: approved
review_note: ""
---
## Quy tắc
- Video có `format` 9:16 (`video.json`): chữ trên hình viết ngắn hơn hẳn mức tối đa khi giữ được ý.
- Mức tối đa của `on-screen-text-limits` là trần, không phải đích; khung 9:16 không có con số riêng. _(Claude đề xuất, người dùng đã duyệt.)_
- Khung 1:1 theo mức chung của `on-screen-text-limits`. _(Claude đề xuất, người dùng đã duyệt.)_

## Vì sao
Khung 9:16 hẹp nên mỗi dòng chứa ít chữ hơn khung ngang: cùng một câu sẽ xuống nhiều dòng hơn và che nhiều hình hơn. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Video 9:16, cảnh `title` có `heading` "Cà phê muối mới về quán" (6 từ, vừa đúng mức) và `sub` 12 từ; chữ xuống nhiều dòng.
**Đúng:** Cùng video, `heading` "Cà phê muối mới về" và `sub` "Chỉ có ở Sớm Mai".
**Tại sao khác:** Cả hai đều trong mức tối đa, nhưng khung dọc hẹp nên chỉ bản ngắn mới gọn trong ít dòng.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Xem `format` trong `video.json`; là 9:16 thì đọc lại từng trường chữ trong `scenes.json`.
- Mỗi trường: thử bỏ từng từ; bỏ được mà ý không đổi thì bỏ.
- Xem ảnh từng cảnh của bản xuất: chữ không tràn khung.
