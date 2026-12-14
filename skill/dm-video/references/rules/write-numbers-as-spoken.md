<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# write-numbers-as-spoken — Số, đơn vị trong lời đọc viết theo cách đọc
Kịch bản & lời đọc · Nội dung & chữ (content design) · nên

> Trong lời đọc, số, đơn vị và tên tiếng Anh dễ bị đọc sai thì viết theo cách đọc ("hai mươi phần trăm"); tên nút, tên bước trên giao diện thì giữ nguyên. Chữ trên hình vẫn viết số ("Giảm 20%").

Người dùng: “Số, đơn vị, tên tiếng Anh khác dễ bị đọc sai: viết theo cách đọc ("hai mươi phần trăm")”

- **Liên quan:** `ui-names-match-screen`


## Quy tắc
- Số, đơn vị, tên tiếng Anh dễ bị đọc sai: viết theo cách đọc trong lời đọc.
- Tên nút, tên bước trên giao diện: giữ nguyên (`ui-names-match-screen`).

## Vì sao
Giọng đọc máy dễ đọc sai số, đơn vị và tên tiếng Anh; viết theo cách đọc thì giọng đọc đúng ngay lần đầu.

## Sai và đúng
**Sai:** Lời đọc: "Giảm 20% cho đơn từ 100k."
**Đúng:** Lời đọc: "Giảm hai mươi phần trăm cho đơn từ một trăm nghìn."
**Tại sao khác:** Bản đúng không để giọng đọc phải đoán cách đọc "%" và "k"; bản sai dễ bị đọc thành ký hiệu hoặc chữ cái.

## Ngoại lệ
- Giọng archi-tts: có thể dạy cách đọc bằng công cụ `add_lexicon_entry` (nếu phiên có plugin archi-tts) thay vì viết lại.
- Chữ trên hình (`heading`, `cta`) vẫn viết số: "Giảm 20%". _(Claude đề xuất, người dùng đã duyệt.)_

## Cách kiểm
- Tìm chữ số, `%`, ký hiệu đơn vị, từ tiếng Anh trong lời đọc của `script.md`.
- Mỗi chỗ: là tên nút trên giao diện thì giữ; còn lại viết theo cách đọc.
