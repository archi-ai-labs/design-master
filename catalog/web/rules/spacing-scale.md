---
id: spacing-scale
name_vi: Khoảng cách theo thang, gần nhau là liên quan
rule: "Mọi khoảng cách lấy từ một thang cố định (token), và dùng khoảng cách để nhóm: thứ liên quan đứng gần, nhóm khác nhau cách xa hơn hẳn. Nhãn luôn gần thứ nó gọi tên hơn mọi thứ khác."
short: "Mọi khoảng cách lấy từ thang token và dùng để nhóm: liên quan thì gần, khác nhóm xa hẳn; nhãn gần thứ nó gọi tên nhất."
group: layout
kind: guideline
strength: should
origin: proposed
components: [card, input, list, page]
interaction: static
related: [aligned-form-grid, equal-height-cards, limited-type-scale, control-beside-target, icon-near-object]
status: approved
review_note: ""
sources:
  - { title: "NN/g — Proximity Principle in Visual Design", url: "https://www.nngroup.com/articles/gestalt-proximity/" }
  - { title: "GOV.UK Design System — Spacing", url: "https://design-system.service.gov.uk/styles/spacing/" }
---
## Quy tắc
- Khai một **thang khoảng cách** thành token và chỉ dùng các bậc trong đó (vd. thang tĩnh của GOV.UK: 0, 5, 10, 15, 20, 25, 30, 40, 50, 60 px). Không đặt số lẻ tuỳ hứng như 7, 13, 18.
- Khoảng cách theo tầng, mỗi tầng một bậc rõ rệt lớn hơn tầng trong:
  - nhãn ↔ giá trị (hoặc nhãn ↔ ô nhập): nhỏ nhất;
  - giữa các trường trong một nhóm: lớn hơn;
  - giữa các nhóm, section: lớn nhất.
- Tiêu đề nhóm gần nội dung của nó hơn nội dung nhóm phía trên.
- Màn hẹp được giảm bậc (thang co giãn), nhưng giữ thứ tự các tầng.

## Vì sao
Mắt nhóm các thứ đứng gần nhau trước khi đọc chữ, nên khoảng cách sai làm người dùng ghép nhầm nhãn với giá trị của mục khác. NN/g mô tả đây là nguyên lý gần nhau (proximity) của Gestalt: thứ đứng gần được hiểu là cùng nhóm, thứ cách xa được hiểu là ít liên quan. Thang cố định giữ các tầng khác nhau đủ rõ và giống nhau ở mọi màn hình.

## Sai và đúng
**Sai:** Thẻ "Chi tiết bài đăng" dùng khoảng cách tuỳ hứng. Nhãn "Lịch" cách giá trị "Facebook" phía trên chỉ 8 px, nhưng cách các trường của nó 13 px; nhãn cách giá trị xa hơn hai cột cách nhau.
**Đúng:** Cùng nội dung, chỉ dùng ba bậc 5, 15, 30 px. Nhãn sát giá trị, hai cột cách rõ, hai nhóm cách xa hẳn.
**Tại sao khác:** Nhìn qua đã thấy hai nhóm, mỗi nhóm hai cặp nhãn–giá trị, trước khi đọc chữ nào. Không cần đường kẻ hay khung để phân nhóm.

## Ngoại lệ
- Căn chỉnh quang học (icon cần dịch 1–2 px cho cân) được lệch khỏi thang, ghi chú lý do trong code.
- Khoảng cách bên trong component có sẵn của thư viện: theo thư viện đó, miễn khoảng cách giữa các component vẫn theo thang.

## Cách kiểm
- Tìm trong CSS các giá trị `margin`, `padding`, `gap` bằng px: mọi số phải là token của thang.
- Chụp màn hình, làm mờ chữ: vẫn đếm đúng số nhóm và số trường mỗi nhóm.
- Đo khoảng cách nhãn → giá trị của nó và nhãn → mục phía trên: khoảng đầu phải nhỏ hơn.
