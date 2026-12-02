---
id: numbers-right-aligned
name_vi: Số trong bảng canh phải, chữ số đều
rule: "Cột số trong bảng canh phải, tiêu đề cột canh theo số, và dùng chữ số đều (font-variant-numeric: tabular-nums) để hàng đơn vị, hàng nghìn thẳng cột."
short: "Cột số trong bảng canh phải, tiêu đề cột canh theo số, dùng `font-variant-numeric: tabular-nums`."
group: data
kind: guideline
strength: should
origin: proposed
components: [list]
interaction: static
related: [vi-number-date-format, sticky-table-header, sort-state-visible, equal-height-cards, number-ticker]
status: approved
review_note: ""
sources:
  - { title: "GOV.UK Design System — Table: numbers in a table", url: "https://design-system.service.gov.uk/components/table/" }
  - { title: "MDN — font-variant-numeric (tabular-nums)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric" }
---
## Quy tắc
- Cột chứa số để so sánh (tiền, số lượng, phần trăm) **canh phải** trong ô.
- Tiêu đề của cột số cũng canh phải, để nhãn đứng ngay trên con số.
- Ô số dùng `font-variant-numeric: tabular-nums`: mọi chữ số rộng bằng nhau.
- Cùng một cột giữ cùng số chữ số thập phân và cùng đơn vị; đơn vị ghi ở tiêu đề cột ("Số tiền (₫)") thay vì lặp ở từng ô.
- Cột chữ (tên, kênh, trạng thái) vẫn canh trái.

## Vì sao
Canh phải đặt hàng đơn vị của mọi số thẳng một cột, nên mắt so độ lớn ngay bằng độ dài số mà không phải đọc từng chữ số. Canh trái làm số lớn và số nhỏ bắt đầu cùng một chỗ, 12.000.000 và 1.100.000 trông gần như nhau. Chữ số tỉ lệ (số 1 hẹp hơn số 8) làm các hàng nghìn lệch nhau dù đã canh phải.

## Sai và đúng
**Sai:** Bảng hoá đơn có cột "Số tiền" canh trái như cột chữ, kèm "₫" ở từng ô, chữ số tỉ lệ. Số tiền lớn nhất và nhỏ nhất bắt đầu cùng một mép.
**Đúng:** Cùng bảng, cột "Số tiền (₫)" canh phải cả tiêu đề lẫn ô, chữ số đều. Dấu chấm hàng nghìn xếp thành cột dọc.
**Tại sao khác:** Độ dài con số thành một thanh đo: liếc qua là thấy hoá đơn nào lớn gấp mấy lần, không cần đọc từng số.

## Ngoại lệ
- Số không dùng để so sánh độ lớn (mã hoá đơn, số điện thoại, mã bưu chính) là định danh: canh trái như chữ.
- Bảng chỉ có một cột số ngắn, ít hàng, đặt cạnh nhãn: canh nào cũng được, miễn nhất quán trong sản phẩm.

## Cách kiểm
- Mở bảng có cột tiền hoặc số lượng: các dấu phân cách hàng nghìn nằm thẳng một đường dọc.
- Tiêu đề cột số canh phải, đứng ngay trên các con số.
- Kiểm tra CSS của ô số có `tabular-nums` (hoặc font chỉ có chữ số đều).
- Cột mã, số điện thoại vẫn canh trái.
