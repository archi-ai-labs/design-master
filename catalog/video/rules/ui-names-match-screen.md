---
id: ui-names-match-screen
name_vi: "Tên nút trong lời đọc giữ đúng giao diện"
rule: "Tên nút, tên bước trong lời đọc giữ đúng như trên giao diện (vd. \"Brief\"), để phụ đề khớp với hình quay màn hình."
short: "Tên nút, tên bước trong lời đọc giữ đúng như trên giao diện để phụ đề khớp hình."
group: script
kind: content
strength: should
origin: user
quote: "Tên nút, tên bước đúng như trên giao diện (VD: \"Brief\") thì giữ nguyên để phụ đề khớp hình."
components: [narration, captions, screen]
interaction: static
demo: false
related: [write-numbers-as-spoken, narration-matches-footage]
status: approved
review_note: ""
---
## Quy tắc
- Tên nút, tên bước nhìn thấy trên bản quay: viết trong lời đọc đúng như trên giao diện.
- Không dịch, không phiên âm tên đó.

## Vì sao
Phụ đề hiện lời đọc ngay cạnh bản quay; tên giữ đúng như trên giao diện thì phụ đề khớp hình và người xem tìm ra nút ngay.

## Sai và đúng
**Sai:** Bản quay có nút "Brief"; lời đọc viết "Bấm vào nút tóm tắt để bắt đầu."
**Đúng:** Lời đọc: "Bấm Brief để bắt đầu."
**Tại sao khác:** Bản đúng cho phụ đề và nút trên hình cùng một chữ; bản sai bắt người xem tự đoán "tóm tắt" là nút nào.

## Ngoại lệ
- Giọng đọc sai tên nút tiếng Anh: vẫn giữ chữ. Giọng archi-tts thì dạy cách đọc (`add_lexicon_entry`); giọng ElevenLabs thì nghe lại để kiểm. _(Claude đề xuất, người dùng đã duyệt.)_

## Cách kiểm
- Với mỗi cảnh `screen`: liệt kê tên nút, tên bước lời đọc nhắc tới.
- So với chữ trên ảnh dải khung hoặc ảnh cảnh của bản xuất: phải trùng từng chữ.
