---
id: image-loading
name_vi: "Tải ảnh không làm trang nhảy"
rule: "Ảnh khai sẵn kích thước để trang không nhảy. Ảnh dưới màn hình đầu tải sau; ảnh chính đầu trang tải trước."
short: "Ảnh khai sẵn kích thước; ảnh dưới màn hình đầu tải sau, ảnh chính đầu trang tải trước."
group: performance
kind: pattern
parts: [image-dimensions, lazy-below-fold]
status: approved
review_note: ""
---
## Vì sao
Ảnh về muộn mà không có chỗ sẵn sẽ đẩy chữ người dùng đang đọc đi chỗ khác.

## Sai và đúng
**Sai:** Ảnh hiện ra muộn và đẩy đoạn chữ đang đọc xuống dưới.
**Đúng:** Chỗ của ảnh được giữ sẵn. Ảnh chính tải trước, ảnh phía dưới tải sau.
**Tại sao khác:** Trang hiện nhanh hơn mà không có gì nhảy.
