---
id: logo-on-title-and-outro
name_vi: "Logo chỉ ở cảnh mở và cảnh kết"
rule: "Logo thương hiệu chỉ xuất hiện ở cảnh title và outro, không đặt logo nhỏ ở góc suốt video. Video mở bằng câu gây chú ý trước cảnh title thì logo hiện từ khung đầu tới hết cảnh title. brand.logo là null thì không có logo."
short: "Logo chỉ ở title và outro (mở bằng câu gây chú ý thì từ khung đầu tới hết title); không logo góc suốt video."
group: brand
kind: guideline
strength: must
origin: user
quote: "Logo chỉ vẽ ở `title` và `outro` (`brand.logo` là `null` thì không có logo, không sao)."
components: [title, outro]
interaction: static
demo: false
related: [review-render-before-done]
status: approved
review_note: ""
---
## Quy tắc
- Logo chỉ ở cảnh `title` và `outro`.
- Video mở bằng câu gây chú ý **trước** cảnh `title` (`hook-first-cta-last`): logo kèm tên thương hiệu hiện **từ khung hình đầu tiên** tới hết cảnh `title`, để người xem lướt qua vẫn biết video của ai. Các cảnh giữa vẫn không có logo.
- Đây là lời dặn, không chỉ tả engine: không tự thêm logo ở cảnh khác, không đặt logo nhỏ ở góc suốt video. _(Claude đề xuất, người dùng đã duyệt.)_
- `brand.logo` là `null`: không có logo, không cần thay bằng gì.

## Vì sao
Logo ở cảnh mở và cảnh kết đủ để người xem nhận ra thương hiệu; các cảnh giữa dành chỗ cho nội dung. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** File logo được dùng làm `background` cho mọi cảnh `text`, nên logo hiện suốt giữa video.
**Đúng:** Logo chỉ hiện ở `title` và `outro` (engine tự vẽ từ `brand.logo`); các cảnh giữa không có logo.
**Tại sao khác:** Bản đúng để logo ở hai đầu video; bản sai lặp logo ở cảnh giữa, chiếm chỗ của nội dung.

## Ngoại lệ
- `brand.logo` là `null`: không có logo, không sao.

## Cách kiểm
- Xem ảnh từng cảnh của bản xuất: logo chỉ thấy ở cảnh `title` và `outro` (video mở bằng câu gây chú ý thì thêm các cảnh đứng trước `title`).
- Video mở bằng câu gây chú ý: khung hình đầu tiên đã có logo, và logo ở lại tới hết cảnh `title`.
