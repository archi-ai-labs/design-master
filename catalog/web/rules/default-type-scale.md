---
id: default-type-scale
name_vi: Thang cỡ chữ mặc định khi dự án chưa có thang riêng
rule: "Dự án chưa có thang cỡ chữ riêng thì bắt đầu từ thang mặc định (px). Trang công khai: phụ 13, thường 15, dẫn 16, tiêu đề 19/24/34, hero 48. App đã đăng nhập: phụ 12, thường 13 (điện thoại 14), dẫn 15, tiêu đề 16/20/26. Ô nhập trên điện thoại 16."
short: "Chưa có thang riêng thì dùng mặc định: trang công khai chữ thường 15, app 13 (điện thoại 14); ô nhập điện thoại 16."
group: layout
kind: guideline
strength: should
origin: user
quote: "Tôi cảm thấy font chữ đang hơi to"
components: [page, card, input]
interaction: static
related: [limited-type-scale, mobile-input-16px, spacing-scale, readable-line-length, headings-in-order]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- DESIGN.md của dự án đã khai thang cỡ chữ: dùng thang đó. Thang dưới đây là điểm bắt đầu cho mọi dự án chưa có thang riêng.
- **Trang công khai** (landing, blog, trang giới thiệu, bảng giá): phụ 13, thường 15, dẫn 16, tiêu đề 19 / 24 / 34, hero 48 px.
- **App đã đăng nhập** (khu thành viên, quản trị, dashboard): phụ 12, thường 13 (điện thoại 14), dẫn 15, tiêu đề 16 / 20 / 26 px.
- Ô nhập trên điện thoại luôn 16 px, ở cả hai loại trang, theo `mobile-input-16px`.
- Khai thành token đặt tên theo vai (`small`, `body`, `lead`, `h3`, `h2`, `h1`, `hero`), không đặt tên theo số; đổi thang chỉ cần đổi một chỗ.
- Mỗi thẻ hay vùng màn hình vẫn dùng tối đa 3 cỡ của thang theo `limited-type-scale`: thang này cho giá trị, phần kia giới hạn số cỡ dùng cùng lúc.
- Viết cỡ chữ bằng `rem` để chữ to lên theo cài đặt cỡ chữ của trình duyệt.

## Vì sao
Không có thang mặc định thì mỗi dự án lại bắt đầu với chữ quá to, và người dùng phải nhắc hạ cỡ nhiều lần mới vừa. Người dùng đã chọn thang này cho mọi dự án sau khi phải hạ cỡ hai lần ở một dự án. App đã đăng nhập là nơi đọc nhiều dòng và so sánh, nên chữ thường 13 cho thấy nhiều thông tin hơn trên một màn; trang công khai đọc từng đoạn nên chữ thường 15.

## Sai và đúng
**Sai:** Mục "Lịch học tuần này" trong khu thành viên dùng tiêu đề 26, tên lớp 17, giờ học 15 px. Chữ to như trang quảng cáo, ba lớp đã tràn khung: lớp thứ ba bị cắt ở mép dưới.
**Đúng:** Cùng mục, cùng ba vai chữ, theo thang của app đã đăng nhập: tiêu đề 20, tên lớp 13, giờ học 12 px. Ba lớp nằm gọn, còn chỗ cho phần tiếp theo.
**Tại sao khác:** Thứ bậc giữ nguyên (tiêu đề, tên lớp, giờ học) nhưng ở cỡ của một công cụ làm việc. Một màn hình chứa nhiều thông tin hơn mà vẫn dễ đọc.

## Ngoại lệ
- Người đọc khó (người lớn tuổi, thị lực kém): nâng chữ thường lên một bậc; ghi vào DESIGN.md.
- DESIGN.md của dự án khai thang khác: thang đó thắng thang mặc định.

## Cách kiểm
- Mở DESIGN.md: đã có thang cỡ chữ thì kiểm theo thang đó; chưa có thì kiểm theo thang mặc định.
- Tìm `font-size` trong code: mọi giá trị là một bậc của thang đúng loại trang (công khai hay app đã đăng nhập).
- Trong app đã đăng nhập, chữ thường là 13 px (14 px ở điện thoại); trên trang công khai là 15 px.
- Mở trên điện thoại, chạm vào từng ô nhập: chữ trong ô 16 px, trang không tự phóng to.
