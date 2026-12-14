---
id: mostly-neutral-color
name_vi: Khoảng 90% màu trung tính
rule: "Giao diện chuyên nghiệp, tiết chế: khoảng 90% là màu trung tính. Sự khác biệt đến từ cấu trúc và cách mã hoá trạng thái, không từ tô màu trang trí."
short: "Khoảng 90% giao diện là màu trung tính; khác biệt đến từ cấu trúc và mã hoá trạng thái, không từ tô màu trang trí."
group: color
kind: guideline
strength: should
origin: user
components: [card, list, badge]
interaction: static
related: [red-means-danger, attention-is-warm, selected-is-neutral, like-burst, row-highlight-flash]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Khoảng **90% bề mặt** (nền, card, chữ, viền, icon) là màu trung tính: trắng, xám, màu mực.
- Muốn phân biệt các phần thì dùng **cấu trúc**: cỡ và độ đậm chữ, khoảng cách, nhóm, đường kẻ, vị trí.
- Màu chỉ xuất hiện khi nó **mã hoá trạng thái** với nghĩa cố định: cam là chờ xử lý, xanh lá là đang chạy hoặc thành công, đỏ là lỗi hoặc xoá. Logo thương hiệu giữ màu thật.
- Không tô mỗi card, mỗi mục một màu chỉ để "cho vui mắt".

## Vì sao
Khi mọi thứ đều có màu, màu không còn mang nghĩa gì: mắt không biết dừng ở đâu, và màu trạng thái thật bị chìm giữa màu trang trí. Giao diện nhiều màu cũng trông kém chuyên nghiệp, giống bản nháp hơn là công cụ làm việc. Giữ nền trung tính thì vài điểm màu còn lại tự nổi lên và mỗi điểm đều có nghĩa.

## Sai và đúng
**Sai:** Ba card dự án, mỗi card một màu nền (xanh dương, tím, xanh lá), tên dự án tô cùng màu, huy hiệu trạng thái cũng mỗi cái một màu. Không màu nào có nghĩa.
**Đúng:** Cùng ba card, nền trắng, tên màu mực, số bài màu xám. Chỉ còn hai điểm màu: chấm xanh lá "Đang chạy" và huy hiệu cam "Chờ duyệt". "Nháp" xám.
**Tại sao khác:** Màu còn lại đều là trạng thái, nên nhìn là hiểu dự án nào cần mình. Các card phân biệt bằng tên và cấu trúc, không bằng màu nền.

## Ngoại lệ
- Hero, banner và thẻ nổi bật được có gradient màu thương hiệu (`gradient-for-depth`).
- Banner đầu trang và minh hoạ được có màu, vì đó là phần hình ảnh của sản phẩm, không phải dữ liệu.
- Biểu đồ nhiều chuỗi cần màu phân loại. Dùng bảng màu dịu, nhất quán, không lấy đỏ, cam làm màu chuỗi.
- Logo nền tảng, logo workspace giữ màu thương hiệu thật.

## Cách kiểm
- Chụp màn hình rồi chuyển sang ảnh xám: bố cục vẫn đọc được, các phần vẫn phân biệt được.
- Đếm diện tích có màu (không tính logo, minh hoạ): ước lượng không quá khoảng 10% màn hình.
- Mỗi chỗ có màu trả lời được câu "màu này báo trạng thái gì?". Không trả lời được thì bỏ màu.
