---
id: local-formats
name_vi: "Số, ngày, đơn vị viết kiểu Việt Nam"
rule: "Viết 1.234.567, 05/12/2026, 19:30, 2.450.000 ₫; số và đơn vị không tách dòng. Việc trong 7 ngày ghi “2 giờ trước”, rê vào thấy giờ chính xác; lịch hẹn ghi đủ ngày giờ."
short: "Viết 1.234.567, 05/12/2026, 19:30, 2.450.000 ₫; số đi liền đơn vị; việc trong 7 ngày ghi “2 giờ trước”, kèm giờ đúng."
group: content
kind: content
parts: [vi-number-date-format, non-breaking-units, relative-time-with-exact]
status: approved
review_note: ""
---
## Vì sao
Con số viết lạ kiểu bắt người đọc dịch lại trong đầu, và dễ đọc nhầm nghìn với triệu.

## Sai và đúng
**Sai:** Học phí ghi "VND 2,450,000", dung lượng bị ngắt thành hai dòng, giờ sửa ghi "2026-12-03T07:30Z".
**Đúng:** Học phí ghi "2.450.000 ₫", "500 MB" nằm liền một dòng, giờ sửa ghi "2 giờ trước" và rê vào thấy 03/12/2026 14:30.
**Tại sao khác:** Đọc một lần là hiểu, không phải đổi đơn vị hay múi giờ.
