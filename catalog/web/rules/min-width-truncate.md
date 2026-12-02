---
id: min-width-truncate
name_vi: Cột chữ trong flex/grid có min-width 0 để chữ dài co lại được
rule: "Phần tử con của flex hay grid chứa chữ dài (tên, đường dẫn, email) đặt min-width: 0, cột grid dùng minmax(0, 1fr), để chữ xuống dòng hay cắt được. Thiếu nó, chữ dài đẩy nút và cột bên cạnh ra khỏi khung."
short: "Con của flex/grid chứa chữ dài đặt `min-width: 0`, cột grid dùng `minmax(0, 1fr)`, để chữ dài không đẩy nút ra khung."
group: layout
kind: guideline
strength: should
origin: proposed
components: [list, card]
interaction: static
related: [truncate-with-full-text, reflow-320, resilient-content-length, equal-height-cards]
status: approved
review_note: ""
verified_at: 2026-12-01
sources:
  - { title: "Vercel Web Interface Guidelines (commit 434b7f9)", url: "https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md" }
  - { title: "MDN — min-width (giá trị auto của flex item và grid item)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/min-width" }
---
## Quy tắc
- Trong hàng flex, phần tử co giãn chứa chữ (`flex: 1`) luôn kèm `min-width: 0`. Cột flex dọc thì cùng lý với `min-height: 0` khi cần cuộn bên trong.
- Trong grid, cột chứa chữ dài dùng `minmax(0, 1fr)` thay cho `1fr`, hoặc đặt `min-width: 0` trên ô.
- Đặt ở **mọi tầng** flex/grid lồng nhau từ khung ngoài tới chữ; thiếu một tầng là chữ vẫn đẩy được bố cục.
- `min-width: 0` chỉ cho phép co. Chữ co ra sao vẫn theo các quy tắc sẵn có: xuống tối đa 2 dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; chuỗi không có khoảng trắng (đường dẫn, email, mã) ngắt bằng `overflow-wrap` theo `reflow-320`.
- Nút, icon, số liệu bên cạnh đặt `flex: none` để giữ nguyên kích thước.

## Vì sao
Thiếu `min-width: 0`, một đường dẫn hay cái tên dài là đủ đẩy nút bên cạnh ra khỏi thẻ, và lỗi chỉ lộ ra với dữ liệu thật. MDN ghi rằng với flex item và grid item, giá trị mặc định `auto` của `min-width` thường bằng cỡ `min-content` của nội dung, tức không co nhỏ hơn chuỗi dài nhất không ngắt được. Vì vậy `text-overflow: ellipsis` trên một dòng hay `overflow-wrap: break-word` đặt bên trong không có tác dụng tới khi phần tử được phép co về 0.

## Sai và đúng
**Sai:** Thẻ "Link sự kiện Black Friday" có hai dòng Facebook và Zalo: logo, cột chữ gồm tên kênh và đường dẫn, nút ⧉ sao chép. Đường dẫn Facebook dài không có chỗ ngắt nên cột chữ không co, đẩy nút sao chép ra ngoài mép thẻ, mất hẳn khỏi khung nhìn.
**Đúng:** Cùng thẻ, cùng CSS ngắt chữ, chỉ thêm `min-width: 0` cho cột chữ. Đường dẫn xuống dòng trong cột của nó, nút sao chép đứng yên ở mép phải trên cả hai dòng.
**Tại sao khác:** Cột chữ được phép co về nhỏ hơn chuỗi dài nhất, nên phần ngắt dòng bên trong mới có chỗ chạy. Bố cục giữ nguyên dù dữ liệu dài tới đâu.

## Ngoại lệ
- Phần tử là khung cuộn (`overflow: auto` hay `hidden`): mức tối thiểu tự động đã là 0 theo MDN, không cần thêm.
- Phần tử không được phép co (nút, icon, ô số): đặt `flex: none`, không đặt `min-width: 0`.

## Cách kiểm
- Thay dữ liệu bằng chuỗi dài không có khoảng trắng (đường dẫn, email dài) và tên rất dài.
- Thu hẹp khung tới 320 px: nút và cột bên cạnh vẫn nằm trong thẻ, không có thanh cuộn ngang.
- DevTools → chọn phần tử co giãn chứa chữ: `min-width` đã tính là `0px`, không phải `auto`.
- Lưới: `grid-template-columns` dùng `minmax(0, 1fr)` cho cột chữ.
