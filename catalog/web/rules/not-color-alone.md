---
id: not-color-alone
name_vi: Không dùng màu làm dấu hiệu duy nhất
rule: "Màu không được là dấu hiệu duy nhất. Trạng thái dùng icon màu, mỗi trạng thái một hình (✓, !, ◷, ✕), gọn như chấm màu; nghĩa của nó giải thích khi rê chuột/focus hoặc trong chú giải. Không bắt buộc nhãn chữ."
short: "Màu không là dấu hiệu duy nhất: mỗi trạng thái một icon khác hình (✓ ! ◷ ✕), nghĩa hiện khi rê/focus hay ở chú giải."
group: color
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [badge, list, input, chart]
interaction: hover
related: [contrast-aa, attention-is-warm, red-means-danger, required-mark-warm]
autoplay:
  - [hover, "[data-state=fail]"]
  - [wait, 1600]
  - [leave, "[data-state=fail]"]
  - [hover, "[data-state=wait]"]
  - [wait, 1300]
  - [leave, "[data-state=wait]"]
  - [wait, 400]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 1.4.1 Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" }
  - { title: "WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" }
---
## Quy tắc
- Trạng thái (đã đăng, chờ duyệt, lỗi) dùng **icon màu, mỗi trạng thái một hình**: ✓ xong, ◷ đang chờ, ! lỗi, ✕ huỷ. Icon cỡ bằng chấm màu, giữ dòng gọn.
- Nghĩa của icon có lời giải thích: tooltip khi rê chuột **và** khi focus bằng bàn phím, hoặc một dòng chú giải gọn. Màn cảm ứng không có rê chuột: dùng chú giải, hoặc chạm để mở giải thích.
- Không bắt buộc nhãn chữ cạnh icon. Có chỗ và nhãn ngắn thì thêm cũng được.
- Icon có `aria-label` nói trạng thái (và lý do nếu có), để trình đọc màn hình đọc được.
- Chấm màu trơn, các trạng thái chỉ khác nhau về màu: không đạt.
- Ô lỗi trong form: viền đỏ kèm icon và dòng nói lỗi gì, không chỉ đổi viền. Link giữa đoạn văn: có gạch chân. Biểu đồ nhiều chuỗi: khác nét, hoa văn hoặc nhãn trực tiếp.
- Màu vẫn giữ nghĩa theo các quy tắc màu (cam = chờ, đỏ = lỗi); quy tắc này chỉ yêu cầu thêm hình dạng khác nhau.

## Vì sao
Người phân biệt đỏ–xanh kém thấy chấm xanh và chấm đỏ gần như giống hệt, nên màu một mình không truyền được nghĩa. Icon khác hình giữ được sự gọn của chấm màu mà bỏ màu đi vẫn phân biệt được; đây là thông tin không chỉ dựa vào màu theo WCAG 1.4.1. Nhãn chữ thì dài ngắn không đều và chiếm chỗ, nên để phần giải thích hiện khi cần.

## Sai và đúng
**Sai:** Ba bài trong "Bài tuần này", trạng thái chỉ là một chấm tròn xanh, cam, đỏ ở cuối dòng. Rê chuột vào chấm cũng không có giải thích gì.
**Đúng:** Cùng ba bài, cùng cỡ và màu, nhưng mỗi chấm mang một hình: ✓, ◷, !. Rê chuột hoặc Tab vào icon hiện giải thích, ví dụ "Lỗi đăng: kênh YouTube mất kết nối".
**Tại sao khác:** Dòng vẫn gọn như chấm màu, nhưng bỏ màu đi vẫn phân biệt được trạng thái nhờ hình icon, và ai chưa hiểu icon thì có lời giải thích ngay tại chỗ.

## Ngoại lệ
- Khác biệt giữa link đã xem và chưa xem chỉ bằng màu được miễn.
- Link trong menu, thanh điều hướng, danh sách link: vị trí đã cho biết đó là link, không bắt buộc gạch chân.
- Màu chỉ để trang trí, không mang nghĩa (màu nhận diện của từng dự án): không cần icon.

## Cách kiểm
- Chụp màn hình rồi chuyển sang đen trắng (hoặc bật bộ lọc mù màu trong DevTools › Rendering): các trạng thái vẫn phân biệt được nhờ hình.
- Rê chuột vào từng icon trạng thái: có giải thích. Bấm Tab tới icon: giải thích cũng hiện, Esc tắt được.
- Đọc bằng trình đọc màn hình: icon đọc ra tên trạng thái, không im lặng.
- Gây một lỗi form: có icon và dòng chữ, không chỉ viền đỏ.
