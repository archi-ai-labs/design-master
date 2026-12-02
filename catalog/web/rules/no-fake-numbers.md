---
id: no-fake-numbers
name_vi: Minh hoạ không hiện số trông như thật
rule: "Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền). Dùng thanh trừu tượng, skeleton hoặc mũi tên."
short: "Minh hoạ và demo không hiện số trông như dữ liệu thật (lượt xem, %, tiền); dùng thanh trừu tượng, skeleton hoặc mũi tên."
group: illustration
kind: content
strength: must
origin: user
components: [image, chart, card]
interaction: static
demo: true
related: [illustration-beside-text, page-banner-always, hide-empty-sections, skeleton-shimmer]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Minh hoạ, ảnh chụp sản phẩm trong trạng thái rỗng, hình onboarding, demo trong trang **không chứa số trông như thật**: lượt xem, phần trăm tăng giảm, số tiền, số đơn, ngày giờ cụ thể.
- Chỗ cần gợi ý "ở đây có số" thì dùng:
  - **thanh trừu tượng** (khối bo tròn thay cho chữ, số);
  - **skeleton** (vệt xám đúng hình dạng nội dung);
  - **mũi tên** (↗ ↘) cho xu hướng.
- Biểu đồ trong minh hoạ chỉ có hình dạng cột, đường; không có nhãn giá trị, không có trục đánh số.

## Vì sao
Người dùng có thể tưởng con số trong minh hoạ là dữ liệu thật của họ. Một màn hình "Chưa kết nối kênh nào" mà lại hiện "12.480 lượt xem, ▲ 23%" làm người dùng bối rối: số đó ở đâu ra, của ai, có đúng không. Tệ hơn, họ có thể chụp lại hoặc báo cáo con số đó. Thanh trừu tượng và mũi tên vẫn kể được câu chuyện "ở đây bạn sẽ thấy số liệu đang tăng" mà không ai nhầm là số thật.

## Sai và đúng
**Sai:** Trạng thái rỗng "Chưa kết nối kênh nào" có minh hoạ bảng điều khiển nhỏ ghi "Lượt xem 12.480 ▲ 23%" và "Doanh thu 48 tr ₫".
**Đúng:** Cùng minh hoạ, cùng biểu đồ cột. Chỗ nhãn và số là các thanh xám, số chính là một thanh đậm, cạnh đó là mũi tên ↗.
**Tại sao khác:** Hình vẫn nói "ở đây sẽ có số liệu đang tăng", nhưng không có con số nào để người dùng đọc nhầm thành dữ liệu của mình.

## Ngoại lệ
- Số không thể bị hiểu nhầm là dữ liệu: số bước trong hướng dẫn ("Bước 2/3"), phím tắt.

## Cách kiểm
- Mở mọi trạng thái rỗng, onboarding, banner có minh hoạ: đọc từng chữ trong hình. Không được có số đo lường, phần trăm hay số tiền.
- Tìm trong file SVG, ảnh minh hoạ và component minh hoạ: các chuỗi số có `%`, `₫`, `K`, dấu chấm hàng nghìn.
