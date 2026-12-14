<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# screen-zoom-to-spoken-point — Zoom quay màn hình vào chỗ đang nói
Footage & quay màn hình · Hướng dẫn sử dụng (usage guideline) · nên

> Cảnh quay màn hình (screen) có chỗ đang nói nhỏ, khó thấy thì zoom vào đúng chỗ đó, và kết thúc bằng mốc scale: 1 để thu về.

Người dùng: “demo phần mềm/web `screen` (+ `zooms` vào chỗ đang nói) … Kết thúc bằng mốc `scale: 1` để thu về.”

- **Liên quan:** `scene-type-by-content`, `review-render-before-done`


## Quy tắc
- Chỉ cần `zooms` khi chỗ đang nói nhỏ, khó thấy trên màn hình. _(Claude đề xuất, người dùng đã duyệt.)_
- `zooms` phóng vào chỗ lời đọc đang nói tới (nút, ô, bước).
- Mốc `at` đặt lúc lời đọc nhắc tới chỗ đó; máy quay trượt trong 0,8 giây trước mỗi mốc.
- Mốc cuối có `scale: 1` để thu về.

## Vì sao
Bản quay đặt cả màn hình vào một khung nhỏ, nên chi tiết đang được nói tới khó thấy nếu không phóng vào đúng chỗ. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Lời đọc s04 là "Bấm Brief để mở bước đầu" nhưng `zooms` phóng vào góc dưới phải, và cảnh kết thúc khi vẫn đang phóng 2 lần.
**Đúng:** `zooms`: `{ at: 2, x: 0.3, y: 0.2, scale: 2 }` quanh nút Brief đúng lúc lời đọc nói "Brief", rồi `{ at: 5, x: 0.5, y: 0.5, scale: 1 }`.
**Tại sao khác:** Bản đúng phóng trúng chỗ đang nói rồi thu về; bản sai phóng chỗ khác và bỏ người xem ở khung phóng to khi sang cảnh mới.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Mỗi `screen` không có `zooms`: chỗ đang nói vẫn thấy rõ.
- Mỗi `screen` có `zooms`: mốc cuối có `scale` 1.
- Mỗi mốc phóng: (x, y) trỏ đúng chỗ lời đọc nói tới, `at` khớp lúc nói.
- Xem ảnh từng cảnh của bản xuất: zoom trúng chỗ cần xem.
