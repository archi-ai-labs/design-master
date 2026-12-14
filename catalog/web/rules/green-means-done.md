---
id: green-means-done
name_vi: Xong việc thì màu xanh lá
rule: "Thứ đã xong hoặc đã hoàn thành (bài đã học, việc đã làm, bước đã qua) chuyển sang xanh lá, luôn kèm dấu tích hoặc chữ. Không dùng màu thương hiệu hay màu nhấn để báo xong."
short: "Đã xong, đã hoàn thành: xanh lá kèm dấu tích hoặc chữ; không dùng màu thương hiệu hay màu nhấn để báo xong."
group: color
kind: guideline
strength: must
origin: user
quote: "Khi hoàn thành phải chuyển thành màu xanh kiểu hoàn thành ấy"
components: [badge, list, toggle]
interaction: static
related: [red-means-danger, attention-is-warm, not-color-alone, mostly-neutral-color, color-budget]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Mục **đã xong** (bài đã học, việc đã làm, bước đã qua, đơn đã giao) hiện bằng **xanh lá**: chữ xanh lá đậm hoặc nền xanh lá nhạt.
- Luôn kèm **dấu tích ✓ hoặc chữ** ("Đã học", "Xong"): màu không đứng một mình (`not-color-alone`).
- Không dùng màu thương hiệu hay màu nhấn để báo xong: màu đó dành cho thứ bấm được (`one-accent-per-view`), nên mục đã xong trông như mục đang chọn hay mục cần bấm.
- Mục đang làm, chưa làm để trung tính. Mục chờ mình xử lý dùng cam (`attention-is-warm`), lỗi dùng đỏ (`red-means-danger`).
- Ô tích, thanh tiến độ đã đầy cũng chuyển xanh lá khi xong.

## Vì sao
Người dùng nhìn lướt một danh sách để biết mình đã làm tới đâu, và xanh lá là màu "xong" mà ai cũng hiểu. Khi mục đã xong vẫn giữ màu vàng thương hiệu, nó trông giống mục đang nổi bật hay mục cần bấm, nên người dùng phải đọc chữ từng dòng mới biết. Đỏ, cam và xanh lá mỗi màu một nghĩa cố định thì cả màn hình đọc được bằng mắt.

## Sai và đúng
**Sai:** Danh sách bài học: "Bài 1" và "Bài 2" đã học có nhãn vàng thương hiệu "Đã học", "Bài 3" đang học có nhãn vàng "Đang học". Ba nhãn cùng một màu.
**Đúng:** Cùng danh sách. Hai bài đã học có "✓ Đã học" chữ xanh lá; "Đang học" là nhãn xám trung tính.
**Tại sao khác:** Nhìn lướt là thấy ngay đã xong mấy bài và đang ở bài nào, không cần đọc chữ.

## Ngoại lệ
- Thương hiệu có màu chủ đạo là xanh lá: báo xong vẫn dùng xanh lá kèm dấu tích, và màu nhấn của thứ bấm được phải khác đi (ghi trong DESIGN.md).
- Danh sách mà gần như mọi mục đều đã xong (lịch sử, nhật ký): để trung tính, chỉ đánh dấu mục chưa xong; tô xanh cả trang thì màu mất nghĩa.

## Cách kiểm
- Liệt kê mọi trạng thái "đã xong" của sản phẩm: mỗi cái là xanh lá và có dấu tích hoặc chữ.
- Tìm chỗ dùng màu thương hiệu hay màu nhấn cho trạng thái: không có chỗ nào báo xong bằng màu đó.
- Chữ xanh lá trên nền sáng đạt tương phản 4.5:1.
