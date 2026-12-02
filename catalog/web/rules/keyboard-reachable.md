---
id: keyboard-reachable
name_vi: Làm được mọi thứ bằng bàn phím, đúng thứ tự
rule: "Mọi chức năng dùng được bằng bàn phím. Thứ có thể bấm là <button> hoặc <a href>, không phải <div onClick>. Thứ tự Tab theo thứ tự đọc; không dùng tabindex dương."
short: "Mọi chức năng dùng được bằng phím: bấm được là `<button>`/`<a href>`, không `<div onClick>`; không tabindex dương."
group: controls
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [button, list, modal, popover, navigation]
interaction: static
related: [visible-focus, link-vs-button, custom-dropdown, confirm-delete-and-edit, drag-reorder, carousel-snap-drag, gesture-has-alternative]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.1.1 Keyboard", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html" }
  - { title: "WCAG 2.2 Understanding 2.4.3 Focus Order", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" }
---
## Quy tắc
- Thứ bấm được dùng phần tử gốc: `<button>` cho hành động, `<a href>` cho điều hướng. Không gắn `onClick` lên `<div>`, `<span>`, `<li>`, `<tr>`.
- Bắt buộc phải dùng phần tử khác (widget tự vẽ): thêm vai trò ARIA, `tabindex="0"` và xử lý phím như mẫu WAI-ARIA tương ứng.
- Không dùng `tabindex` dương (1, 2, 3…). Thứ tự Tab đi theo thứ tự trong DOM; sắp DOM theo thứ tự đọc.
- Dialog, menu, dropdown mở ra phải nằm ngay sau nút mở nó trong thứ tự Tab, hoặc nhận focus khi mở. Đóng lại thì focus về nút đã mở.
- Thao tác kéo–thả, vuốt, rê chuột phải có cách làm tương đương bằng phím (nút ↑↓, menu "Chuyển tới…").

## Vì sao
Người không dùng được chuột (người dùng trình đọc màn hình, người bị run tay, người quen phím) chỉ làm được những gì Tab tới được. Một `<div onClick>` trông như nút nhưng với họ là không tồn tại. Thứ tự Tab nhảy lung tung làm họ mất dấu đang ở đâu trên trang.

## Sai và đúng
**Sai:** "Lịch đăng tuần này" có nút "+ Tạo bài" và tiêu đề hai bài làm bằng `<div>`/`<span>` có `onClick`: Tab không tới (⊘). Hai nút ✎ có `tabIndex` dương, nên Tab vào ✎ của bài thứ hai trước bài thứ nhất.
**Đúng:** Cùng màn hình. "+ Tạo bài" là `<button>`, tiêu đề bài là `<a href>`, ✎ là `<button>` không có `tabIndex`. Tab đi 1 → 5 đúng thứ tự đọc.
**Tại sao khác:** Nhìn hai bản gần giống hệt nhau; khác biệt chỉ lộ ra khi cất chuột đi. Phần tử gốc cho sẵn Tab, Enter, Space và vai trò đúng mà không cần viết thêm.

## Ngoại lệ
- Thao tác mà đường đi của tay chính là dữ liệu (vẽ tay, ký tên) được miễn. Kéo để sắp xếp hay thả vào ô thì không được miễn.
- Phần tử bị vô hiệu không cần nhận focus.

## Cách kiểm
- Cất chuột. Bấm vào thanh địa chỉ rồi nhấn Tab qua hết trang.
- Mỗi thứ bấm được bằng chuột đều Tab tới được và chạy bằng Enter (nút thì cả Space).
- Thứ tự Tab theo thứ tự đọc: trên xuống, trái sang phải, không nhảy cóc.
- Mở dialog bằng phím: focus vào trong dialog; Esc đóng; focus quay về nút đã mở.
- Tìm `tabIndex={1`, `tabindex="2"`… và `onClick` trên `div`/`span`: phải không còn.
