---
id: no-dead-ends
name_vi: Không có ngõ cụt
rule: "Mọi trang và trạng thái cả màn hình (xong việc, kết quả rỗng, trang không tìm thấy, danh sách chưa có gì) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ: bước tiếp, về danh sách, xoá bộ lọc hoặc tạo mới."
short: "Mọi trang và màn trạng thái (xong việc, rỗng, không tìm thấy) có ít nhất một lối đi tiếp rõ ràng ngay tại chỗ."
group: hierarchy
kind: pattern
strength: should
origin: proposed
components: [page, list, toast]
interaction: tap
related: [hide-empty-sections, compact-filter-bar, one-primary-action, key-control-prominent, error-state-retry]
autoplay:
  - [click, "text=Gửi hoá đơn"]
  - [wait, 2600]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Designing Empty States in Complex Applications", url: "https://www.nngroup.com/articles/empty-state-interface-design/" }
  - { title: "NN/g — User Control and Freedom (Usability Heuristic #3)", url: "https://www.nngroup.com/articles/user-control-and-freedom/" }
---
## Quy tắc
Áp dụng cho trạng thái chiếm **cả vùng nội dung chính**, không cho từng section nhỏ:
- **Xong việc** (đã gửi, đã lưu, đã duyệt): nói rõ đã xong gì, kèm một nút cho bước tiếp hay làm nhất (thường là về danh sách).
- **Lọc/tìm ra rỗng:** nói không có kết quả cho điều kiện nào, kèm "Xoá bộ lọc" hoặc gợi ý đổi từ khoá.
- **Danh sách chưa có gì lần đầu:** một dòng nói ở đây sẽ có gì, kèm nút tạo mục đầu tiên.
- **Trang không tìm thấy / không có quyền:** nói gọn chuyện gì xảy ra, kèm link về trang cha hoặc trang chủ.
- Lối đi tiếp nằm ngay trong vùng đó, không bắt người dùng tìm lên menu hay bấm Back.
- Gọn trong **một hàng**: một nút chính; lối phụ (nếu cần) là link chữ đứng cùng hàng. Không xếp hai hàng nút, không bày nhiều nút ngang nhau.
- Trang mà lối ra duy nhất là nút Back của trình duyệt là ngõ cụt.

## Vì sao
Màn hình không có lối đi tiếp bắt người dùng dừng lại tự hỏi làm gì bây giờ, và họ thường bấm Back, có khi gửi lại form. Mỗi lần xong một việc là lúc họ cần biết bước sau nhất. Một nút đúng chỗ biến điểm dừng thành điểm nối; thêm nhiều nút thì lại bắt họ phải chọn.

## Sai và đúng
**Sai:** Bấm "Gửi hoá đơn" thì thẻ đổi thành "✓ Đã gửi Hoá đơn #1042" và một dòng mô tả. Không nút, không link nào: muốn đi tiếp phải tự tìm menu.
**Đúng:** Cùng thông báo, ngay dưới là một hàng: nút chính "Về danh sách" và link chữ "Tạo hoá đơn khác" đứng cạnh. Cả hai là link thật.
**Tại sao khác:** Người dùng thấy việc đã xong và bước tiếp ở cùng một chỗ, đi tiếp bằng một cú bấm; một hàng một nút chính nên thẻ vẫn gọn. Bản Sai đúng về thông tin nhưng bỏ họ lại đó.

## Ngoại lệ
- Section phụ không có dữ liệu trong một trang có nội dung khác: theo `hide-empty-sections` (ẩn, hoặc một dòng gọn), không cần nút.
- Lỗi tải dữ liệu: dùng mẫu báo lỗi có nút thử lại (`error-state-retry`).
- Màn chờ ngắn tự chuyển tiếp (đang xử lý vài giây rồi tự sang trang kết quả) không cần nút.

## Cách kiểm
- Đi hết từng luồng (tạo, gửi, duyệt, xoá) tới màn cuối: có nút hoặc link đi tiếp trong nội dung.
- Lối đi tiếp nằm trên một hàng, chỉ một nút chính; lối phụ là link chữ. Thu hẹp cửa sổ: không rớt thành hai hàng nút.
- Lọc ra rỗng: có "Xoá bộ lọc" ngay chỗ danh sách.
- Mở một URL sai: có link về trang cha hoặc trang chủ.
- Tạo workspace mới, mở từng trang danh sách khi chưa có gì: có nút tạo mục đầu tiên.
