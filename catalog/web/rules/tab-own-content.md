---
id: tab-own-content
name_vi: Mỗi tab chỉ hiện nội dung của riêng nó
rule: "Mỗi tab hay trang trả lời một câu hỏi riêng và chỉ hiện đúng thứ nó cần. Không lặp nội dung của tab khác (trang Tăng trưởng không được giống trang Kênh)."
short: "Mỗi tab hay trang trả lời một câu hỏi riêng và chỉ hiện đúng thứ nó cần; không lặp nội dung của tab khác."
group: page
kind: guideline
strength: must
origin: user
components: [tabs, page, chart]
interaction: tap
related: [analytics-order, hide-empty-sections, entry-form-in-dialog, selected-is-neutral, tab-indicator-shared, page-crossfade]
autoplay:
  - [click, "text=Tăng trưởng"]
  - [wait, 1800]
  - [click, "text=Kênh"]
  - [wait, 1000]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Tabs pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" }
---
## Quy tắc
- Trước khi dựng một tab, viết ra **câu hỏi nó trả lời**: Kênh = "từng kênh đang ra sao?", Tăng trưởng = "đang tăng nhanh hay chậm lại theo thời gian?". Nội dung nào không trả lời câu hỏi đó thì không thuộc tab đó.
- Hai tab **không hiện cùng một bảng hay biểu đồ**. Cần đối chiếu thì liên kết sang tab kia ("Xem theo kênh ›"), không chép lại.
- Đổi tab phải thấy nội dung khác hẳn: khác chiều dữ liệu (theo kênh, theo thời gian, theo bài), không chỉ khác tiêu đề.
- Tab dùng đúng vai trò: `role="tablist"`, `role="tab"` + `aria-selected`, `role="tabpanel"`; ←→ chuyển tab.

## Vì sao
Người dùng bấm sang tab khác để thấy điều mới. Khi Tăng trưởng hiện đúng bảng của Kênh, họ nghĩ tab chưa chuyển hoặc dữ liệu lỗi, và tab đó thành vô nghĩa. Nội dung lặp còn làm mỗi trang dài hơn, đẩy phần riêng của trang xuống dưới.

## Sai và đúng
**Sai:** Tab "Kênh" và "Tăng trưởng" cùng hiện bảng ba kênh với số người theo dõi. Bấm qua lại, màn hình gần như không đổi.
**Đúng:** "Kênh" hiện bảng từng kênh. "Tăng trưởng" hiện một câu nhận định ("Tuần này +320 người theo dõi, cao nhất 4 tuần") và biểu đồ theo tuần. Không có bảng kênh nào.
**Tại sao khác:** Mỗi tab trả lời một câu hỏi khác, nên bấm sang là thấy ngay thông tin mới. Không có chỗ nào phải đọc lại.

## Ngoại lệ
- Một con số tổng (ví dụ tổng người theo dõi) được phép xuất hiện ở nhiều tab làm mốc, miễn không kéo theo cả bảng hay biểu đồ.
- Bộ lọc chung (khoảng thời gian, kênh) giữ nguyên khi đổi tab; đó là bối cảnh, không phải nội dung lặp.

## Cách kiểm
- Chụp từng tab và đặt cạnh nhau: không có bảng, biểu đồ hay khối thẻ nào xuất hiện ở hai tab.
- Mỗi tab nói được câu hỏi của nó trong một câu, và mọi khối trên tab trả lời câu hỏi đó.
- Bàn phím: Tab vào hàng tab, ←→ đổi tab, Tab tiếp vào nội dung tab.
