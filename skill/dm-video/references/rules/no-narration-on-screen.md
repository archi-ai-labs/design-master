<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-narration-on-screen — Chữ trên hình không chép lời đọc
Chữ trên hình · Nội dung & chữ (content design) · bắt buộc

> Chữ trên hình là ý chính, không chép lại nguyên câu lời đọc, vì phụ đề đã hiện lời đọc từng câu; video tắt phụ đề cũng không chép. Dùng lại cụm từ khoá của lời đọc trong bullets, chapter thì được.

Người dùng: “Chữ trên hình là ý chính, **không chép lại nguyên câu lời đọc** (phụ đề đã hiện lời đọc, từng câu một); dùng lại cụm từ khoá của lời đọc trong `bullets`, `chapter` thì được.”

- **Liên quan:** `on-screen-text-limits`


## Quy tắc
- `heading`, `sub`, `body`, `cta` nêu ý chính của cảnh, không phải câu lời đọc chép lại.
- `bullets` và `chapter` được dùng lại cụm từ khoá của lời đọc.
- Video tắt phụ đề (`"captions": false`): vẫn không chép nguyên câu lời đọc lên hình. _(Claude đề xuất, người dùng đã duyệt.)_

## Vì sao
Phụ đề đã hiện lời đọc từng câu một, nên chép nguyên câu lên hình làm cùng một câu hiện hai lần trên khung hình.

## Sai và đúng
**Sai:** Lời đọc cảnh s02 là "Cà phê muối của Sớm Mai đậm vị Robusta"; cảnh `text` có `heading` chép y câu đó.
**Đúng:** Cùng lời đọc; cảnh `image` có `heading` "Đậm vị Robusta", phụ đề lo phần câu đầy đủ.
**Tại sao khác:** Bản đúng chỉ giữ ý chính trên hình; bản sai lặp nguyên câu ở hai chỗ cùng lúc, người xem đọc một câu hai lần.

## Ngoại lệ
- `bullets` và `chapter` được dùng lại cụm từ khoá của lời đọc.

## Cách kiểm
- Với mỗi cảnh trong `scenes.json`, đặt chữ trên hình cạnh lời đọc cùng id trong `script.md`.
- Chữ trên hình trùng nguyên một câu của lời đọc là sai (trừ cụm từ khoá trong `bullets`, `chapter`).
