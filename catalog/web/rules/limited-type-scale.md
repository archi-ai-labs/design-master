---
id: limited-type-scale
name_vi: Ít cỡ chữ, thứ bậc bằng cỡ và độ đậm
rule: "Cỡ chữ lấy từ một thang cố định. Trong một thẻ hay một vùng màn hình dùng tối đa 3 cỡ; thứ bậc tạo bằng cỡ kết hợp độ đậm, không thêm cỡ mới cho mỗi loại chữ."
short: "Cỡ chữ lấy từ một thang cố định; mỗi thẻ hay vùng tối đa 3 cỡ; thứ bậc tạo bằng cỡ kết hợp độ đậm, không thêm cỡ mới."
group: layout
kind: guideline
strength: should
origin: proposed
components: [card, page, hero]
interaction: static
related: [spacing-scale, readable-line-length, mostly-neutral-color, headings-in-order, sentence-case]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Visual Hierarchy in UX: Definition", url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/" }
  - { title: "GOV.UK Design System — Type scale", url: "https://design-system.service.gov.uk/styles/type-scale/" }
---
## Quy tắc
- Dự án khai **một thang cỡ chữ** thành token. Cỡ mới phải là một bậc của thang; không đặt cỡ lẻ cho từng chỗ (GOV.UK: dùng kiểu chữ có sẵn, cần kiểu mới thì canh theo một bậc của thang).
- Trong một thẻ, dialog hay vùng màn hình: **tối đa 3 cỡ** (lớn cho tiêu đề, vừa cho nội dung, nhỏ cho nhãn và ghi chú), theo NN/g.
- Phân biệt thêm một tầng bằng **độ đậm** (thường / đậm) hoặc màu trung tính nhạt, không bằng cỡ thứ tư.
- Tiêu đề section nhỏ trong thẻ dùng cỡ nhỏ + đậm, không dùng cỡ to hơn tiêu đề thẻ.
- Không dùng màu nhấn để tạo thứ bậc chữ (xem `mostly-neutral-color`).

## Vì sao
Mỗi cỡ chữ mới là thêm một tầng thứ bậc người đọc phải tự giải mã, và các cỡ chênh nhau 1–2 px trông như lỗi chứ không như chủ đích. NN/g khuyên dùng không quá 3 cỡ (lớn, vừa, nhỏ): đủ cho tiêu đề, tiêu đề phụ, nội dung mà quan hệ thứ bậc vẫn rõ. Ít cỡ còn giữ giao diện đồng nhất giữa các trang do nhiều người làm.

## Sai và đúng
**Sai:** Thẻ dự án "Khoá IELTS T12" dùng sáu cỡ: 21, 17, 15, 14, 13, 12 px. Tiêu đề section "Thông tin chung" to hơn dòng mô tả, nhãn và giá trị chỉ chênh 1 px.
**Đúng:** Cùng nội dung, ba cỡ 16, 14, 12 px. Tiêu đề 16 đậm, nội dung 14, tiêu đề section và nhãn 12 (section đậm hơn nhãn).
**Tại sao khác:** Mắt thấy ngay ba tầng: tên thẻ, nội dung, nhãn. Khác biệt đủ lớn để có nghĩa, và độ đậm làm thay việc của cỡ chữ thứ tư.

## Ngoại lệ
- Số liệu chính trên trang phân tích (một con số lớn) được dùng một bậc lớn của thang ngoài 3 cỡ của thẻ.
- Tiêu đề trang, banner đầu trang: là vùng riêng, có cỡ riêng trong thang.

## Cách kiểm
- Tìm `font-size` trong CSS: mọi giá trị là token của thang, không có số lẻ.
- Chọn một thẻ hoặc dialog bất kỳ, liệt kê cỡ chữ đang dùng: không quá 3.
- Nheo mắt nhìn màn hình: thấy rõ đâu là tiêu đề, đâu là nội dung, đâu là nhãn.
