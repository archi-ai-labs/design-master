---
id: design-scales
name_vi: "Số đo lấy từ thang có sẵn"
rule: "Khoảng cách, cỡ chữ, bo góc và thứ tự lớp đều lấy từ thang khai sẵn. Không viết số lẻ hay z-index 9999. Một thẻ dùng tối đa 3 cỡ chữ; khối bên trong bo nhỏ hơn hoặc bằng khung ngoài. Chưa có thang chữ thì dùng thang mặc định (app 13, trang công khai 15)."
short: "Số đo lấy từ thang khai sẵn, không số lẻ, không z-index 9999; thẻ ≤ 3 cỡ chữ; chưa có thang chữ thì app 13, trang 15."
group: layout
kind: guideline
parts: [spacing-scale, limited-type-scale, radius-scale, z-index-scale, default-type-scale]
status: approved
review_note: ""
---
## Vì sao
Số đo chọn tuỳ hứng làm mỗi màn hình lệch nhau một chút, cộng lại thì cả sản phẩm trông ẩu.

## Sai và đúng
**Sai:** Thẻ hoá đơn có năm cỡ chữ, khoảng cách mỗi chỗ một kiểu, bo tròn 28 px. Menu thả xuống bị thanh đầu trang che mất.
**Đúng:** Thẻ có hai cỡ chữ, khoảng cách đều, bo 12 px và nút bo 8 px. Menu nằm trên thanh đầu trang.
**Tại sao khác:** Không ai phải nhớ số: chọn một bậc trong thang là mọi màn hình khớp nhau.
