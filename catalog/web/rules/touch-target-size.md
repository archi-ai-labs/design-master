---
id: touch-target-size
name_vi: Vùng bấm đủ lớn
rule: "Mọi nút, link, ô chọn có vùng bấm ≥ 24×24 px (WCAG 2.5.8); màn cảm ứng nhắm 44×44 pt. Không phóng to nút, chỉ nới vùng bấm: nút nhìn vẫn nhỏ gọn, một lớp vô hình (::before) phủ rộng ra để nhận cú bấm."
short: "Vùng bấm mọi nút, link, ô chọn ≥ 24×24 px (cảm ứng nhắm 44×44 pt); nới bằng lớp vô hình `::before`, không phóng to nút."
group: controls
kind: guideline
strength: must
scope: fixed
origin: proposed
components: [button, toggle, list, navigation]
interaction: static
related: [icon-first, delete-on-item, recognizable-icons, visible-focus, gesture-has-alternative]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 Understanding 2.5.8 Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" }
  - { title: "Apple HIG — Accessibility (Mobility: control size)", url: "https://developer.apple.com/design/human-interface-guidelines/accessibility" }
---
## Quy tắc
- **Không phóng to nút, chỉ nới vùng bấm.** Nút giữ cỡ nhìn nhỏ gọn; phần nhận cú bấm là một lớp vô hình phủ rộng hơn nút.
- Cách làm: nút `position: relative`, thêm `::before` (hoặc `::after`) `content: ""; position: absolute; inset: -12px`. Bấm vào lớp đó là bấm vào nút. Không thêm nền, viền hay padding nhìn thấy được.
- Mọi đích bấm (nút chỉ có icon, link đứng riêng, checkbox, chip) có vùng bấm **≥ 24×24 px**. Đây là mức tối thiểu, bắt buộc.
- Giao diện dùng trên điện thoại, máy tính bảng: nhắm **44×44 pt**, là cỡ mặc định Apple đưa cho iOS/iPadOS. Không xuống dưới 28×28 pt, cỡ tối thiểu Apple đưa ra.
- Hai nút đứng gần nhau (sửa, xoá trên cùng dòng): vùng bấm của chúng chạm mép nhau nhưng không chồng lên nhau. Muốn mỗi vùng đủ 44 px thì để hai icon cách nhau đủ (icon 20 px cách 24 px), chứ không phóng to icon.
- Nút nhỏ hơn 24 px mà không nới được vùng bấm chỉ chấp nhận khi có khoảng trống quanh nó: vòng tròn đường kính 24 px đặt giữa nút không chạm nút khác.

## Vì sao
Nút nhỏ làm người dùng bấm trượt hoặc bấm nhầm sang nút bên cạnh, nhất là trên điện thoại, khi run tay hay khi đang di chuyển. Bấm nhầm ✕ thay vì ✎ rất khó chịu, kể cả khi có dialog xác nhận. Ngón tay cần một vùng đủ rộng, nhưng mắt không cần nút to: phóng to nút làm giao diện thô, còn nới vùng bấm vô hình thì không ai thấy.

## Sai và đúng
**Sai:** Hai bài trong lịch đăng, mỗi dòng có ✎ và ✕ cỡ 20×20 px, cách nhau 2 px. Viền chấm cho thấy vùng bấm chỉ bằng cái icon.
**Đúng:** Cùng hai dòng, ✎ và ✕ nhìn vẫn 20×20 px, không nền, không phóng to. Viền chấm cho thấy vùng bấm vô hình 44×44 px quanh mỗi nút, hai vùng chạm mép nhau mà không chồng lên nhau.
**Tại sao khác:** Mắt thấy hai nút nhỏ gọn như cũ, nhưng ngón tay có chỗ đặt. Viền chấm chỉ để minh hoạ; code thật vùng bấm vô hình.

## Ngoại lệ
- Link nằm trong câu văn: cỡ do dòng chữ quyết định, được miễn.
- Cùng chức năng đã có một nút khác đủ lớn trên trang: nút nhỏ được miễn.
- Điều khiển để nguyên kiểu mặc định của trình duyệt (tác giả không chỉnh) được miễn.
- Bản đồ, bản vẽ cần đúng vị trí điểm (ghim trên bản đồ) được miễn.
- Màn chỉ dùng chuột (công cụ quản trị trên máy bàn): đạt 24 px là đủ, 44 pt là khuyến nghị cho màn cảm ứng.

## Cách kiểm
- So nút với thiết kế: cỡ nhìn thấy không đổi, không thêm nền hay padding nhìn thấy được.
- DevTools › chọn `::before` của từng nút chỉ có icon: kích thước ≥ 24×24 (màn cảm ứng ≥ 44×44). Hộp của chính nút có thể nhỏ hơn.
- Tạm thêm `outline: 1px dashed` cho `::before`: vùng bấm của hai nút cạnh nhau không chồng lên nhau, và không đè lên nút hay link khác.
- Bật giả lập điện thoại, chạm vào mép giữa hai nút: chỉ một nút phản hồi.
