---
id: compact-filter-bar
name_vi: Một thanh lọc gọn, không phải các hàng pill
rule: "Bộ lọc gom vào một thanh: mỗi bộ lọc là dropdown có nhãn + icon riêng, lựa chọn kèm số lượng. Bộ lọc đang bật hiện thành chip gỡ được, kèm \"Xoá bộ lọc\". Không đổ mọi lựa chọn thành các hàng pill giống nhau."
short: "Bộ lọc gom một thanh: mỗi cái là dropdown có nhãn + icon, lựa chọn kèm số; lọc đang bật là chip gỡ được + “Xoá bộ lọc”."
group: filter
kind: pattern
strength: must
origin: user
components: [popover, badge, list]
interaction: tap
related: [custom-dropdown, selected-is-neutral, recognizable-icons, filter-layout-shift]
autoplay:
  - [click, "[role=combobox]"]
  - [wait, 900]
  - [click, "[data-value=pending-review]"]
  - [wait, 1500]
  - [click, "text=Xoá bộ lọc"]
  - [wait, 1000]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Select-only combobox", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/" }
---
## Quy tắc
- **Một thanh lọc** trên đầu danh sách. Mỗi bộ lọc (Trạng thái, Kênh, Chiến dịch…) là một **dropdown tự vẽ** gồm icon riêng + nhãn, theo `custom-dropdown` (combobox + listbox, đủ bàn phím).
- Mỗi lựa chọn trong dropdown hiện **số lượng** canh phải, tính theo các bộ lọc khác đang bật, để người dùng biết chọn xong còn bao nhiêu mục.
- Bộ lọc đang bật hiện thành **chip** dưới thanh ("Kênh: TikTok ✕"). Bấm chip là gỡ bộ lọc đó. Có nút **"Xoá bộ lọc"** khi có ít nhất một bộ lọc bật.
- Các loại bộ lọc **phân biệt được bằng mắt**: mỗi loại một icon, chip mang tên loại hoặc icon loại.
- Dropdown đang có giá trị nhấn trung tính (viền đậm), không dùng màu nhấn chói (xem `selected-is-neutral`).
- Luôn hiện số kết quả ("4 bài").

## Vì sao
Ba hàng pill giống hệt nhau chiếm nửa màn hình trước khi tới dữ liệu, và mắt không phân biệt được hàng nào là trạng thái, hàng nào là kênh. Số lựa chọn càng nhiều thì hàng pill càng tràn. Một thanh dropdown giữ chỗ cố định, icon cho biết loại bộ lọc, số lượng cho biết kết quả trước khi chọn. Chip cho thấy ngay đang lọc gì và gỡ được bằng một lần bấm.

## Sai và đúng
**Sai:** Ba hàng pill "Tất cả · Nháp · Chờ duyệt · Đã đăng", "Tất cả · Facebook · TikTok · YouTube", "Tất cả · Khoá IELTS · Black Friday". Mọi pill cùng kiểu, không icon, không số lượng; muốn bỏ lọc phải tìm lại pill "Tất cả" ở đúng hàng.
**Đúng:** Một hàng ba dropdown có icon: Trạng thái, Kênh, Chiến dịch. Mở Trạng thái thấy "Chờ duyệt 2" với số canh phải. Bộ lọc đang bật thành chip "Kênh: TikTok ✕", "Trạng thái: Chờ duyệt ✕", cạnh nút "Xoá bộ lọc".
**Tại sao khác:** Thanh lọc chỉ chiếm một hàng, dữ liệu lên cao hơn. Đang lọc gì đọc được ở một chỗ (các chip), gỡ bằng một lần bấm, và số lượng cho biết trước kết quả.

## Ngoại lệ
- Chỉ một bộ lọc với 2–4 lựa chọn ngắn, dùng liên tục (ví dụ Tất cả / Của tôi): có thể dùng segmented control thay dropdown.
- Bộ lọc nhiều giá trị (chọn nhiều kênh cùng lúc): listbox `aria-multiselectable="true"`, mỗi giá trị đã chọn là một chip riêng.

## Cách kiểm
- Đếm số hàng dành cho bộ lọc: một hàng dropdown, cộng một hàng chip khi có bộ lọc bật.
- Mỗi dropdown có icon và nhãn khác nhau; mỗi lựa chọn có số lượng.
- Bật hai bộ lọc: thấy hai chip và "Xoá bộ lọc". Bấm một chip chỉ gỡ bộ lọc đó; bấm "Xoá bộ lọc" gỡ hết.
- Bàn phím: Tab tới dropdown, ↓ mở, ↑↓ chọn, Enter áp dụng, Esc đóng; Tab tới chip, Enter gỡ.
