---
id: estimate-shows-method
name_vi: Số ước tính có một cách tính, mở ra xem được
rule: "Con số ước tính (tuổi thọ, thời gian còn lại, dự báo) dùng một cách tính duy nhất ở mọi chỗ hiện nó, và có lối mở “Cách tính” liệt kê từng bước với số thật, để người đọc tính lại ra đúng kết quả."
short: "Số ước tính: một cách tính ở mọi chỗ; có lối mở “Cách tính” ghi từng bước với số thật, tính lại ra đúng kết quả."
group: data
kind: guideline
strength: must
origin: user
quote: "Ghi rõ cách tính nếu user muốn tìm hiểu"
components: [card, chart, popover]
interaction: tap
autoplay:
  - [wait, 900]
  - [click, "text=Chi tiết"]
  - [click, "text=Cách tính"]
  - [wait, 3200]
  - [click, "text=Chi tiết"]
  - [click, "text=Cách tính"]
  - [wait, 700]
related: [quiet-until-asked, no-fake-numbers, plain-words]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Một con số ước tính chỉ có **một cách tính**: thẻ, Chi tiết, biểu đồ, thông báo đều lấy từ cùng một kết quả, không tính lại bằng giả định khác.
- Có lối mở **"Cách tính"** cạnh con số hoặc trong Chi tiết. Không in sẵn cách tính ra màn hình (`quiet-until-asked`).
- "Cách tính" liệt kê **từng bước với số thật** của người dùng, từ số đo được tới kết quả, và nói rõ giả định ("nếu vẫn dùng máy như hiện nay").
- Bước trung gian dùng đơn vị đủ nhỏ, **không làm tròn thô**: ghi "29,5 ngày mòn 1%", không ghi "1 tháng mòn 1%".
- Số ước tính có dấu **≈** hoặc chữ "khoảng" để phân biệt với số đo được.

## Vì sao
Hai con số nói về cùng một thứ mà không khớp nhau thì người dùng không tin con số nào. Số ước tính lại không kiểm được bằng mắt, nên ai muốn hiểu cần thấy nó từ đâu ra và tự tính lại được.

## Sai và đúng
**Sai:** Thẻ SSD ghi "≈ 7,4 năm". Bấm Chi tiết lại thấy "1 tháng mòn 1%" và "Còn dùng được khoảng 5 năm", không nói tính thế nào.
**Đúng:** Cùng thẻ, cùng số "≈ 7,4 năm". Bấm Cách tính ra bốn bước: đã dùng 236 ngày và mòn 8%; 236 ÷ 8 = 29,5 ngày mòn 1%; còn 92% × 29,5 = 2.714 ngày; 2.714 ÷ 365 ≈ 7,4 năm.
**Tại sao khác:** Bước cuối ra đúng con số trên thẻ, nên người dùng hiểu và tin nó; bản sai đưa ra hai kết quả khác nhau cho cùng một ổ đĩa.

## Ngoại lệ
- Ước tính thoáng qua, sai cũng không ảnh hưởng quyết định nào (vd. "còn khoảng 2 phút" khi tải file): không cần lối mở "Cách tính", nhưng vẫn chỉ hiện một con số.
- Kết quả từ mô hình không viết được thành phép tính: "Cách tính" nêu dữ liệu đầu vào, khoảng thời gian và giả định thay cho từng bước.

## Cách kiểm
- Tìm mọi chỗ hiện cùng một số ước tính (thẻ, Chi tiết, thông báo): các số khớp nhau và lấy từ cùng một hàm tính.
- Mở "Cách tính", bấm máy tính theo từng bước: ra đúng con số đang hiện.
- Bước trung gian không bị làm tròn tới mức kết quả lệch đi.
- Số ước tính có "≈" hoặc "khoảng", và giả định được nói rõ.
