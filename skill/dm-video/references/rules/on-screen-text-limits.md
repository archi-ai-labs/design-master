<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# on-screen-text-limits — Giới hạn chữ từng kiểu cảnh
Chữ trên hình · Nội dung & chữ (content design) · bắt buộc · người dùng đặt ra, câu chữ chưa duyệt

> Chữ trên hình giữ trong mức tối đa: heading ≤ 6 từ (mọi kiểu cảnh), sub và body ≤ 12 từ, bullets 2–4 mục mỗi mục ≤ 5 từ, cta ≤ 4 từ, quote ≤ 20 từ.

Người dùng: “Mức tối đa: `heading` ≤ 6 từ (mọi kiểu cảnh), `sub`/`body` ≤ 12 từ, `bullets` 2–4 mục, mỗi mục ≤ 5 từ, `cta` ≤ 4 từ, `quote` ≤ 20 từ.”

- **Liên quan:** `portrait-text-shorter`, `no-narration-on-screen`


## Quy tắc
- `heading` ≤ 6 từ, ở mọi kiểu cảnh có `heading`.
- `sub` và `body` ≤ 12 từ.
- `bullets`: 2–4 mục, mỗi mục ≤ 5 từ.
- `cta` ≤ 4 từ.
- `quote` ≤ 20 từ.
- Số kèm đơn vị ("35.000 ₫") tính 1 từ; tên riêng tính 1 từ. _(Claude đề xuất, người dùng đã duyệt.)_
- Đây là mức tối đa, không phải mức nên đạt: ngắn hơn vẫn đúng.
- **Ngắn nhưng trọn nghĩa**: mỗi dòng là cụm từ người ta vẫn nói ("Dọn bớt đồ trên bàn"), không cắt từ cho đủ giới hạn ("Bớt đồ trên bàn"), không đặt khẩu hiệu tự nghĩ khó hiểu ("Hết thẻ là hết giờ"). Không viết ngắn được mà vẫn trọn nghĩa thì đổi kiểu cảnh hoặc tách cảnh.

## Vì sao
Chữ trên hình chỉ đứng vài giây cạnh phụ đề, nên phải đọc xong trong một cái liếc. _(Lý do do Claude diễn giải; nguồn chưa ghi.)_

## Sai và đúng
**Sai:** Cảnh `bullets` có `heading` "Ba lý do bạn nên ghé quán chúng tôi tuần này" (11 từ) và năm mục, mục dài nhất "Kem muối béo nhẹ, pha theo công thức riêng".
**Đúng:** Cảnh `bullets` có `heading` "Vì sao nên thử" và ba mục: "Kem muối béo nhẹ", "Đậm vị Robusta", "Giá từ 35.000 ₫".
**Tại sao khác:** Bản đúng nằm trong mọi mức: heading 4 từ, 3 mục, mỗi mục ≤ 5 từ; bản sai vượt cả số từ heading, số mục và độ dài mục.

## Ngoại lệ
- Nguồn chưa ghi ngoại lệ.

## Cách kiểm
- Mở `scenes.json`, đếm từ của từng `heading`, `sub`, `body`, `cta`, `text` (cảnh `quote`) theo khoảng trắng; số kèm đơn vị và tên riêng tính 1 từ.
- Mỗi cảnh `bullets`: đếm số mục (2–4) và số từ từng mục (≤ 5).
- Trường nào vượt mức thì viết lại ngắn hơn.
- Đọc riêng từng dòng chữ, như người chưa xem video: hiểu được ngay, và nghe như câu người ta vẫn nói.
