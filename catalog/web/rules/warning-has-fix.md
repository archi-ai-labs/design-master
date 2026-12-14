---
id: warning-has-fix
name_vi: Cái gì chưa đạt thì kèm cách làm cho đạt
rule: "Mọi trạng thái chưa đạt hay cảnh báo đi kèm cách xử lý ngay tại dòng đó: làm được bằng một nút thì có nút làm luôn; không làm thay được thì có các bước hướng dẫn rõ ràng. Không chỉ báo rồi để người dùng tự tìm cách."
short: "Trạng thái chưa đạt/cảnh báo kèm cách xử lý tại chỗ: nút làm luôn, hoặc các bước hướng dẫn."
group: feedback
kind: pattern
strength: must
origin: user
quote: "Cái gì chưa đạt phải có hướng dẫn rõ ràng để bấm vào là làm. KHông bấm vào làm luôn được thì phải có hướng dẫn."
components: [list, button, badge]
interaction: static
related: [quiet-until-asked, no-dead-ends, error-state-retry, helpful-error-messages, attention-is-warm]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Mỗi dòng có trạng thái **chưa đạt** hay **cảnh báo** (chưa đặt, quá cao, sắp hết, thiếu quyền) có cách xử lý **ngay trên dòng đó**.
- **Làm thay được bằng một nút** thì có nút làm luôn, tên nút là việc sẽ làm: "Đặt 80%", "Mở Cài đặt pin", "Xem app tốn RAM" (mở đúng màn hình, chạy đúng lệnh cố định, cuộn tới đúng danh sách).
- **Không làm thay được** thì ghi các bước ngắn, đánh số, theo thứ tự làm.
- Nút hay bước đặt cạnh trạng thái, không gom xuống một chỗ chung ở cuối trang.
- Trạng thái dùng màu theo nghĩa: chờ, chưa đạt là cam (`attention-is-warm`), đỏ chỉ cho lỗi và nguy hiểm.

## Vì sao
Báo "chưa đạt" mà không nói cách sửa thì người dùng biết có vấn đề nhưng phải tự đi tìm cách, và thường bỏ qua. Một nút ngay cạnh biến cảnh báo thành một cú bấm; các bước rõ ràng biến nó thành việc làm theo được.

## Sai và đúng
**Sai:** "Giới hạn sạc: Chưa đặt" và "Swap: Cao" chỉ có nhãn trạng thái màu cam, không có gì để bấm hay làm theo.
**Đúng:** "Giới hạn sạc" có nút "Đặt 80%". "Swap" có nút "Xem app tốn RAM" và hai bước: đóng app tốn RAM nhất, khởi động lại nếu vẫn cao.
**Tại sao khác:** Cùng hai cảnh báo, nhưng bản đúng cho người dùng việc để làm ngay, không phải tự tìm.

## Ngoại lệ
- Trạng thái cả màn hình (xong việc, rỗng, không tìm thấy) theo `no-dead-ends`; phần trang tải lỗi theo `error-state-retry`.
- Trạng thái chỉ để biết, không ai làm gì được (vd. "Pin đã qua 400 chu kỳ") thì không cần nút, nhưng Chi tiết nói rõ điều đó nghĩa là gì (`quiet-until-asked`).

## Cách kiểm
- Liệt kê mọi nhãn trạng thái cam hoặc đỏ trên trang.
- Với mỗi nhãn: có nút làm luôn hoặc các bước đánh số ngay trên dòng đó.
- Bấm từng nút: nó làm đúng việc tên nút nói, không mở một trang chung chung.
