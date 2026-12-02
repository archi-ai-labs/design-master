---
id: red-means-danger
name_vi: Đỏ chỉ cho lỗi, nguy hiểm, xoá
rule: "Đỏ chỉ dùng cho lỗi, cảnh báo nguy hiểm và hành động xoá. Không dùng đỏ làm màu nhấn, mục đang chọn hay trạng thái chờ."
short: "Đỏ chỉ cho lỗi, nguy hiểm, xoá; không làm màu nhấn, mục đang chọn hay trạng thái chờ."
group: color
kind: guideline
strength: must
origin: user
quote: "nhìn sợ quá"
components: [button, badge, tabs, navigation]
interaction: static
related: [attention-is-warm, selected-is-neutral, confirm-delete-and-edit, badge-pulse, like-burst]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Error-Message Guidelines", url: "https://www.nngroup.com/articles/error-message-guidelines/" }
  - { title: "Atlassian Design — Color: semantic usage", url: "https://atlassian.design/foundations/color-new/" }
---
## Quy tắc
Đỏ là màu của **lỗi, nguy hiểm và xoá**, và chỉ của những thứ đó. Mục đang chọn, nút chính, trạng thái chờ, huy hiệu thông báo đều dùng màu khác.

## Vì sao
Mắt người phản ứng với đỏ trước khi đọc chữ: đỏ báo "có gì đó hỏng". Khi đỏ xuất hiện ở tab đang chọn, ở nút "Tạo" hay ở trạng thái "Chờ duyệt", cả màn hình trông như đang báo lỗi. Người dùng thấy căng thẳng dù không có gì sai, và đến khi có lỗi thật thì đỏ không còn nổi bật nữa.

## Sai và đúng
**Sai:** Tab đang chọn, nút "Tạo", huy hiệu "Chờ duyệt" và nút xoá đều màu đỏ. Năm chỗ đỏ trên một màn hình nhỏ, không chỗ nào là lỗi.
**Đúng:** Tab đang chọn nhấn trung tính (nền tối, chữ sáng). Nút chính màu mực. "Chờ duyệt" màu cam. Chỉ còn nút xoá và dòng báo lỗi là đỏ.
**Tại sao khác:** Khi đỏ hiếm, đỏ có nghĩa. Mắt lướt qua màn hình đúng sẽ dừng lại đúng ở hai chỗ cần cẩn thận: nút xoá và lỗi.

## Ngoại lệ
- Thương hiệu có màu chủ đạo là đỏ: dùng đỏ ở logo và minh hoạ thương hiệu, nhưng không dùng đỏ cho trạng thái hay điều khiển. Lỗi khi đó cần thêm icon để phân biệt.
- Dữ liệu tài chính giảm (giá giảm, lỗ): theo quy ước thị trường của người dùng. Ghi rõ trong DESIGN.md của dự án.

## Cách kiểm
Tìm mọi chỗ dùng màu đỏ (token `--red`, `--danger`, `text-red-*`, `#d...` đỏ). Mỗi chỗ phải là lỗi, cảnh báo nguy hiểm hoặc xoá. Chụp màn hình bình thường (không có lỗi): không được có đỏ, trừ nút xoá.
