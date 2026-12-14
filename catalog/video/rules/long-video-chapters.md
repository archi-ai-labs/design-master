---
id: long-video-chapters
name_vi: "Video dài chia phần bằng chapter"
rule: "Video dài (targetSeconds ≥ 180, tức 3–15 phút) chia phần; mỗi phần mở bằng một cảnh ngắn giới thiệu phần, dựng thành chapter đánh number 1, 2, 3…; mỗi cảnh 1–3 câu lời đọc. Video dưới 3 phút được dùng chapter khi có từ 3 phần trở lên."
short: "Video ≥ 3 phút: mỗi phần mở bằng chapter đánh số; mỗi cảnh 1–3 câu. Ngắn hơn: được dùng chapter khi có ≥ 3 phần."
group: structure
kind: pattern
strength: should
origin: user
quote: "Video dài (`targetSeconds` ≥ 180, tức 3–15 phút): chia phần, mỗi phần mở bằng một cảnh ngắn giới thiệu phần (sẽ dựng thành `chapter`), mỗi cảnh 1–3 câu."
components: [chapter, narration]
interaction: static
demo: false
related: [max-three-text-scenes, scene-sequence-by-video-kind, short-spoken-lines]
status: approved
review_note: ""
---
## Quy tắc
- `targetSeconds` ≥ 180: kịch bản chia phần.
- Mỗi phần mở bằng một cảnh ngắn giới thiệu phần, dựng thành `chapter` có `number` 1, 2, 3…
- Mỗi cảnh 1–3 câu lời đọc.
- Id cảnh vẫn `s01`, `s02`… theo thứ tự.

## Vì sao
Video vài phút cần mốc để người xem biết đang ở phần nào; cảnh chapter đánh số là mốc đó. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Video 6 phút gồm 40 cảnh liền nhau không có cảnh mở phần; cảnh s17 có năm câu lời đọc.
**Đúng:** Mỗi phần mở bằng `chapter` (`number` 1, `heading` "Chuẩn bị"), rồi các cảnh của phần đó, mỗi cảnh 1–3 câu.
**Tại sao khác:** Bản đúng có mốc đánh số đầu mỗi phần và cảnh ngắn đều; bản sai là một chuỗi dài không mốc, có cảnh dồn quá nhiều lời.

## Ngoại lệ
- Video dưới 3 phút: được dùng `chapter` khi có từ 3 phần trở lên. _(Claude đề xuất, người dùng đã duyệt.)_

## Cách kiểm
- `targetSeconds` trong `video.json` ≥ 180 thì: mỗi phần mở bằng `chapter`, `number` tăng dần 1, 2, 3…
- `targetSeconds` < 180 mà có `chapter`: video có từ 3 phần trở lên.
- Đếm câu lời đọc mỗi `## sNN` trong `script.md`: 1–3 câu.
