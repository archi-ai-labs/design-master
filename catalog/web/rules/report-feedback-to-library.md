---
id: report-feedback-to-library
name_vi: "Góp ý ngược về thư viện sau mỗi lần bị sửa"
rule: "Người dùng sửa lại thứ làm theo quy tắc, nêu sở thích chưa có quy tắc, hoặc quy tắc mơ hồ, chọi nhau: vẫn làm theo lời họ, rồi ghi một góp ý bằng scripts/report.mjs và báo một dòng. Không chặn việc đang làm."
short: "Quy tắc bị người dùng sửa, thiếu, mơ hồ hay chọi nhau: làm theo họ, ghi góp ý bằng scripts/report.mjs, báo một dòng."
group: process
kind: process
strength: must
origin: user
quote: "Bổ sung thêm cơ chế góp ý tự phát triển cho tôi skill này phải được xây dựng buildup dần phải làm cơ chế nào đó để các bên có thể feedback về"
components: []
interaction: static
demo: false
related: [consult-before-changing, mock-options-on-reject]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Trước hết phân loại: lời sửa **chỉ đúng cho dự án này** (thương hiệu, khách hàng, "dự án này") thì ghi vào `DESIGN.md` của dự án, mục "Ngoại lệ so với thư viện" hoặc "Quyết định", không gửi về thư viện. Lời sửa cho **mọi dự án** mới gửi góp ý. Không rõ thì hỏi một câu.
- Ghi **một góp ý** về thư viện khi gặp một trong bốn tín hiệu, ở bất kỳ dự án nào đang dùng skill:
  - `change`: người dùng sửa lại hoặc chê thứ Claude làm theo một quy tắc ("nút Huỷ đừng để đỏ").
  - `new`: người dùng nêu một sở thích, một lối làm mà thư viện chưa có quy tắc nào.
  - `conflict`: hai quy tắc chọi nhau, hoặc quy tắc chọi DESIGN.md của dự án theo cách DESIGN.md không ghi ngoại lệ.
  - `unclear`: quy tắc mơ hồ, Claude phải đoán ý.
  - Trong chế độ tư vấn, người dùng bấm **Bỏ** kèm ghi chú trái với quy tắc: tính là `change`.
- Lệnh, chạy từ thư mục dự án, đường dẫn skill lấy từ dòng "Base directory" lúc skill được nạp:
  ```bash
  node <đường-dẫn-skill>/scripts/report.mjs add <<'EOF'
  {"kind":"change","target":"red-means-danger","quote":"nút Huỷ đừng để đỏ","context":"form đặt lịch, nút Huỷ dùng màu đỏ theo quy tắc","suggestion":"Huỷ thao tác không mất dữ liệu: nút phụ xám"}
  EOF
  ```
  `target` là id quy tắc hoặc hiệu ứng liên quan, không có thì `null`. `quote` là nguyên lời người dùng, không tóm tắt. `context` nói đang làm gì, ở đâu. `suggestion` là Claude nghĩ thư viện nên đổi gì.
- Mỗi tín hiệu một góp ý; người dùng nói lại cùng một ý trong cùng cuộc trò chuyện thì không ghi thêm.
- Ghi xong, báo **một dòng** ở cuối câu trả lời: "Đã ghi góp ý về thư viện: <tóm tắt>".
- Việc đang làm vẫn theo lời người dùng ngay, không chờ thư viện sửa. Script lỗi thì báo một dòng rồi làm tiếp.
- Người dùng **đọc rõ một quy tắc mới** cho thư viện ("thêm quy tắc: …"): không ghi góp ý mà viết thẳng file quy tắc nháp theo mục "Khi người dùng đưa quy tắc hoặc hiệu ứng mới" của SKILL.md.

## Vì sao
Mỗi lần người dùng sửa lại một màn hình là một lần quy tắc chưa đủ đúng. Nếu chỉ sửa màn hình đó, lần sau ở dự án khác Claude lại làm sai y như cũ và người dùng phải nói lại. Ghi về một chỗ chung thì người dùng thấy được quy tắc nào bị chê ở nhiều dự án, quyết sửa thư viện một lần, và skill tốt lên dần theo thời gian thay vì đứng yên.

## Sai và đúng
**Sai:** Ở dự án đặt lịch, người dùng nói "nút Huỷ đừng để đỏ". Claude đổi nút sang xám rồi thôi. Tuần sau ở dự án hoá đơn, Claude lại tô đỏ nút Huỷ, người dùng phải nói lại.
**Đúng:** Claude đổi nút sang xám, ghi góp ý `change` cho `red-means-danger` kèm nguyên lời người dùng, cuối câu trả lời báo "Đã ghi góp ý về thư viện: nút Huỷ không mất dữ liệu không nên đỏ". Người dùng mở tab Góp ý của gallery, thấy góp ý này, nhận xử lý; quy tắc được thêm ngoại lệ và mọi dự án sau đều làm đúng.
**Tại sao khác:** Lời sửa đi vào thư viện thay vì nằm chết trong một dự án.

## Ngoại lệ
- Sửa vì lỗi kỹ thuật, không liên quan quy tắc (sai chính tả, sai dữ liệu, lỗi build): không ghi.
- Dự án tự ghi ngoại lệ trong DESIGN.md và Claude làm đúng ngoại lệ đó: không phải tín hiệu, không ghi.

## Cách kiểm
- Trong cuộc trò chuyện, người dùng có sửa lại thứ làm theo quy tắc, nêu sở thích mới, hay Claude phải đoán ý một quy tắc không? Nếu có, đã chạy `report.mjs add` chưa?
- Góp ý có `quote` đúng nguyên lời và `target` đúng id không?
- Đã báo một dòng cho người dùng chưa?
