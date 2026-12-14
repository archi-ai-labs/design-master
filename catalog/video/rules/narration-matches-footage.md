---
id: narration-matches-footage
name_vi: "Xem footage trước, viết lời khớp đoạn cắt"
rule: "Có footage hay bản quay màn hình thì xem độ dài và dải khung của file trước, rồi viết lời đọc khớp với đoạn sẽ cắt."
short: "Có footage/bản quay: xem độ dài và dải khung trước, rồi viết lời khớp với đoạn sẽ cắt."
group: footage
kind: process
strength: should
origin: user
quote: "Có footage hoặc bản quay màn hình trong `assets/`: chạy `node scripts/inspect.mjs <pid> <vid> --assets` để biết độ dài và xem dải khung, rồi viết lời khớp với đoạn sẽ cắt."
components: [narration, clip, screen]
interaction: static
demo: false
related: [clip-cut-covers-narration, ui-names-match-screen]
status: approved
review_note: ""
---
## Quy tắc
- Trước khi viết lời cho cảnh `clip`, `screen`: xem độ dài và dải khung của file.
- Viết lời nói về điều có trong đoạn sẽ cắt.

## Vì sao
Lời viết trước khi xem hình dễ nói về thứ không có trong đoạn cắt, hoặc dài hơn đoạn có thể cắt. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Viết "Bấm Xuất video ở góc phải" trước khi xem bản quay; bản quay không có bước Xuất video.
**Đúng:** Xem dải khung trước, thấy bản quay 40 giây có bước Brief và Lồng tiếng; viết lời từng cảnh cho đúng hai bước đó.
**Tại sao khác:** Bản đúng viết theo hình có thật; bản sai nói tới một bước người xem không bao giờ thấy.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Ở video-master: `node scripts/inspect.mjs <pid> <vid> --assets` trước khi viết `script.md`.
- Mỗi cảnh `clip`, `screen`: điều lời đọc nói tới nhìn thấy trong đoạn `start`–`end`.
