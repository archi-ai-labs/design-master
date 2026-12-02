---
id: attention-is-warm
name_vi: Cần chú ý, chờ mình xử lý là cam hoặc vàng
rule: "Trạng thái cần chú ý hoặc đang chờ mình xử lý (vd. Chờ duyệt) dùng cam hoặc vàng. Không dùng đỏ, không dùng màu accent hay màu giống các trạng thái thường."
short: "Trạng thái cần chú ý hoặc đang chờ mình xử lý dùng cam hoặc vàng; không dùng đỏ, accent hay màu của trạng thái thường."
group: color
kind: guideline
strength: must
origin: user
components: [badge, list]
interaction: static
related: [red-means-danger, mostly-neutral-color, required-mark-warm, badge-pulse, attention-budget, row-highlight-flash]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Thứ gì **đang chờ mình xử lý** (Chờ duyệt, Cần bổ sung, Sắp đến hạn) hiện bằng **cam hoặc vàng**: nền cam nhạt, chữ cam đậm đủ tương phản.
- Không dùng đỏ: đỏ dành cho lỗi và xoá (`red-means-danger`).
- Không dùng màu accent hay cùng màu với các trạng thái bình thường (Đã lên lịch, Đã đăng): những trạng thái đó để trung tính.
- Màu không đứng một mình: luôn có chữ trạng thái đi kèm.

## Vì sao
Trên một danh sách dài, người dùng cần nhìn lướt là biết dòng nào đang đợi mình. Cam và vàng là màu "để ý" mà không báo hỏng: đủ ấm để kéo mắt, nhưng không gây căng thẳng như đỏ. Nếu "Chờ duyệt" cùng màu xanh với "Đã lên lịch", mắt không phân biệt được việc cần làm với việc đã xong, và người dùng phải đọc từng dòng.

## Sai và đúng
**Sai:** Ba bài trong lịch đăng, trạng thái "Chờ duyệt" và "Đã lên lịch" cùng là huy hiệu xanh accent. Nhìn lướt không biết bài nào cần mình duyệt.
**Đúng:** Cùng ba bài, "Chờ duyệt" là huy hiệu cam (nền cam nhạt, chữ cam đậm), hai bài "Đã lên lịch" xám trung tính.
**Tại sao khác:** Chỉ dòng cần mình làm gì đó có màu ấm. Mắt dừng đúng ở đó mà không cần đọc chữ.

## Ngoại lệ
- Việc khẩn hoặc quá hạn có thể dùng đỏ nếu DESIGN.md của dự án ghi rõ (vì lúc đó nó đã là cảnh báo nguy hiểm).
- Dấu `*` trường bắt buộc không bắt buộc dùng màu này: trung tính hay cam đều được, miễn không đỏ. Xem `required-mark-warm`.

## Cách kiểm
- Liệt kê các trạng thái của sản phẩm, đánh dấu cái nào là "chờ mình". Chỉ những cái đó được có màu cam/vàng.
- Chụp danh sách, nhìn lướt 2 giây: phải chỉ ra được ngay các dòng cần xử lý.
- Chữ cam trên nền sáng đạt tương phản tối thiểu 4.5:1.
