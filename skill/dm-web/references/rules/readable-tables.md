<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# readable-tables — Bảng số liệu dễ đọc
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · nên

> Cột số canh phải, chữ số rộng đều. Bảng dài thì tiêu đề cột đứng yên khi cuộn. Cột đang sắp xếp có mũi tên chỉ chiều.

- **Liên quan:** `vi-number-date-format`, `equal-height-cards`, `number-ticker`, `reflow-320`, `selected-is-neutral`, `recognizable-icons`, `keyboard-reachable`


- **Code và lý do từng phần:** `references/rules/numbers-right-aligned.md` (nên), `references/rules/sticky-table-header.md` (nên), `references/rules/sort-state-visible.md` (nên)

## Quy tắc
**1. Số trong bảng canh phải, chữ số đều** (nên)

- Cột chứa số để so sánh (tiền, số lượng, phần trăm) **canh phải** trong ô.
- Tiêu đề của cột số cũng canh phải, để nhãn đứng ngay trên con số.
- Ô số dùng `font-variant-numeric: tabular-nums`: mọi chữ số rộng bằng nhau.
- Cùng một cột giữ cùng số chữ số thập phân và cùng đơn vị; đơn vị ghi ở tiêu đề cột ("Số tiền (₫)") thay vì lặp ở từng ô.
- Cột chữ (tên, kênh, trạng thái) vẫn canh trái.

**2. Bảng dài giữ dòng tiêu đề khi cuộn** (nên)

- Bảng có thể dài hơn màn hình thì dòng tiêu đề cột **dính ở mép trên** vùng cuộn khi cuộn xuống.
- Dùng `position: sticky; top: 0` trên `th` (hoặc `thead`), kèm **nền đặc** và đường kẻ dưới để hàng dữ liệu không lộ qua.
- Bảng rộng hơn màn hình, có cột đầu là tên hàng: cố định cả cột đầu (`left: 0`).
- Tiêu đề vẫn là `th scope="col"` thật trong `thead`, không phải một hàng `div` giả đặt ngoài bảng.
- Đặt `top` bằng chiều cao của thanh đầu trang nếu thanh đó cũng dính, để tiêu đề không bị che.

**3. Cột đang sắp xếp có mũi tên chỉ chiều** (nên)

- Tiêu đề của cột sắp xếp được bọc chữ trong `<button>`, nút phủ cả ô, để bấm và Tab tới được.
- Cột đang sắp xếp có **mũi tên chỉ chiều** cạnh nhãn: ▲ tăng dần, ▼ giảm dần. Mũi tên `aria-hidden="true"`, không thành một phần tên nút.
- `aria-sort="ascending"` hoặc `"descending"` đặt trên **đúng một** `th`: cột đang sắp xếp. Đổi cột thì gỡ khỏi cột cũ.
- Cột sắp xếp được nhưng chưa chọn có dấu khác hình hẳn (vd. ↕ mờ), không chỉ khác màu hay cỡ. Cột không sắp xếp được thì không có dấu.
- Nhấn cột đang sắp xếp bằng màu trung tính (chữ đậm hơn), không tô màu accent (xem `selected-is-neutral`).

## Vì sao
Người ta đọc bảng để so sánh, nên con số phải thẳng hàng và cột phải luôn có tên.

## Sai và đúng
**Sai:** Cuộn xuống là mất tiêu đề cột. Số canh trái nên 980.000 trông dài bằng 1.250.000.
**Đúng:** Tiêu đề cột ở lại, cột chi phí có mũi tên giảm dần, số canh phải nên so được ngay.
**Tại sao khác:** Mắt so độ dài con số thay vì phải đọc từng chữ số.

## Ngoại lệ
**1. Số trong bảng canh phải, chữ số đều** (nên)

- Số không dùng để so sánh độ lớn (mã hoá đơn, số điện thoại, mã bưu chính) là định danh: canh trái như chữ.
- Bảng chỉ có một cột số ngắn, ít hàng, đặt cạnh nhãn: canh nào cũng được, miễn nhất quán trong sản phẩm.

**2. Bảng dài giữ dòng tiêu đề khi cuộn** (nên)

- Bảng ngắn, luôn nằm trọn trong một màn hình: không cần.
- Không dính tiêu đề vào một vùng cuộn lồng trong trang đã cuộn, nếu làm vậy tạo ra hai thanh cuộn chồng nhau; ưu tiên dính theo cuộn của trang.

**3. Cột đang sắp xếp có mũi tên chỉ chiều** (nên)

- Danh sách có thứ tự cố định do người dùng kéo thả: không sắp xếp theo cột, không cần mũi tên.
- Sắp xếp chọn từ một dropdown ngoài bảng (vd. thẻ, không phải bảng): ghi chiều ngay trong nhãn dropdown ("Mới nhất trước").

## Cách kiểm
**1. Số trong bảng canh phải, chữ số đều** (nên)

- Mở bảng có cột tiền hoặc số lượng: các dấu phân cách hàng nghìn nằm thẳng một đường dọc.
- Tiêu đề cột số canh phải, đứng ngay trên các con số.
- Kiểm tra CSS của ô số có `tabular-nums` (hoặc font chỉ có chữ số đều).
- Cột mã, số điện thoại vẫn canh trái.

**2. Bảng dài giữ dòng tiêu đề khi cuộn** (nên)

- Mở bảng dài nhất, cuộn xuống giữa bảng: dòng tiêu đề vẫn hiện ở mép trên.
- Nhìn dưới dòng tiêu đề khi đang cuộn: không thấy chữ của hàng dữ liệu lộ qua.
- Có thanh đầu trang dính: tiêu đề bảng nằm ngay dưới, không bị che.
- Kiểm tra HTML: tiêu đề là `th` trong `thead`, không phải hàng giả.

**3. Cột đang sắp xếp có mũi tên chỉ chiều** (nên)

- Mở bảng, bấm một tiêu đề: mũi tên hiện ở đúng cột đó; bấm lại, mũi tên đổi chiều.
- Tab tới tiêu đề và nhấn Enter: bảng sắp xếp như khi bấm chuột.
- Kiểm tra DOM: chỉ một `th` có `aria-sort`, giá trị khớp với mũi tên.
- Bật chế độ tương phản cao: mũi tên vẫn nhìn thấy.

Nguồn: [GOV.UK Design System — Table: numbers in a table](https://design-system.service.gov.uk/components/table/) · [MDN — font-variant-numeric (tabular-nums)](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric) · [NN/g — Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/) · [WAI-ARIA APG — Sortable Table Example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
