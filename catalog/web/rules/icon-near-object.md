---
id: icon-near-object
name_vi: Icon đặt cạnh hoặc trong đối tượng nó tác động
rule: "Chỉ dùng nút chỉ có icon khi vị trí cho thấy rõ nó tác động vào đâu. Icon lẻ không rõ đối tượng (vd. Copy trôi dưới tiêu đề) là sai: đặt nó cạnh/trong đối tượng, hoặc thêm chữ."
short: "Chỉ dùng nút chỉ có icon khi vị trí cho rõ nó tác động vào đâu; không thì đặt cạnh/trong đối tượng hoặc thêm chữ."
group: icons
kind: guideline
strength: must
origin: user
components: [button, card, input]
interaction: static
related: [icon-first, control-beside-target, copy-confirm]
status: approved
review_note: ""
sources: []
---
## Quy tắc
Nút chỉ có icon (sao chép, sửa, xoá, tải xuống) chỉ được dùng khi **nhìn vị trí là biết nó tác động vào đối tượng nào**:
- đặt **trong** đối tượng (góc trên phải của ô nội dung, cuối ô đường dẫn) hoặc **sát cạnh** nó trên cùng một hàng;
- `aria-label` nói rõ đối tượng: "Sao chép nội dung", "Sao chép đường dẫn", không chỉ "Sao chép".

Nếu không đặt được sát đối tượng, **thêm chữ** vào nút ("Sao chép nội dung"). Không để một icon lẻ đứng riêng dưới tiêu đề hay giữa hai khối.

## Vì sao
Icon chỉ nói được hành động ("sao chép"), không nói được đối tượng. Đối tượng phải đến từ vị trí. Một icon sao chép trôi dưới tiêu đề "Nội dung bài", phía trên cả chú thích lẫn đường dẫn, buộc người dùng đoán: chép đoạn văn, chép link, hay chép cả bài? Đoán sai thì dán ra thứ không mong muốn và phải làm lại. Khi icon nằm trong đúng ô, câu hỏi đó không còn.

## Sai và đúng
**Sai:** Dưới tiêu đề "Nội dung bài" có một icon sao chép đứng riêng, rồi tới ô chú thích và ô đường dẫn. Không biết bấm vào sẽ chép cái nào.
**Đúng:** Ô chú thích có icon sao chép ở góc trên phải ("Sao chép nội dung"), ô đường dẫn có icon sao chép ở cuối ô ("Sao chép đường dẫn").
**Tại sao khác:** Mỗi icon nằm trong đúng thứ nó chép, nên không phải đoán. Trình đọc màn hình cũng đọc ra đúng đối tượng.

## Ngoại lệ
- Hành động tác động lên cả trang hoặc cả danh sách (xuất tất cả, làm mới) đặt ở header của khối đó là đúng, vì đối tượng chính là cả khối.
- Thanh công cụ của trình soạn thảo: icon nằm trên vùng soạn thảo và tác động vào vùng chọn, đó là quy ước quen thuộc.

## Cách kiểm
- Với mỗi nút chỉ có icon, che mọi tooltip và hỏi: "nó tác động vào cái gì?". Câu trả lời phải đến từ vị trí.
- Không có icon nào đứng một mình giữa các khối hoặc dưới tiêu đề mà không thuộc về khối nào.
- `aria-label` của nút chỉ có icon có cả hành động lẫn đối tượng.
