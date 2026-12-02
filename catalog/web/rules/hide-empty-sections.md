---
id: hide-empty-sections
name_vi: Ẩn section không có dữ liệu
rule: "Section không có dữ liệu thì ẩn đi. Thay hộp rỗng bằng một dòng gọn, hoặc không hiện gì."
short: "Section không có dữ liệu thì ẩn đi; thay hộp rỗng bằng một dòng gọn hoặc không hiện gì."
group: page
kind: guideline
strength: must
origin: user
components: [page, card]
interaction: static
demo: true
related: [analytics-order, tab-own-content, equal-height-cards]
status: rejected
review_note: ""
sources:
  - { title: "NN/g — Designing Empty States in Complex Applications", url: "https://www.nngroup.com/articles/empty-state-interface-design/" }
---
## Quy tắc
- Trang chỉ hiện section có dữ liệu.
- Section rỗng không giữ khung, tiêu đề và hộp "Chưa có dữ liệu". Thay bằng **một dòng gọn** (ví dụ "Chưa có bình luận chờ trả lời"), **hoặc không hiện gì**.
- Nhiều section cùng rỗng thì gộp vào một dòng, không mỗi section một dòng.
- Dòng gọn dùng chữ phụ (muted), không có khung, không chiếm chiều cao của một card.

## Vì sao
Mỗi trang chỉ nên hiện đúng thứ nó cần. Hộp rỗng to chiếm chỗ của dữ liệu thật, đẩy phần có nội dung xuống, và bắt người dùng đọc nhiều lần câu "Chưa có dữ liệu" để rồi không biết thêm gì. Một dòng gọn vẫn cho biết phần đó tồn tại và hiện đang trống, mà không làm trang trông trống rỗng.

## Sai và đúng
**Sai:** Trang kênh có ba section. "Bài đăng tuần này" có hai bài. "Bình luận chờ trả lời" và "Quảng cáo đang chạy" rỗng nhưng vẫn giữ nguyên card, tiêu đề và hộp viền đứt "Chưa có dữ liệu". Hai phần ba trang là khung rỗng.
**Đúng:** Chỉ "Bài đăng tuần này" hiện thành card. Bên dưới là một dòng chữ phụ: "Chưa có bình luận chờ trả lời hay quảng cáo đang chạy."
**Tại sao khác:** Mắt dừng ngay ở dữ liệu thật. Thông tin "hai phần kia đang trống" vẫn còn, nhưng gói trong một dòng thay vì hai khung.

## Ngoại lệ
- Trang chỉ có đúng một khối nội dung và khối đó rỗng (ví dụ danh sách bài lần đầu vào): dùng trạng thái rỗng có hướng dẫn và nút tạo, vì đó là thứ duy nhất người dùng cần trên trang.

## Cách kiểm
- Tìm các chuỗi "Chưa có dữ liệu", "Không có dữ liệu", "No data" trong code: mỗi chỗ phải là một dòng gọn hoặc trạng thái rỗng của trang, không phải hộp nằm trong một section giữa trang.
- Mở trang với dự án mới (ít dữ liệu): không được có card nào chỉ chứa tiêu đề và câu báo rỗng.
