---
id: disabled-explains-why
name_vi: Nút bị khoá phải nói vì sao
rule: "Điều khiển khoá tạm thời nói vì sao và cách mở khoá bằng bong bóng khi rê chuột hoặc focus, Esc tắt được; dùng aria-disabled. Quyền không bao giờ có thì ẩn hẳn. Trong danh sách, mục khoá nằm dưới mục mở được."
short: "Khoá tạm: `aria-disabled` + bong bóng nói vì sao, cách mở; không có quyền thì ẩn; mục khoá xếp dưới mục mở."
group: controls
kind: guideline
strength: should
origin: proposed
components: [button, popover]
interaction: focus
related: [submit-after-required, delete-on-item, keyboard-reachable, visible-focus, contrast-aa, busy-submit, tooltip-delay, button-state-morph]
autoplay:
  - [hover, "[data-publish]"]
  - [wait, 1300]
  - [leave, "[data-publish]"]
  - [wait, 400]
  - [focus, "[data-publish]"]
  - [wait, 1400]
  - [blur, "[data-publish]"]
  - [wait, 500]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Keyboard interface: focusability of disabled controls", url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#focusabilityofdisabledcontrols" }
  - { title: "MDN — aria-disabled", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled" }
  - { title: "WCAG 2.2 Understanding 1.4.13 — Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" }
  - { title: "NN/g — Why Disabled Buttons Hurt UX (and How to Fix Them)", url: "https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/" }
  - { title: "GOV.UK Design System — Button: disabled buttons", url: "https://design-system.service.gov.uk/components/button/" }
---
## Quy tắc
- Áp cho điều khiển **tạm thời** chưa dùng được: chờ duyệt, chưa chọn mục nào, hết hạn mức, đang có người khác sửa, form còn thiếu trường bắt buộc.
- Nút gửi chính của form cũng thuộc quy tắc này: nó bị khoá chứ không ẩn, bong bóng nêu các trường còn thiếu (chi tiết ở `submit-after-required`).
- Lời giải thích nói hai điều: **vì sao** bị khoá và **làm gì** để mở ("Bài cần được duyệt trước khi đăng. Nhờ quản lý duyệt.").
- Lời giải thích là **bong bóng** (tooltip) gắn trên chính điều khiển đó:
  - mở khi rê chuột vào và khi focus bằng bàn phím;
  - Esc tắt được; rê chuột từ điều khiển sang bong bóng thì nó không biến mất; không tự tắt khi con trỏ hay focus còn ở đó (WCAG 1.4.13);
  - có `role="tooltip"`, nối với điều khiển bằng `aria-describedby`.
- Không thêm dòng chữ riêng trên màn hình để giải thích: dòng đó chiếm chỗ và người dùng không rõ nó dành cho nút nào.
- Khoá bằng `aria-disabled="true"`, không dùng thuộc tính `disabled`, để điều khiển vẫn nhận focus và trình đọc màn hình đọc được nó.
- `aria-disabled` không tự chặn gì: hàm xử lý phải bỏ qua cả bấm chuột lẫn Enter, Space.
- Trông khác hẳn trạng thái dùng được (nền xám, chữ trung tính, con trỏ "cấm"), nhưng chữ vẫn đạt tương phản của `contrast-aa`. Không dùng đỏ hay cam cho trạng thái khoá.
- Hết lý do khoá thì mở ngay, bong bóng biến mất.
- **Danh sách trộn mục mở được với mục bị khoá** (tài liệu, bài học, gói, tính năng):
  - mọi mục mở được đứng trên, mọi mục bị khoá xếp dưới;
  - mục bị khoá nhạt hơn mục mở (icon ổ khoá, chữ trung tính, không tô màu nhấn), nhưng tên vẫn đạt tương phản của `contrast-aa`;
  - lý do khoá theo đúng cách ở trên (bong bóng), hoặc một dòng chung đầu nhóm khoá nếu cả nhóm cùng một lý do ("Mở khi lên gói Đồng hành").

## Vì sao
Nút xám không nói gì khiến người dùng tưởng app hỏng hoặc mình làm sai, rồi bấm mãi hay bỏ đi. NN/g nêu đúng vấn đề này: nút trông bấm được mà không phản hồi gì. Nút có thuộc tính `disabled` còn bị bỏ khỏi thứ tự Tab, nên người dùng bàn phím và trình đọc màn hình không biết nó tồn tại. APG khuyên giữ focus được cho điều khiển bị khoá khi người dùng cần biết nó có ở đó. Bong bóng đặt lời giải thích đúng trên nút được hỏi, nên không ai phải đoán nó nói về nút nào.

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS" (Chờ duyệt) có nút "Đăng ngay" xám nhạt, dùng `disabled`. Rê chuột vào không có gì hiện ra. Tab nhảy qua nút, bấm vào không có gì xảy ra.
**Đúng:** Cùng thẻ. Nút "Đăng ngay" xám nhưng vẫn đọc rõ, dùng `aria-disabled`. Rê chuột vào nút, hoặc Tab tới nút (có vòng focus), thì ngay dưới nút hiện bong bóng "Bài cần được duyệt trước khi đăng. Nhờ chị Lan (quản lý) duyệt.", nối bằng `aria-describedby`. Esc tắt bong bóng.
**Tại sao khác:** Người dùng biết vì sao chưa đăng được và phải làm gì tiếp, ngay tại nút họ đang nhìn. Người dùng bàn phím và trình đọc màn hình cũng tới được nút và nghe được lý do.

## Ngoại lệ
- Màn cảm ứng không có rê chuột: chạm vào điều khiển đang khoá thì mở bong bóng giải thích.
- Người dùng không bao giờ có quyền làm việc đó (vai trò chỉ xem, gói không có tính năng): ẩn hẳn điều khiển, không khoá.
- Nút đang gửi: theo `busy-submit`, chữ "Đang …" trên nút đã là lời giải thích.
- Danh sách phải học theo thứ tự (bài 1, bài 2, bài 3…): giữ nguyên thứ tự, mục khoá vẫn nằm đúng chỗ của nó, chỉ nhạt hơn.
- Nút mà lý do khoá đã hiển nhiên từ điều khiển bên cạnh (nút "Trang sau" ở trang cuối): được dùng `disabled`, không cần chữ (APG).

## Cách kiểm
- Rê chuột lần lượt vào từng nút đang khoá trên màn hình: nút nào cũng mở bong bóng nói vì sao và cách mở khoá.
- Tìm dòng chữ giải thích nằm riêng cạnh nút khoá: phải không có.
- Dùng Tab đi qua màn hình: focus dừng được ở nút bị khoá, có vòng focus thấy rõ, bong bóng mở theo.
- Khi bong bóng đang mở: nhấn Esc thì tắt; rê chuột từ nút sang bong bóng thì nó vẫn còn.
- Bật trình đọc màn hình, focus vào nút: nghe "không khả dụng" (dimmed/unavailable) và câu giải thích.
- Bấm, Enter, Space trên nút bị khoá: không có gì được gửi đi.
- Trên điện thoại, chạm vào nút bị khoá: bong bóng giải thích mở ra.
- Đăng nhập bằng tài khoản không có quyền: không thấy nút, chứ không phải thấy nút bị khoá.
- Mở một danh sách có cả mục khoá lẫn mục mở (không phải danh sách theo thứ tự học): không mục khoá nào nằm trên mục mở; tên mục khoá vẫn đạt 4.5:1.
