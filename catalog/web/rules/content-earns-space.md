---
id: content-earns-space
name_vi: Chỗ trên màn hình dành cho thứ cần biết
rule: "Khối cao theo lượng nội dung nó chứa: ít nội dung thì gom một hàng. Trạng thái bình thường mà người dùng không phải làm gì thì không hiện (vd. “gói còn hạn”). Dòng chữ không nói được mục đích thì bỏ, không làm mờ để giữ lại."
short: "Khối cao theo nội dung, ít thì gom một hàng; trạng thái bình thường không cần làm gì thì ẩn; dòng vô mục đích thì bỏ."
group: layout
kind: guideline
strength: must
origin: user
quote: "nội dung thì ít mà làm tốn kém diện tích thế"
components: [page, navigation, card]
interaction: static
related: [clear-page-regions, tab-own-content, page-banner-always, equal-height-cards, green-means-done]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Chiều cao của một khối (đầu trang, thẻ, thanh thông tin) **theo lượng nội dung** nó chứa, không theo một khuôn cao cố định.
- Ít nội dung (một tiêu đề, một nút) thì **gom thành một hàng**: tiêu đề bên trái, nút bên phải.
- **Trạng thái bình thường** mà người dùng không phải biết hay phải làm gì thì không hiện (vd. "Gói vẫn còn hạn" khi chưa sắp hết hạn). Chỉ hiện khi có việc: sắp hết hạn, đã hết hạn, có lỗi.
- Dòng chữ **không nói được mục đích** (khẩu hiệu, lời chào chung chung, dòng mô tả lặp lại tiêu đề) thì bỏ hẳn, không làm mờ hay thu nhỏ để giữ lại.
- Chỗ lấy lại được dành cho thứ người dùng mở trang để xem: danh sách, số liệu, việc cần làm.

## Vì sao
Mỗi hàng ở đầu trang đẩy thứ người dùng cần xuống dưới, nên một khối cao mà chỉ có vài chữ là trả giá bằng chính nội dung chính. Báo "mọi thứ vẫn bình thường" cũng tốn chỗ như vậy mà không cho người dùng biết gì mới: họ đã giả định là bình thường. Dòng chữ mờ không rõ để làm gì thì người dùng vẫn phải đọc để biết nó không quan trọng; làm mờ chỉ khiến nó khó đọc, không bớt việc.

## Sai và đúng
**Sai:** Đầu trang "Lộ trình học" là một khối nền xám cao hơn nửa khung, trong đó có tiêu đề, dòng "Gói vẫn còn hạn", một dòng chữ mờ "Học mỗi ngày để tiến bộ" và nút "Học tiếp" nằm riêng một hàng. Danh sách bài học bị đẩy xuống, bài thứ ba rơi ra ngoài khung.
**Đúng:** Cùng trang. Đầu trang là một hàng: tiêu đề "Lộ trình học" bên trái, nút "Học tiếp" bên phải. Dòng "Gói vẫn còn hạn" và dòng chữ mờ bị bỏ. Ba bài học hiện đủ ngay bên dưới.
**Tại sao khác:** Hai bản có cùng thứ người dùng cần (tiêu đề, nút, danh sách); bản đúng bỏ phần không nói gì nên danh sách lên màn hình đầu.

## Ngoại lệ
- Banner đầu trang theo `page-banner-always` vẫn luôn hiện và giữ chiều cao của nó.
- Thẻ cùng hàng, cùng lưới vẫn cao bằng nhau theo `equal-height-cards`: kéo theo thẻ cao nhất trong hàng, không phải tạo khoảng trống cho thẻ đứng một mình.
- Tiến độ người dùng đọc để biết mình tới đâu (bài đã học theo `green-means-done`, bước đã qua) là thông tin, không phải trạng thái bình thường cần giấu.
- Trạng thái người dùng chủ động hỏi (trang "Gói của tôi", trang cài đặt) thì hiện đủ, kể cả khi bình thường.

## Cách kiểm
- Với mỗi khối đầu trang, thẻ, thanh thông tin: nếu quá nửa diện tích là khoảng trống thì thu lại hoặc gom nội dung thành một hàng.
- Liệt kê mọi dòng trạng thái trên trang: dòng nào chỉ báo "bình thường, không cần làm gì" thì bỏ, chỉ hiện khi có việc phải biết.
- Với mỗi dòng chữ phụ, nói được nó giúp người dùng làm gì; không nói được thì xoá, không đổi sang chữ mờ.
- Mở trang ở màn hình laptop: nội dung chính (danh sách, số liệu) thấy được ngay, không phải cuộn qua đầu trang.
