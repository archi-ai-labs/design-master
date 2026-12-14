---
id: mock-options-on-reject
name_vi: Người dùng không ưng thì mock 2–3 phương án để chọn
rule: "Khi người dùng chê một chỉnh sửa (kích thước, nội dung, mức chi tiết, cách thể hiện), ngay lần chê đầu mock 2–3 phương án khác hướng để họ chọn, luôn có một bản đơn giản nhất. Không đoán tiếp từng bản một."
short: "Bị chê lần đầu (cả nội dung): mock 2–3 phương án khác hướng, có một bản đơn giản nhất; không đoán từng bản."
group: process
kind: process
strength: must
origin: user
components: []
interaction: static
demo: false
related: [page-banner-always, remove-exactly-what-asked, brand-before-build]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Áp khi người dùng chê một chỉnh sửa về **bất kỳ mặt nào**: kích thước, khoảng cách, vị trí, kiểu dáng, **nội dung**, **mức chi tiết**, cách thể hiện. Dấu hiệu: "chưa ưng", "không ưng", "xấu", "sai ý", "chán". Áp **ngay lần chê đầu**, không chờ lần hai.
1. **Dừng đoán.** Không sửa thêm một bản nữa rồi hỏi lại "giờ được chưa".
2. **Nhắc lại cách mình hiểu** lời chê trong một câu.
3. **Mock 2–3 phương án trực quan**, đặt cạnh nhau, cùng nội dung thật của màn hình đó. Mỗi phương án đặt tên ngắn (A, B, C) và một dòng nói nó khác gì (ví dụ "A: giữ cỡ chữ, bớt khoảng đệm").
   - Các phương án **khác nhau về hướng**, không phải ba biến thể của cùng một ý (ba bản cùng thêm chi tiết là một hướng).
   - **Luôn có một bản đơn giản nhất** (ít chi tiết, ít trang trí nhất trong các bản).
4. **Để người dùng chọn**, rồi mới làm bản chính thức theo phương án được chọn.

Yêu cầu hình ảnh mở, chưa có hình tham chiếu ("làm loading hình con ong"): mock 2–3 hướng như trên **trước khi** dựng vào code, kể cả khi đang làm thẳng, không chờ bị chê.

Ghi chú (không bắt buộc): lựa chọn có thể ghi vào DESIGN.md của dự án để lần sau khỏi hỏi lại, như DESIGN.md của Marketing Agents ghi số đo banner đầu trang theo phương án "A" người dùng chọn ngày 2026-11-29.

## Vì sao
Khi người dùng từ chối, thường họ biết mình không thích gì nhưng chưa nói được mình muốn gì. Sửa từng bản một theo phỏng đoán biến buổi làm việc thành chuỗi "chưa được" kéo dài, và mỗi vòng tốn thời gian của cả hai bên. Nhìn hai, ba phương án cạnh nhau thì chọn nhanh hơn nhiều so với mô tả bằng lời, và lựa chọn đó trở thành quyết định rõ ràng.

## Sai và đúng
**Sai:** Người dùng nói card lịch đăng "to quá". Agent thu nhỏ card, gửi lại. Người dùng nói giờ chữ bị chật. Agent đổi cỡ chữ, gửi lại. Ba vòng sau vẫn chưa xong, và không ai nhớ bản nào gần đúng nhất.
**Đúng:** Người dùng nói card "to quá". Agent dựng ba phương án cạnh nhau trên cùng màn lịch thật: A giữ chữ, bớt khoảng đệm; B hai cột thay vì một; C (đơn giản nhất) ẩn mô tả, chỉ giữ tiêu đề và kênh. Người dùng chọn một, agent làm theo.
**Tại sao khác:** Một vòng chọn thay cho nhiều vòng đoán. Người dùng chọn bằng mắt thay vì phải mô tả bằng lời thứ họ muốn.

## Ngoại lệ
- Người dùng đã nói rõ muốn gì ("thấp xuống còn khoảng 120px"): làm đúng như vậy, không cần mock phương án.
- Lỗi rõ ràng (chữ tràn, nút bị cắt, sai màu theo quy tắc): sửa thẳng, không bắt người dùng chọn giữa các bản sửa lỗi.

## Cách kiểm
- Sau lần đầu người dùng chê một chỉnh sửa (kể cả chê nội dung): lần gửi tiếp theo phải là 2–3 phương án đặt cạnh nhau, không phải một bản sửa mới.
- Che tên phương án, nhìn ba bản: thấy ba hướng khác nhau, và chỉ ra được bản đơn giản nhất.
