---
id: one-ui-language
name_vi: Một ngôn ngữ giao diện, không trộn
rule: "Giao diện dùng một ngôn ngữ duy nhất. Dự án tiếng Việt thì mọi nhãn, nút, placeholder, thông báo đều tiếng Việt (Handle → Tên tài khoản, URL → Đường dẫn, Copy → Sao chép). Chỉ giữ nguyên tên thương hiệu, sản phẩm."
short: "Dự án tiếng Việt thì mọi nhãn, nút, placeholder, thông báo đều tiếng Việt; chỉ giữ nguyên tên thương hiệu, sản phẩm."
group: content
kind: content
strength: must
origin: user
components: [input, button, navigation]
interaction: static
related: [example-placeholder, icon-first]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Chọn một ngôn ngữ cho giao diện và dùng nó ở **mọi chữ người dùng thấy**: nhãn ô, nút, tiêu đề, placeholder, thông báo lỗi, tooltip, `aria-label`.
- Dự án tiếng Việt: "Handle" → "Tên tài khoản", "URL" → "Đường dẫn", "Copy" → "Sao chép", "Save" → "Lưu", "Settings" → "Cài đặt".
- Giữ nguyên **tên riêng**: thương hiệu, nền tảng, sản phẩm (TikTok, YouTube, Zalo, Google Analytics).
- Tên truy cập (`aria-label`, `title`) theo cùng ngôn ngữ với chữ hiển thị.

## Vì sao
Trộn hai ngôn ngữ khiến người dùng phải đổi cách đọc giữa chừng, và cho cảm giác sản phẩm làm dở: phần này dịch rồi, phần kia chưa. Thuật ngữ tiếng Anh như "Handle" không phải ai cũng hiểu, trong khi "Tên tài khoản" thì ai cũng hiểu. Trình đọc màn hình cũng đọc sai giọng khi một nhãn tiếng Anh nằm giữa trang tiếng Việt.

## Sai và đúng
**Sai:** Form "Thêm tài khoản" có nhãn "Handle", "URL", nút "Copy" và "Save". Tiêu đề và placeholder lại là tiếng Việt.
**Đúng:** Cùng form: "Tên tài khoản", "Đường dẫn", nút "Sao chép", "Lưu". "TikTok" giữ nguyên vì là tên nền tảng.
**Tại sao khác:** Cả form đọc liền một mạch bằng một ngôn ngữ. Chữ duy nhất không dịch là tên riêng, nên người dùng biết ngay đó là tên chứ không phải thuật ngữ cần hiểu.

## Ngoại lệ
- Tên thương hiệu, sản phẩm, nền tảng: giữ nguyên gốc.
- Giá trị kỹ thuật người dùng tự nhập hoặc cần sao chép chính xác (mã, đường dẫn, hashtag): hiện nguyên văn, nhưng nhãn bên cạnh vẫn tiếng Việt.
- Dự án có ghi rõ trong DESIGN.md một thuật ngữ ngành được giữ tiếng Anh (vì người dùng của dự án quen dùng): theo DESIGN.md, và dùng thống nhất ở mọi chỗ.

## Cách kiểm
- Đọc lướt mọi chuỗi hiển thị (file chuỗi hoặc tìm chữ Latin không dấu trong JSX): mỗi từ tiếng Anh phải là tên riêng hoặc nằm trong danh sách ngoại lệ của DESIGN.md.
- Kiểm cả `aria-label`, `title`, placeholder, thông báo lỗi và toast, không chỉ chữ trên màn hình.
