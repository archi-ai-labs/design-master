---
id: loading-feedback
name_vi: "Đang tải: báo đúng lúc, đúng hình"
rule: "Bấm là có phản hồi ngay tại chỗ. Nội dung tải quá 300 ms thì hiện khung xương đúng hình, giữ ít nhất 300 ms để khỏi nháy. Việc từ 10 giây thì hiện phần trăm và nút Huỷ. Chỉ báo mang thương hiệu là một icon khoảng 48 px, một chuyển động lặp."
short: "Bấm là phản hồi ngay; tải quá 300 ms hiện khung xương, giữ ≥ 300 ms; từ 10 giây có %, Huỷ; logo chờ: một chuyển động."
group: feedback
kind: pattern
parts: [response-time-feedback, min-loading-duration, skeleton-matches-layout, brand-loader-simple]
status: approved
review_note: ""
---
## Vì sao
Người dùng cần biết máy đã nhận việc, nhưng chỉ báo nháy lên rồi tắt còn khó chịu hơn không báo.

## Sai và đúng
**Sai:** Cả trang bị che bởi một vòng xoay, không biết đang tải gì và không làm được gì khác.
**Đúng:** Nút vừa bấm đổi thành "Đang xuất…". Danh sách hiện khung xương đúng hình các dòng sắp tới, và chỉ hiện khi chờ quá 300 ms.
**Tại sao khác:** Người dùng thấy trước bố cục và vẫn dùng được phần còn lại của trang.
