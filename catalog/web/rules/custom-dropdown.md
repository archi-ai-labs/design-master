---
id: custom-dropdown
name_vi: Dropdown tự vẽ, không dùng select gốc
rule: "Không dùng <select> gốc của trình duyệt. Dùng dropdown tự vẽ theo mẫu combobox + listbox, đủ bàn phím và trình đọc màn hình, gửi giá trị qua input ẩn."
short: "Không dùng `<select>` gốc; dropdown tự vẽ (combobox + listbox), đủ bàn phím, trình đọc màn hình, giá trị qua input ẩn."
group: controls
kind: pattern
strength: must
origin: user
components: [popover, input]
interaction: tap
related: [compact-filter-bar, aligned-form-grid, popover-origin-scale]
autoplay:
  - [click, "[role=combobox]"]
  - [wait, 1100]
  - [click, "[role=option]:nth-child(2)"]
  - [wait, 1300]
  - [click, "[role=combobox]"]
  - [wait, 900]
  - [click, "[role=option]:nth-child(1)"]
  - [wait, 1100]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Select-only combobox", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/" }
  - { title: "WAI-ARIA APG — Listbox pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" }
---
## Quy tắc
Mọi lựa chọn một-trong-nhiều dùng dropdown tự vẽ:
- **Vai trò:** nút có `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`; danh sách `role="listbox"`, mỗi mục `role="option"` + `aria-selected`; mục đang trỏ báo qua `aria-activedescendant`.
- **Bàn phím:** ↑↓ di chuyển (mở nếu đang đóng), Home / End, Enter / Space chọn, Esc đóng, gõ chữ để nhảy tới mục, khớp cả khi gõ không dấu ("lich" → "Lịch đăng").
- **Form:** `<input type="hidden" name>` mang giá trị, để form và server action đọc như select thường.
- **Nội dung mục:** được có icon theo giá trị (logo nền tảng) và huy hiệu số lượng canh phải.
- **Kích thước:** trong form rộng đều các ô khác (cỡ `md`); trên thẻ dùng cỡ `sm`. Ở app thật, danh sách render qua portal để không bị cắt bởi `overflow`.

## Vì sao
`<select>` gốc mỗi hệ điều hành vẽ một kiểu, không đặt được icon hay số lượng vào lựa chọn, và lệch hẳn khỏi phần còn lại của giao diện. Dropdown tự vẽ giữ được ngôn ngữ hình ảnh của sản phẩm. Điều kiện là không đánh đổi khả năng truy cập: nó phải làm được mọi thứ `<select>` gốc làm được với bàn phím và trình đọc màn hình.

## Sai và đúng
**Sai:** `<select>` gốc. Kiểu dáng do trình duyệt quyết định, lựa chọn chỉ là chữ ("Facebook (12)"), số lượng nhét vào trong ngoặc.
**Đúng:** Nút cùng kiểu với ô nhập khác. Mở ra danh sách có logo nền tảng, số lượng canh phải, mục đang chọn có dấu ✓. Bàn phím và gõ không dấu vẫn chạy.
**Tại sao khác:** Lựa chọn được nhận ra bằng hình (logo) trước khi đọc chữ, số lượng đọc được theo cột. Dropdown trông thuộc về sản phẩm thay vì thuộc về trình duyệt.

## Ngoại lệ
- Không có ngoại lệ trong giao diện người dùng.
- Danh sách rất dài (hơn khoảng 15 mục) cần ô tìm kiếm trong dropdown, tức combobox có ô nhập, không phải select-only.

## Cách kiểm
- Tìm `<select` trong code: phải không còn chỗ nào.
- Thử bằng bàn phím: Tab tới, ↓ mở, gõ "tik" nhảy tới TikTok, Enter chọn, Esc đóng mà không đổi giá trị.
- Thử với VoiceOver hoặc NVDA: phải đọc được tên ô, giá trị hiện tại, số mục.
