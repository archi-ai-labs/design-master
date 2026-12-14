---
id: review-render-before-done
name_vi: "Tự xem bản xuất trước khi báo xong"
rule: "Xuất xong phải tự xem bản xuất trước khi báo xong: chữ không tràn khung, đủ dấu tiếng Việt đúng font thương hiệu, logo ở title và outro, ảnh đúng cảnh, clip/screen đúng đoạn, zoom trúng chỗ. Sai thì sửa và xuất lại."
short: "Tự xem bản xuất trước khi báo xong (chữ, dấu, font, logo, ảnh, đoạn cắt, zoom); sai thì sửa, xuất lại."
group: process
kind: process
strength: must
origin: user
quote: "Xuất và **tự xem kết quả** trước khi báo xong … Kiểm: chữ không tràn khung, đủ dấu tiếng Việt (font tiêu đề đúng font thương hiệu, không phải font hệ thống), logo ở `title`/`outro`, ảnh đúng cảnh, `clip`/`screen` đúng đoạn (ảnh cuối cảnh không bị đen hay nhảy về đầu ngoài ý muốn), zoom trúng chỗ cần xem."
components: []
interaction: static
demo: false
related: [logo-on-title-and-outro, clip-cut-covers-narration, screen-zoom-to-spoken-point]
status: approved
review_note: ""
---
## Quy tắc
- Xuất xong thì xem ảnh từng cảnh của bản xuất trước khi báo người dùng.
- Kiểm: chữ không tràn khung; đủ dấu tiếng Việt, font tiêu đề là font thương hiệu (không phải font hệ thống); logo ở `title`/`outro`; ảnh đúng cảnh; `clip`/`screen` đúng đoạn (ảnh cuối cảnh không đen, không nhảy về đầu ngoài ý muốn); zoom trúng chỗ cần xem.
- Sai thì sửa `scenes.json` và xuất lại.

## Vì sao
Chữ tràn, mất dấu, đoạn cắt đen hay nhảy chỉ thấy trên bản xuất, không thấy khi đọc scenes.json. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Ghi `scenes.json`, chạy xuất, báo "Đã xuất xong" mà chưa mở ảnh cảnh nào; `heading` cảnh s05 tràn khung và mất dấu vì dùng font hệ thống.
**Đúng:** Xuất, chạy công cụ xem từng cảnh, đọc tờ tổng hợp, mở ảnh cảnh s05 thấy tràn, rút gọn `heading`, xuất lại, xem lại rồi mới báo.
**Tại sao khác:** Bản đúng bắt lỗi trước khi người dùng thấy; bản sai chuyển việc kiểm sang người dùng.

## Ngoại lệ
- Video dài: đọc đủ tờ tổng hợp là được, không cần mở hết từng ảnh.

## Cách kiểm
- Ở video-master: `node scripts/render.mjs <pid> <vid>` rồi `node scripts/inspect.mjs <pid> <vid>`.
- Đọc tờ tổng hợp trước, rồi ảnh từng cảnh nghi có lỗi; đi đủ các mục kiểm ở trên.
- Kết quả xuất có dòng `⚠ im lặng`: cảnh đó chưa có giọng, lồng tiếng lại rồi xuất lại.
