---
id: home-says-what-next
name_vi: Trang đầu của app nói giờ làm gì
rule: "Màn hình đầu tiên của app đã đăng nhập trả lời “giờ nên làm gì” trước: việc nên làm tiếp, kèm lý do và một nút làm ngay; sau đó mới tới số liệu chính, rồi danh sách. Không mở đầu bằng lời chào hay các ô số liệu."
short: "Trang đầu app: việc nên làm tiếp (lý do + một nút) trước, rồi số liệu chính, rồi danh sách; không mở bằng lời chào."
group: page
kind: pattern
strength: must
origin: user
quote: "Sao tôi nhìn giao diện thành viên chả có gì nữa vậy / cần nhiều gợi ý cái nhìn tổng quan hơn"
components: [page, card, button]
interaction: static
related: [analytics-order, no-dead-ends, one-primary-action, attention-is-warm, content-earns-space]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Màn hình đầu tiên sau khi đăng nhập (trang chủ, tổng quan của thành viên hay quản trị) xếp từ trên xuống: **việc nên làm tiếp → số liệu chính → danh sách**.
- Việc nên làm tiếp là **một thẻ ở trên cùng**: tên việc, **lý do** nên làm bây giờ (vd. "Chiều nay tới giờ đăng"), và **một nút** làm ngay việc đó (`one-primary-action`).
- Chọn việc theo thứ tự: việc đang chờ chính người dùng xử lý, việc sắp tới hạn, rồi bước tiếp theo của việc đang dở. Không còn việc gì thì thẻ nói vậy và chỉ lối đi tiếp (`no-dead-ends`).
- Số liệu chính đứng sau thẻ việc, gọn một hàng; danh sách (gần đây, sắp tới) ở dưới cùng.
- Không mở đầu bằng lời chào to hay một hàng ô số liệu: người dùng phải tự đoán từ số liệu xem nên làm gì.
- Thẻ việc dùng nền trung tính và nút chính; nếu tô màu trạng thái chờ thì dùng cam theo `attention-is-warm`.

## Vì sao
Người dùng mở app là để làm việc, nên câu đầu tiên họ cần trả lời là "giờ làm gì". Một trang đầu chỉ có lời chào và vài ô số liệu bắt họ tự dò từng mục để tìm việc, và khi số liệu còn ít thì trang trông trống, như chưa có gì. Đưa việc nên làm lên đầu kèm lý do và nút bấm thì ngay cả trang chưa nhiều dữ liệu vẫn có một hướng đi rõ.

## Sai và đúng
**Sai:** Trang đầu mở bằng lời chào "Chào buổi sáng, Lan", tiếp theo là ba ô cao "Chờ duyệt", "Đã lên lịch", "Đã đăng" chỉ có nhãn và thanh xám, dưới cùng là danh sách bài gần đây, trong đó bài "Chờ duyệt" chỉ là một dòng như bài khác.
**Đúng:** Cùng trang. Trên cùng là thẻ "Duyệt bài đang chờ" với lý do "Chiều nay tới giờ đăng" và nút "Duyệt". Ba ô số liệu thu thành một hàng thấp ngay dưới, danh sách bài gần đây ở cuối.
**Tại sao khác:** Nhìn vào là biết việc cần làm và vì sao, bấm một lần là làm; số liệu và danh sách vẫn còn, chỉ xếp sau.

## Ngoại lệ
- App một việc duy nhất (trình soạn thảo, máy tính, trình phát): màn đầu chính là chỗ làm việc đó, không cần thẻ việc nên làm.
- Trang phân tích có thứ tự riêng theo `analytics-order` (insight → số chính → biểu đồ); quy tắc này cho màn hình đầu tiên của app, không phải trang báo cáo.

## Cách kiểm
- Mở màn hình đầu tiên sau đăng nhập: thứ đầu tiên thấy là một việc nên làm, có lý do và có nút làm ngay.
- Bấm nút đó: đi thẳng tới đúng việc, không qua trang trung gian.
- Thử với tài khoản không còn việc chờ: thẻ nói rõ không còn việc và có một lối đi tiếp.
- Thứ tự từ trên xuống là việc nên làm, số liệu chính, danh sách; không có lời chào hay hàng ô số liệu đứng trên thẻ việc.
