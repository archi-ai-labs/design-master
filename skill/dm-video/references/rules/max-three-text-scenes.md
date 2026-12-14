<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# max-three-text-scenes — Không quá 3 cảnh chữ liền nhau
Kiểu cảnh & nhịp · Hướng dẫn sử dụng (usage guideline) · nên

> Mọi video tránh hơn 3 cảnh chữ (text, bullets, quote, chapter) liền nhau; cảnh chữ có background là ảnh hay footage không tính.

Người dùng: “tránh hơn 3 cảnh chữ (`text`, `bullets`, `quote`, `chapter`) liền nhau”

- **Liên quan:** `long-video-chapters`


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
