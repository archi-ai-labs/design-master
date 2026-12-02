---
id: sort-state-visible
name_vi: Cột đang sắp xếp có mũi tên chỉ chiều
rule: "Cột đang sắp xếp hiện mũi tên chỉ chiều (▲ tăng, ▼ giảm) ngay trong tiêu đề, và báo cho trình đọc màn hình bằng aria-sort trên đúng một th. Tiêu đề sắp xếp được là một button."
short: "Cột đang sắp xếp hiện ▲/▼ trong tiêu đề và `aria-sort` trên đúng một th; tiêu đề sắp xếp được là một `<button>`."
group: data
kind: pattern
strength: should
origin: proposed
components: [list, button]
interaction: tap
related: [sticky-table-header, numbers-right-aligned, selected-is-neutral, recognizable-icons, keyboard-reachable]
autoplay:
  - [wait, 500]
  - [click, "th:nth-child(2) button"]
  - [wait, 1200]
  - [click, "th:nth-child(1) button"]
  - [wait, 1200]
  - [click, "th:nth-child(1) button"]
  - [wait, 1200]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Sortable Table Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/" }
---
## Quy tắc
- Tiêu đề của cột sắp xếp được bọc chữ trong `<button>`, nút phủ cả ô, để bấm và Tab tới được.
- Cột đang sắp xếp có **mũi tên chỉ chiều** cạnh nhãn: ▲ tăng dần, ▼ giảm dần. Mũi tên `aria-hidden="true"`, không thành một phần tên nút.
- `aria-sort="ascending"` hoặc `"descending"` đặt trên **đúng một** `th`: cột đang sắp xếp. Đổi cột thì gỡ khỏi cột cũ.
- Cột sắp xếp được nhưng chưa chọn có dấu khác hình hẳn (vd. ↕ mờ), không chỉ khác màu hay cỡ. Cột không sắp xếp được thì không có dấu.
- Nhấn cột đang sắp xếp bằng màu trung tính (chữ đậm hơn), không tô màu accent (xem `selected-is-neutral`).

## Vì sao
Không có mũi tên thì người dùng không biết bảng đang xếp theo gì, và đọc nhầm "mới nhất ở trên" thành "cũ nhất ở trên". Mẫu bảng sắp xếp của WAI-ARIA dùng ký tự ▲ ▼ vì chúng vẫn hiện khi bật chế độ tương phản cao, và dùng `aria-sort` để trình đọc màn hình đọc được chiều sắp xếp. Bấm tiêu đề mà không có gì đổi ở tiêu đề thì người dùng không chắc lần bấm đã có tác dụng.

## Sai và đúng
**Sai:** Bảng lịch đăng: bấm tiêu đề thì thứ tự hàng đổi, nhưng hai tiêu đề trông y như nhau. Không có dấu nào cho biết cột nào đang xếp, tăng hay giảm.
**Đúng:** Cùng bảng. Cột đang xếp có ▲ hoặc ▼ và chữ đậm hơn; cột còn lại có ↕ mờ. `th` đang xếp mang `aria-sort`, nhãn là nút bấm được bằng bàn phím.
**Tại sao khác:** Nhìn tiêu đề là biết thứ tự hàng, không phải đoán từ dữ liệu. Trình đọc màn hình đọc "Ngày, giảm dần" thay vì chỉ "Ngày".

## Ngoại lệ
- Danh sách có thứ tự cố định do người dùng kéo thả: không sắp xếp theo cột, không cần mũi tên.
- Sắp xếp chọn từ một dropdown ngoài bảng (vd. thẻ, không phải bảng): ghi chiều ngay trong nhãn dropdown ("Mới nhất trước").

## Cách kiểm
- Mở bảng, bấm một tiêu đề: mũi tên hiện ở đúng cột đó; bấm lại, mũi tên đổi chiều.
- Tab tới tiêu đề và nhấn Enter: bảng sắp xếp như khi bấm chuột.
- Kiểm tra DOM: chỉ một `th` có `aria-sort`, giá trị khớp với mũi tên.
- Bật chế độ tương phản cao: mũi tên vẫn nhìn thấy.
