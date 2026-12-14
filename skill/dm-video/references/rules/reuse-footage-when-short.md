<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# reuse-footage-when-short — Footage thiếu: dùng lại đoạn khác
Footage & quay màn hình · Mẫu giải pháp (pattern) · nên

> Footage ít hơn thời lượng video: dùng lại cùng file ở các đoạn khác nhau, và xen cảnh chữ có background là footage.

Người dùng: “Footage ít hơn thời lượng: dùng lại cùng file ở đoạn khác nhau, xen cảnh chữ có `background` là footage.”

- **Liên quan:** `clip-cut-covers-narration`


## Quy tắc
- Footage ngắn hơn video: dùng lại cùng file, mỗi lần một đoạn `start`–`end` khác.
- Xen cảnh chữ có `background` là file footage đó.

## Vì sao
Dùng lại đoạn khác của cùng file và cảnh chữ nền footage giữ hình luôn đổi mà không lặp cùng một đoạn. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Chỉ có một file 20 giây cho video 45 giây; ba cảnh `clip` đều `start` 0, `end` 20.
**Đúng:** `clip` 0–8 → `text` có `background` là file đó → `clip` 8–15 → `clip` 15–20.
**Tại sao khác:** Bản đúng chia file thành các đoạn khác nhau và xen cảnh chữ nền footage; bản sai cho người xem xem lại cùng một đoạn ba lần.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Gom các cảnh `clip` cùng `asset` trong `scenes.json`.
- Các khoảng `start`–`end` của cùng file không trùng nhau.
- Footage thiếu mà không có cảnh chữ nào dùng footage làm `background` thì xem lại.
