---
id: no-silent-padding
name_vi: "Không độn cảnh im lặng cho đủ độ dài"
rule: "Lời đọc ngắn hơn nhiều so với targetSeconds (video theo lời đọc, tính cả đệm, dưới 70%) thì không độn cảnh im lặng cho đủ: xuất theo độ dài thật, báo người dùng và đề nghị viết dài thêm rồi lồng tiếng lại."
short: "Video theo lời đọc (cả đệm) dưới 70% targetSeconds: không độn cảnh im lặng; xuất theo độ dài thật và báo người dùng."
group: structure
kind: guideline
strength: must
origin: user
quote: "Lời đọc ngắn hơn nhiều so với `targetSeconds` (VD: 9 giây so với 30): không độn cảnh im lặng."
components: [narration]
interaction: static
demo: false
related: [facts-only-no-padding, narration-length-from-target]
status: approved
review_note: ""
---
## Quy tắc
- "Ngắn hơn nhiều" là độ dài video theo lời đọc (lời + 1 giây đệm mỗi cảnh) dưới 70% `targetSeconds`. _(Claude đề xuất, người dùng đã duyệt.)_
- Không thêm cảnh im lặng chỉ để video đủ `targetSeconds`.
- Xuất theo độ dài thật của lời đọc.
- Báo người dùng video ngắn hơn và đề nghị viết dài thêm (thêm ý vào brief) rồi lồng tiếng lại.

## Vì sao
Cảnh im lặng độn vào chỉ kéo dài video mà không thêm nội dung; độ dài đúng phải đến từ lời đọc. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Lời đọc tổng 9 giây, `targetSeconds` 30: thêm ba cảnh `image` không lời cho đủ 30 giây.
**Đúng:** Xuất bản ngắn theo lời đọc rồi báo: "Video ngắn vì lời đọc chỉ 9 giây; muốn đủ 30 giây thì thêm ý vào brief, viết lại kịch bản và lồng tiếng lại."
**Tại sao khác:** Bản đúng giữ video chặt và để người dùng quyết thêm nội dung; bản sai đưa người xem nhiều giây hình không lời.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- So tổng `seconds` trong `narration.json` cộng 1 giây đệm mỗi cảnh với `targetSeconds` trong `video.json`.
- Dưới 70%: không có cảnh không lời nào được thêm chỉ để kéo dài.
- Câu báo người dùng có đề nghị viết thêm và lồng tiếng lại.
