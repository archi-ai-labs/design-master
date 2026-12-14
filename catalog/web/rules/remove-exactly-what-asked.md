---
id: remove-exactly-what-asked
name_vi: Được bảo bỏ thứ gì thì bỏ hết đúng thứ đó
rule: "Được bảo bỏ một thứ thì tìm mọi chỗ nó xuất hiện và gỡ hết đúng thứ đó, giữ phần bên cạnh. Có hai thứ tên gần giống thì hỏi bỏ cái nào trước khi làm."
short: "Được bảo bỏ thứ gì: gỡ hết mọi chỗ của đúng thứ đó, giữ phần bên cạnh; hai thứ tên gần giống thì hỏi trước."
group: process
kind: process
strength: must
origin: user
quote: "Tôi đã boả bỏ học cùng con sao vẫn còn nhỉ / Tôi boả bỏ học cùng con chứ có bảo bỏ phần học ở trên avâtr đâu"
components: []
interaction: static
demo: false
related: [same-content-same-look, mock-options-on-reject, consult-before-changing]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Được bảo bỏ một thứ (một mục menu, một phần trang, một chữ, một tính năng): **tìm mọi chỗ nó xuất hiện** trước khi sửa: các trang, menu, chân trang, nội dung mẫu, ảnh, video, DESIGN.md.
- Gỡ **hết** những chỗ đó trong cùng một lần, rồi báo đã gỡ ở những đâu.
- **Chỉ gỡ đúng thứ được nhắc.** Phần nằm cạnh, phần dùng chung khung, phần có tên gần giống thì giữ nguyên.
- Có hai thứ tên gần giống, hay không rõ lời nói chỉ cái nào ("bỏ học cùng con" mà có cả mục menu "Học cùng con" lẫn dòng "học" trên avatar): **hỏi một câu** nói rõ bỏ cái nào, giữ cái nào, rồi mới làm.

## Vì sao
Gỡ sót một chỗ thì người dùng phải nói lại lần hai. Gỡ quá tay một phần bên cạnh thì họ phải nói lần ba để lấy lại. Cả hai lỗi đều làm người dùng mất niềm tin vào lần sửa tiếp theo. Tìm hết trước khi gỡ và hỏi khi tên gần giống thì chỉ cần nói một lần.

## Sai và đúng
**Sai:** Người dùng bảo "bỏ học cùng con". Agent gỡ mục trên menu nhưng còn sót phần ở trang chủ. Bị nhắc, agent gỡ tiếp và gỡ luôn dòng "học" trên avatar vì tên gần giống.
**Đúng:** Agent tìm "học cùng con" trong cả dự án, thấy mục menu, phần ở trang chủ và một dòng ở chân trang, gỡ cả ba và liệt kê lại. Dòng "học" trên avatar khác thứ được nhắc nên agent hỏi trước, rồi giữ nguyên theo câu trả lời.
**Tại sao khác:** Người dùng nói một lần là xong, không phải nhắc chỗ sót hay đòi lại phần bị gỡ nhầm.

## Ngoại lệ
- Người dùng chỉ rõ một chỗ ("bỏ nút này ở trang giá thôi"): chỉ gỡ ở chỗ đó.

## Cách kiểm
- Sau khi gỡ: tìm lại tên của thứ đó trong code và nội dung, không còn chỗ nào (trừ chỗ người dùng bảo giữ).
- So ảnh trước và sau ở các trang có thứ đó: phần bên cạnh còn nguyên.
- Câu báo xong liệt kê từng chỗ đã gỡ.
