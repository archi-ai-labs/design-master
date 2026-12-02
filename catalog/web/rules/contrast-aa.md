---
id: contrast-aa
name_vi: Chữ và điều khiển đủ tương phản (AA)
rule: "Chữ thường đạt tương phản ≥ 4.5:1 với nền, chữ lớn ≥ 3:1. Viền ô nhập, icon điều khiển và trạng thái đạt ≥ 3:1. Không dùng chữ xám nhạt cho thanh lịch."
short: "Chữ thường tương phản ≥ 4.5:1, chữ lớn ≥ 3:1; viền ô nhập, icon điều khiển, trạng thái ≥ 3:1; không dùng chữ xám nhạt."
group: color
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [input, button, list, badge]
interaction: static
related: [not-color-alone, mostly-neutral-color, example-placeholder, visible-focus]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 1.4.3 Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" }
  - { title: "WCAG 2.2 Understanding 1.4.11 Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" }
---
## Quy tắc
- Chữ thường (dưới 24px, hoặc dưới 18.5px nếu đậm): tương phản **≥ 4.5:1** với nền ngay sau nó.
- Chữ lớn (từ 24px, hoặc từ 18.5px đậm): **≥ 3:1**.
- Áp dụng cho cả chữ phụ, ngày giờ, placeholder "VD: …", chữ trong huy hiệu, chữ trên nút.
- Phần nhìn để nhận ra điều khiển (viền ô nhập, icon của nút chỉ có icon, vạch bật/tắt) và phần đồ hoạ cần để hiểu (đường biểu đồ): **≥ 3:1** với màu kề bên.
- Đo trên nền thật: chữ xám đạt trên nền trắng có thể trượt trên nền xám nhạt của trang.
- Màu trung tính vẫn dùng như cũ; chỉ chọn bậc xám đủ đậm.

## Vì sao
Chữ xám nhạt trông thanh lịch trên màn hình đẹp của người thiết kế, nhưng người mắt kém, màn rẻ hay đứng ngoài nắng sẽ không đọc được. Ngưỡng 4.5:1 là mức WCAG AA đặt ra để người thị lực kém vẫn đọc được. Viền ô nhập quá nhạt thì người dùng không thấy chỗ để gõ.

## Sai và đúng
**Sai:** Ô "Tìm bài" và danh sách bài, chữ phụ "Facebook · 9:00 thứ Hai" màu #b4b8c2 (1.99:1), placeholder và icon ✎ màu #c2c6ce (1.71:1), viền ô #eceef2 (1.16:1). Nhìn sạch nhưng gần như biến mất.
**Đúng:** Cùng bố cục. Chữ phụ, placeholder và icon ✎ màu #6b7180 (4.88:1), viền ô #868b97 (3.41:1), tiêu đề #16181d (17.76:1). Tất cả đo trên nền trắng.
**Tại sao khác:** Màn hình vẫn trung tính và nhẹ, nhưng mọi chữ đều đọc được và ô nhập có ranh giới rõ. Khác biệt chỉ là chọn bậc xám đậm hơn một nấc.

## Ngoại lệ
- Nút và ô đang bị vô hiệu (disabled) không cần đạt ngưỡng.
- Logo, tên thương hiệu, chữ thuần trang trí hoặc nằm trong ảnh có nhiều nội dung khác: không cần đạt.
- Đường kẻ chia dòng thuần trang trí không cần 3:1, miễn là thành phần vẫn nhận ra được nhờ thứ khác.
- Điều khiển để nguyên kiểu mặc định của trình duyệt (tác giả không chỉnh) không thuộc phạm vi 1.4.11.

## Cách kiểm
- Mở DevTools, chọn chữ phụ: bảng màu hiện tỉ lệ tương phản, phải ≥ 4.5 (chữ lớn ≥ 3).
- Làm tương tự với placeholder, chữ trong huy hiệu, chữ trên nút.
- Đo viền ô nhập và icon của nút chỉ có icon với nền kề bên: phải ≥ 3.
- Đổi nền sang màu thật của trang (thẻ trắng hay nền xám) rồi đo lại.
