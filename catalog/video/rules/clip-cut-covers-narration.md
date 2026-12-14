---
id: clip-cut-covers-narration
name_vi: "Đoạn cắt đủ dài cho lời đọc + đệm"
rule: "Cảnh clip hay screen có lời đọc dài bằng lời + 1 giây đệm; đoạn cắt ngắn hơn thì bị lặp lại. Chọn đoạn cắt (end − start) ≥ seconds của lời đọc + 1; cảnh có minSeconds thì ≥ số lớn hơn giữa hai số đó."
short: "clip/screen có lời: đoạn cắt (end − start) ≥ lời đọc + 1 giây, và ≥ minSeconds nếu có, không thì hình lặp lại."
group: footage
kind: guideline
strength: should
origin: user
quote: "cảnh dài hơn đoạn cắt thì đoạn cắt **lặp lại**, nên chọn đoạn cắt ≥ `seconds` (trong `narration.json`) + 1."
components: [clip, screen]
interaction: static
demo: false
related: [reuse-footage-when-short, narration-matches-footage]
status: approved
review_note: ""
---
## Quy tắc
- Cảnh có lời đọc dài bằng lời + 1 giây đệm (0,4 giây đầu + 0,6 giây cuối).
- Đoạn cắt (`end` − `start`) ≥ `seconds` của cảnh đó trong `narration.json` + 1.
- Cảnh có `minSeconds`: đoạn cắt ≥ số lớn hơn giữa (lời + 1) và `minSeconds`. _(Claude đề xuất, người dùng đã duyệt.)_
- Cảnh không có lời dài đúng đoạn cắt.

## Vì sao
Cảnh có lời dài bằng lời cộng 1 giây đệm; đoạn cắt ngắn hơn thế thì bị phát lặp lại, người xem thấy cùng một đoạn hình chạy hai lần.

## Sai và đúng
**Sai:** Lời đọc s03 dài 6,2 giây; `clip` có `start` 10, `end` 14 (4 giây), nên cảnh dài 7,2 giây và đoạn cắt lặp lại sau giây thứ 4.
**Đúng:** Cùng lời đọc; `clip` có `start` 10, `end` 17,5 (7,5 giây ≥ 6,2 + 1).
**Tại sao khác:** Bản đúng có đoạn cắt phủ hết lời và phần đệm nên hình chạy liền; bản sai hết hình trước khi hết cảnh và nhảy về đầu đoạn.

## Ngoại lệ
- Cảnh không có lời: dài đúng đoạn cắt, không cần tính đệm.

## Cách kiểm
- Với mỗi `clip`, `screen` có lời: `end` − `start` ≥ `seconds` (cùng id trong `narration.json`) + 1, và ≥ `minSeconds` nếu cảnh có đặt.
- Xem ảnh cuối cảnh của bản xuất: không đen, không nhảy về đầu đoạn ngoài ý muốn.
