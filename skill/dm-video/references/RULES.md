<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# Quy tắc dựng video (23)

Đọc HẾT file này mỗi lần viết kịch bản, dựng hay sửa video. Mỗi dòng là một quy tắc rút gọn; câu đầy đủ, ví dụ Sai/Đúng, ngoại lệ và cách kiểm ở `references/rules/<id>.md`.
**[bắt buộc]** không được bỏ qua; **[nên]** lệch được khi có lý do, và phải nói lý do.

## Chữ trên hình
- **[bắt buộc]** Chữ trên hình là ý chính, không chép nguyên câu lời đọc, kể cả khi tắt phụ đề; bullets, chapter được lặp từ khoá. → `no-narration-on-screen`
- **[bắt buộc]** heading ≤ 6 từ; sub/body ≤ 12; bullets 2–4 mục, mỗi mục ≤ 5; cta ≤ 4; quote ≤ 20. Số kèm đơn vị, tên riêng: 1 từ. → `on-screen-text-limits` _(câu chữ chưa duyệt)_
- [nên] Khung dọc 9:16: chữ trên hình càng ngắn càng tốt, dù đã trong mức tối đa. → `portrait-text-shorter`
- **[bắt buộc]** Video dọc: chữ tránh vùng nút của Reels, Shorts, TikTok (đáy, đầu, cột phải), không đẩy cao quá mức cần. → `vertical-safe-zone` _(câu chữ chưa duyệt)_

## Kiểu cảnh & nhịp
- [nên] Video ≥ 3 phút: mỗi phần mở bằng chapter đánh số; mỗi cảnh 1–3 câu. Ngắn hơn: được dùng chapter khi có ≥ 3 phần. → `long-video-chapters`
- [nên] Tránh hơn 3 cảnh chữ (text, bullets, quote, chapter) liền nhau; cảnh có background là ảnh hay footage không tính. → `max-three-text-scenes`
- **[bắt buộc]** Video theo lời đọc (cả đệm) dưới 70% targetSeconds: không độn cảnh im lặng; xuất theo độ dài thật và báo người dùng. → `no-silent-padding`
- [nên] Slideshow: chuỗi image. Footage: clip xen text. Demo: title → mỗi bước một screen → outro. Trộn: theo nội dung. → `scene-sequence-by-video-kind`
- [nên] Kiểu cảnh theo nội dung: title mở, text một ý, bullets liệt kê, image/clip/screen khi có hình đúng ý, quote, outro kết. → `scene-type-by-content`

## Footage & quay màn hình
- [nên] clip/screen có lời: đoạn cắt (end − start) ≥ lời đọc + 1 giây, và ≥ minSeconds nếu có, không thì hình lặp lại. → `clip-cut-covers-narration`
- [nên] Có footage/bản quay: xem độ dài và dải khung trước, rồi viết lời khớp với đoạn sẽ cắt. → `narration-matches-footage`
- [nên] Footage không đủ dài: dùng lại cùng file ở đoạn khác, xen cảnh chữ có background là footage. → `reuse-footage-when-short`
- [nên] screen: chỗ đang nói nhỏ, khó thấy thì zoom vào đó; mốc cuối scale: 1 để thu về. → `screen-zoom-to-spoken-point`

## Thương hiệu
- **[bắt buộc]** Logo chỉ ở title và outro (mở bằng câu gây chú ý thì từ khung đầu tới hết title); không logo góc suốt video. → `logo-on-title-and-outro` _(câu chữ chưa duyệt)_
- **[bắt buộc]** Khung, nhãn, nền, phụ đề trong video cùng kiểu vẽ với nhân vật và hình trên web của thương hiệu. → `video-matches-brand-art` _(câu chữ chưa duyệt)_

## Kịch bản & lời đọc
- **[bắt buộc]** Chỉ dùng sự thật có trong brief, thương hiệu, assets; không bịa giá, địa chỉ, khuyến mãi; brief ít ý thì video ngắn. → `facts-only-no-padding`
- [nên] Cảnh đầu: câu mở gây tò mò, dưới 3 giây, không ngược thứ mình bán. Cảnh cuối: lời kêu gọi. → `hook-first-cta-last` _(câu chữ chưa duyệt)_
- [nên] Số từ lời đọc ≈ (targetSeconds − số cảnh) × 2,6 (× speed nếu khác 1); mỗi cảnh tốn thêm 1 giây đệm. → `narration-length-from-target`
- [nên] Lời đọc mỗi cảnh 1–2 câu ngắn (mỗi câu ≤ 15 từ), viết để nói; video dài 1–3 câu. → `short-spoken-lines` _(câu chữ chưa duyệt)_
- [nên] Tên nút, tên bước trong lời đọc giữ đúng như trên giao diện để phụ đề khớp hình. → `ui-names-match-screen`
- [nên] Lời đọc: số, đơn vị, tên tiếng Anh dễ đọc sai viết theo cách đọc; chữ trên hình vẫn viết số (“Giảm 20%”). → `write-numbers-as-spoken`

## Quy trình làm việc
- **[bắt buộc]** Tự xem bản xuất trước khi báo xong (chữ, dấu, font, logo, ảnh, đoạn cắt, zoom); sai thì sửa, xuất lại. → `review-render-before-done`
- **[bắt buộc]** Video series: theo nhịp, kiểu cảnh, độ dài chữ của video mẫu; series.md thắng video mẫu; series thắng quy tắc chung. → `series-keeps-example-rhythm`

