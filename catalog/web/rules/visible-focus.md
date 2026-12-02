---
id: visible-focus
name_vi: Luôn thấy focus bàn phím đang ở đâu
rule: "Phần tử đang nhận focus bàn phím luôn có vòng focus nhìn thấy rõ (:focus-visible). Không xoá outline mà không thay bằng gì. Focus không bị header dính hay lớp phủ che hết."
short: "Focus bàn phím luôn có vòng rõ (`:focus-visible`); xoá outline phải có thay thế; header dính, lớp phủ không che hết."
group: controls
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [button, input, navigation, popover]
interaction: auto
related: [keyboard-reachable, contrast-aa, custom-dropdown, input-focus-ring]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.4.7 Focus Visible", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html" }
  - { title: "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html" }
  - { title: "WCAG 2.2 Understanding 2.4.13 Focus Appearance (AAA, tham khảo cỡ vòng)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html" }
---
## Quy tắc
- Mọi nút, link, ô nhập, dropdown tự vẽ có kiểu focus riêng qua `:focus-visible`.
- Không viết `outline: none` (hay `outline: 0`) nếu không đặt vòng focus khác thay vào.
- Nên: vòng liền 2 px, cách mép 2 px, tương phản ≥ 3:1 giữa lúc có và không có focus (mức AAA, dùng làm chuẩn nội bộ).
- Phần tử đang focus không được bị header dính, footer dính hay banner che hết. Dùng `scroll-padding-top` bằng chiều cao header.
- Dropdown tự vẽ: mục đang trỏ (`aria-activedescendant`) cũng phải có nền nhấn nhìn thấy được.

## Vì sao
Người dùng bàn phím không có con trỏ chuột; vòng focus là thứ duy nhất cho họ biết nhấn Enter sẽ bấm vào đâu. Xoá viền focus cho đẹp là bắt họ đoán mò, và một lần Enter nhầm có thể duyệt sai bài. Dùng `:focus-visible` thì người dùng chuột không thấy vòng khi bấm, nên không có lý do để xoá.

## Sai và đúng
**Sai:** Thẻ "Bài ra mắt khoá học" với link "Xem bản nháp" và hai nút "Yêu cầu sửa", "✓ Duyệt bài". Phím Tab đang được nhấn nhưng CSS đã xoá outline: không thấy focus nằm ở đâu.
**Đúng:** Cùng thẻ, cùng thao tác Tab. Mỗi lần nhấn, vòng xanh 2 px nhảy từ "Xem bản nháp" sang "Yêu cầu sửa" rồi "✓ Duyệt bài".
**Tại sao khác:** Người dùng bàn phím thấy ngay mình đang đứng ở đâu trước khi nhấn Enter. Bản Sai vẫn di chuyển focus, chỉ là không ai nhìn thấy.

## Ngoại lệ
- Không có ngoại lệ cho phần tử dùng được bằng bàn phím.
- Điều khiển để nguyên kiểu trình duyệt thì giữ vòng focus mặc định của trình duyệt; chỉ cần không xoá nó.

## Cách kiểm
- Mở trang, bấm vào thanh địa chỉ rồi nhấn Tab liên tục.
- Mỗi lần nhấn: thấy rõ vòng focus trên đúng một phần tử.
- Tìm `outline: none` và `outline: 0` trong CSS: mỗi chỗ phải có kiểu `:focus-visible` thay thế.
- Cuộn trang có header dính rồi Tab ngược lên: phần tử focus không bị header che hết.
