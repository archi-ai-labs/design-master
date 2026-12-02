---
id: consult-before-changing
name_vi: "Chế độ tư vấn: khảo sát trước, người dùng duyệt rồi mới sửa"
rule: "Mặc định làm luôn. Gọi /dm-web review, nói tư vấn hoặc khảo sát, hoặc DESIGN.md đặt Chế độ mặc định: tư vấn thì chưa sửa code: làm trang HTML đặt hiện tại cạnh đề xuất, người dùng duyệt từng mục, chỉ sửa mục được duyệt."
short: "Mặc định làm luôn; /dm-web review, “tư vấn”, “khảo sát” hay DESIGN.md đặt tư vấn: chưa sửa code, chỉ sửa mục được duyệt."
group: process
kind: process
strength: must
origin: user
quote: "tôi cần thêm chế độ khảo sát tư vấn thay vì auto như mặc định để kiểm tra chắc chắn cách bạn thay đổi thế nào output là một trang html những điểm đang chưa được của website cũ và dự kiến sửa đổi bên cạnh để user duyệt. Thay vì bạn tự ý quyết định hết."
components: []
interaction: static
demo: false
related: [mock-options-on-reject]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Mặc định là **làm luôn**: sửa thẳng theo quy tắc, xong liệt kê những gì đã đổi kèm id quy tắc.
- **Chế độ tư vấn** khi: người dùng gọi `/dm-web review <việc>`; hoặc nói "tư vấn", "khảo sát", "review"; hoặc `DESIGN.md` của dự án có dòng `Chế độ mặc định: tư vấn`. Trong chế độ này chưa đụng vào code. Người dùng nói "làm luôn", "sửa luôn" thì quay về làm luôn dù DESIGN.md đặt tư vấn.
- Tư vấn: đi qua các màn hình trong phạm vi, so với từng quy tắc đã mở; mỗi điểm chưa ổn thành một mục, kể cả lỗi rõ ràng.
- Kết quả là **một trang HTML** dựng từ `references/templates/consult-report.html`: mỗi mục có chỗ nằm (trang, file:dòng), quy tắc bị lệch (id + câu quy tắc), **hiện tại** và **đề xuất** đặt cạnh nhau (ảnh chụp hoặc bản dựng nhỏ), mức bắt buộc/nên, công sửa.
- Người dùng chọn Duyệt, Bỏ hoặc Cần bàn cho từng mục rồi bấm "Chép kết quả" gửi lại. Chỉ sửa các mục được duyệt; mục Cần bàn thì mock 2–3 phương án (mock-options-on-reject).
- Chạy tư vấn thì câu trả lời đầu nói rõ vì sao (vd. "Tư vấn, vì DESIGN.md đặt mặc định tư vấn").

## Vì sao
Khi người dùng chọn tư vấn, họ cần thấy trước Claude định đổi gì và vì sao, để không bị đổi những thứ họ không muốn đổi. Tự sửa hết một lượt rồi báo lại thì người dùng phải lần ngược từng thay đổi để biết cái nào nên giữ, và thay đổi sai đã nằm trong code. Một trang so sánh hiện tại với đề xuất cho phép duyệt bằng mắt, từng mục, trong một lần.

## Sai và đúng
**Sai:** Người dùng gọi `/dm-web review trang cài đặt`. Claude vẫn sửa luôn 14 chỗ trong 6 file rồi báo "đã xong, đổi màu nút, gom bộ lọc, đổi font…". Người dùng không muốn đổi font, nhưng phải tự tìm xem font bị đổi ở đâu để trả lại.
**Đúng:** Claude chụp trang cài đặt, đối chiếu quy tắc, và gửi một trang HTML 14 mục; mỗi mục có ảnh hiện tại bên trái, bản đề xuất bên phải, kèm quy tắc liên quan. Người dùng duyệt 11 mục, bỏ mục đổi font, đánh Cần bàn cho bộ lọc. Claude sửa 11 mục và gửi 3 phương án cho bộ lọc.
**Tại sao khác:** Người dùng quyết từng thay đổi trước khi nó vào code, thay vì phải gỡ ra sau.

## Ngoại lệ
- Không có tham số `review`, không có từ khoá, DESIGN.md không đặt tư vấn: làm luôn.
- Đang tư vấn mà người dùng chỉ đúng một thay đổi cụ thể ("đổi nút này sang xám"): làm đúng thay đổi đó, không cần thêm mục khảo sát.

## Cách kiểm
- Đã xét tham số, lời người dùng và DESIGN.md trước khi chọn chế độ chưa?
- Chế độ tư vấn: đã gửi trang khảo sát HTML và dừng chờ người dùng trước khi sửa code chưa?
- Mỗi mục trong trang có đủ: chỗ nằm, quy tắc, hiện tại, đề xuất.
- Sau khi người dùng gửi kết quả: chỉ những mục Duyệt được sửa; mục Bỏ không bị đụng tới.
