<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# narration-length-from-target — Độ dài lời đọc theo thời lượng
Kịch bản & lời đọc · Hướng dẫn sử dụng (usage guideline) · nên

> Tính độ dài lời đọc theo khoảng 2,6 từ mỗi giây (giọng có speed khác 1 thì nhân 2,6 với speed), mỗi cảnh thêm 1 giây đệm (0,4 đầu + 0,6 cuối): số từ ≈ (targetSeconds − số cảnh) × 2,6.

Người dùng: “Khoảng 2,6 từ mỗi giây, và mỗi cảnh tốn thêm 1 giây đệm (0,4 đầu + 0,6 cuối): số từ ≈ (`targetSeconds` − số cảnh) × 2,6.”

- **Liên quan:** `facts-only-no-padding`, `no-silent-padding`


## Quy tắc
- Giọng đọc khoảng 2,6 từ mỗi giây; giọng có `speed` khác 1 thì nhân 2,6 với `speed`. _(Claude đề xuất, người dùng đã duyệt.)_
- Mỗi cảnh tốn thêm 1 giây đệm (0,4 giây đầu + 0,6 giây cuối).
- Số từ ≈ (`targetSeconds` − số cảnh) × 2,6.

## Vì sao
Giọng đọc chạy khoảng 2,6 từ mỗi giây và mỗi cảnh thêm 1 giây đệm, nên số từ của kịch bản quyết định video dài bao nhiêu.

## Sai và đúng
**Sai:** `targetSeconds` 30, 6 cảnh, kịch bản 120 từ: khoảng 46 giây lời + 6 giây đệm ≈ 52 giây.
**Đúng:** `targetSeconds` 30, 6 cảnh: (30 − 6) × 2,6 ≈ 62 từ.
**Tại sao khác:** Bản đúng tính cả phần đệm của từng cảnh nên ra gần đúng thời lượng; bản sai viết theo cảm giác và dài gần gấp đôi.

## Ngoại lệ
- Brief ít ý thì viết ngắn hơn, không độn cho đủ (`facts-only-no-padding`).

## Cách kiểm
- Đếm từ của lời đọc trong `script.md` (bỏ tag giọng), so với công thức.
- Sau lồng tiếng: tổng `seconds` trong `narration.json` + số cảnh ≈ `targetSeconds`.
