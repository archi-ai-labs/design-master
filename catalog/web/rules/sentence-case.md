---
id: sentence-case
name_vi: Viết hoa kiểu câu, không in hoa cả câu
rule: "Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu: chỉ hoa chữ đầu và tên riêng (\"Tạo bài mới\"). Không viết Hoa Mọi Chữ, không IN HOA cả câu, kể cả bằng text-transform."
short: "Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu; không Hoa Mọi Chữ, không IN HOA, kể cả bằng text-transform."
group: content
kind: content
strength: should
origin: proposed
components: [button, tabs, navigation, toast]
interaction: static
related: [action-button-labels, one-ui-language, plain-words]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK — A to Z style guide: Capitalisation", url: "https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/" }
  - { title: "GOV.UK Design System — Button: sentence case", url: "https://design-system.service.gov.uk/components/button/" }
---
## Quy tắc
- Mọi chữ giao diện viết hoa kiểu câu: chỉ hoa **chữ cái đầu** và **tên riêng**. "Lịch đăng bài", "Tạo bài mới", "Đã lên lịch".
- Không viết hoa chữ đầu mọi từ ("Tạo Bài Mới", "Đã Lên Lịch").
- Không IN HOA cả câu hay cả nhãn ("LỊCH ĐĂNG BÀI", "LƯU THÀNH CÔNG"). Tính cả `text-transform: uppercase` trong CSS.
- Giữ nguyên cách viết của tên riêng và viết tắt: TikTok, YouTube, IELTS, KPI, SEO.
- Cần nhấn tiêu đề nhóm thì dùng cỡ chữ, độ đậm, màu xám, không dùng in hoa.

## Vì sao
Chữ in hoa toàn bộ khó đọc hơn, và viết hoa mọi chữ làm câu trông như tên riêng. GOV.UK ghi rõ không dùng chữ in hoa cho khối chữ lớn vì "khá khó đọc", và yêu cầu luôn viết hoa kiểu câu, kể cả tiêu đề trang. Tiếng Việt in hoa còn dồn dấu sát nhau ("ĐÃ LÊN LỊCH"), càng khó đọc ở cỡ chữ nhỏ.

## Sai và đúng
**Sai:** Trang lịch đăng có tiêu đề "LỊCH ĐĂNG BÀI", nút "+ TẠO BÀI MỚI", tab "Đã Lên Lịch" / "Bản Nháp", nhãn nhóm "BÀI SẮP ĐĂNG".
**Đúng:** Cùng trang: "Lịch đăng bài", "+ Tạo bài mới", "Đã lên lịch" / "Bản nháp", "Bài sắp đăng" in đậm màu xám. "TikTok" và "IELTS" giữ nguyên.
**Tại sao khác:** Mắt đọc theo hình dạng chữ quen thuộc nên đọc nhanh hơn. Chữ hoa chỉ còn ở tên riêng, nên nhìn là biết đó là tên.

## Ngoại lệ
- Tên riêng, thương hiệu, viết tắt: viết đúng như gốc.
- Ô nhập mã (mã giảm giá, mã xác nhận) có thể hiện chữ in hoa vì giá trị vốn in hoa.
- Huy hiệu một hai ký tự (ví dụ "MỚI" rất ngắn): chấp nhận được nếu dự án ghi rõ trong DESIGN.md.

## Cách kiểm
- Tìm `text-transform: uppercase` và `uppercase` (Tailwind) trong code: mỗi chỗ phải là ngoại lệ ở trên.
- Đọc mọi tiêu đề, nút, tab: chỉ chữ đầu và tên riêng viết hoa.
- Tìm các chuỗi giao diện viết hoa toàn bộ dài hơn 4 ký tự mà không phải viết tắt.
