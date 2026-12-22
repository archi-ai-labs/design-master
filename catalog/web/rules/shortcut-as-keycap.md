---
id: shortcut-as-keycap
name_vi: Phím tắt vẽ thành phím, để ở dòng gợi ý
rule: "Phím tắt hiện dạng phím bàn phím: chữ trong ô bo góc có viền (<kbd>), không viết trơn kiểu “O: Tronscan”. Phím nằm ở dòng gợi ý và tooltip, không gắn lên nút hay chip; riêng màn duyệt hàng loạt bằng phím thì hiện ngay trên nút."
short: "Phím tắt vẽ thành keycap (<kbd>), ở dòng gợi ý và tooltip, không gắn lên nút (trừ màn duyệt hàng loạt bằng phím)."
group: controls
kind: guideline
strength: must
origin: user
quote: "k cần chữ o ở link nữa nhìn khó quá"
components: [button, popover]
interaction: static
related: [external-link-marked, recognizable-icons, tooltip-delay-group]
status: approved
review_note: ""
sources: []
---
## Quy tắc
- Phím tắt hiện thành **keycap**: chữ hoặc ký hiệu trong ô bo góc nhỏ, có viền, đáy dày hơn một chút, dùng thẻ `<kbd>`.
- Tổ hợp phím vẽ mỗi phím một ô: <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>T</kbd>.
- Keycap ở **dòng gợi ý phím tắt** (chân panel, chân trang) và **tooltip** của nút. Không gắn keycap lên chính nút hay chip, trừ màn duyệt hàng loạt (xem Ngoại lệ).
- Dòng gợi ý: keycap rồi tên việc, ngắn ("<kbd>O</kbd> Tronscan"). Không viết trơn "O: Tronscan".

## Vì sao
Ô có viền trông như phím thật nên người dùng hiểu ngay đó là phím để bấm, không phải chữ trang trí hay mã. Gắn thêm phím lên nút thì nút thành chật và khó đọc; phím tắt là việc của người dùng quen tay, họ tìm nó ở dòng gợi ý và tooltip.

## Sai và đúng
**Sai:** Chân panel ghi trơn "O: Tronscan · N: Nile · Esc: đóng". Hai nút mở web còn gắn chữ "O" và "N" ở đầu.
**Đúng:** Nút chỉ có tên và dấu mở web. Chân panel có <kbd>O</kbd> Tronscan, <kbd>N</kbd> Nile, <kbd>Esc</kbd> đóng, mỗi phím là một ô viền.
**Tại sao khác:** Nút gọn lại, còn phím tắt nhìn là biết bấm phím, và chỉ nằm một chỗ.

## Ngoại lệ
- **Màn duyệt hay xử lý hàng loạt**, nơi người dùng bấm phím lặp đi lặp lại cho từng mục: keycap hiện ngay trên nút của mục đang xử lý, sau tên việc ("Duyệt <kbd>D</kbd>"), và không cần dòng gợi ý lặp lại các phím đó. Link và nút ở màn khác vẫn không gắn phím.
- Menu lệnh (menu bar của app desktop, command palette) hiện phím tắt canh phải trong từng dòng theo cách của hệ điều hành; giữ cách đó.

## Cách kiểm
- Tìm chuỗi kiểu "X: " hay "(Ctrl+X)" viết trơn trong giao diện: thay bằng `<kbd>`.
- Xem từng nút và chip: không có keycap nào gắn trên nút, trừ nút xử lý mục ở màn duyệt hàng loạt.
- Mỗi phím tắt có ở dòng gợi ý, trong tooltip của nút tương ứng, hoặc trên nút ở màn duyệt hàng loạt.
