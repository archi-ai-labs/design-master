---
id: card-expand-shared
name: Card expand (shared element)
name_vi: Thẻ mở rộng thành chi tiết
category: layout
purpose: [continuity, orientation, hierarchy]
components: [card, modal, image]
platforms: [web-desktop, web-mobile, ios, android]
intensity: expressive
cost: medium
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Hợp cho thẻ dashboard mở thành chi tiết. spring.smooth hơi mềm cho tool làm việc; dùng spring.snappy và chỉ khi không mở/đóng liên tục." }
  marketing: { fit: recommended, note: "Thẻ case study, gói giá, thành viên đội ngũ mở rộng. Đây là chuyển cảnh đẹp nhất đáng đầu tư trên landing." }
  ecommerce: { fit: recommended, note: "Thẻ sản phẩm → trang/sheet chi tiết, ảnh giữ nguyên vật thể. Người dùng không mất món hàng vừa chọn giữa lưới." }
  fintech: { fit: avoid, note: "Mở chi tiết giao dịch/thẻ: khung giãn 350ms kèm chữ dời chỗ làm chậm việc đọc số. Dùng drawer hoặc trang chi tiết đổi nhanh." }
params:
  duration: "spring.smooth (visualDuration 350ms, bounce 0.1) cho khung; nội dung phụ fade dur.sm (150ms), trễ dur.sm"
  easing: "spring.smooth (có thể bị ngắt khi đóng giữa chừng); nội dung phụ ease.enter"
  other: "Cùng layoutId giữa thẻ trong lưới và panel chi tiết; chữ bên trong layout='position'; borderRadius trong style; ô giữ chỗ trong lưới; LayoutGroup id riêng"
reduced_motion: "Thay chuyển cảnh giãn khung bằng fade chéo opacity (crossfade) dur.sm; MotionConfig reducedMotion='user' tắt layout animation."
interaction: tap
related: [tab-indicator-shared, modal-scale-fade, accordion-expand, page-crossfade]
status: approved
review_note: ""
sources:
  - { title: "Motion — Layout animations (shared layout, layoutId)", url: "https://motion.dev/docs/react-layout-animations" }
  - { title: "Material 3 — Transition patterns (container transform)", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" }
---

## Là gì
Bấm một thẻ trong lưới, chính thẻ đó giãn ra (vị trí + kích thước) thành panel chi tiết. Tiêu đề và giá trượt theo, nội dung chi tiết mờ dần vào khi khung gần giãn xong. Đóng thì panel co về đúng ô cũ trong lưới. Còn gọi là shared element transition / container transform.

## So với bản thuần
**Bản thuần:** Bấm thẻ, một panel chi tiết đè lên trong 1 frame. Đóng thì panel biến mất và lưới hiện lại. Hai trạng thái không có liên hệ nhìn thấy được; người dùng phải nhớ mình vừa mở thẻ nào.

**Có hiệu ứng:** Thẻ "Pro" lớn lên thành chi tiết "Pro". Đóng lại, nó thu về đúng ô của mình trong lưới, nơi mắt người dùng muốn tiếp tục.

**Tại sao khác:**
- *Object constancy (liên tục vật thể):* não theo dõi một vật qua chuyển động liên tục như một thực thể duy nhất. Khi khung thẻ nội suy liên tục từ ô nhỏ thành panel lớn, người dùng *thấy* chi tiết là thẻ đó chứ không phải một màn hình mới thay thế. `layoutId` thực hiện điều này: Motion đo hai khung có cùng id và nội suy vị trí + kích thước bằng transform.
- *Định hướng hai chiều:* chuyển cảnh nói luôn đường về. Đóng là "thu nhỏ về chỗ cũ", nên người dùng không mất vị trí trong lưới dài.
- *Phân cấp:* nội dung chỉ có ở trạng thái chi tiết hiện *sau* khi khung đã giãn, nên mắt đọc tiêu đề đã quen trước, rồi tới thông tin mới.
- *Chi phí:* đây là chuyển động lớn nhất trong nhóm layout (dịch chuyển + scale toàn khung). Đẹp nhưng chậm hơn mở drawer, và dễ gây khó chịu tiền đình nếu panel phủ cả màn hình.

**Khi bản thuần tốt hơn:** Duyệt nhanh nhiều bản ghi liên tiếp (mở, đọc, đóng, mở tiếp), dữ liệu tài chính cần đọc ngay, và khi thẻ và chi tiết khác nhau nhiều về nội dung đến mức "cùng một vật" là giả.

## Khi dùng / khi tránh
- **Dùng:** thẻ sản phẩm → chi tiết, gói giá → so sánh, ảnh thumbnail → lightbox, thẻ dashboard → phóng to.
- **Tránh:** nội dung bên trong thay đổi bố cục hoàn toàn (chữ sẽ nhảy); lưới cuộn dài mà không xử lý `layoutScroll`; nhiều lớp shared element lồng nhau.

## Thông số
- Thẻ trong lưới và panel chi tiết dùng cùng `layoutId`; khi mở, thay thẻ trong lưới bằng ô giữ chỗ cùng kích thước (`visibility: hidden`) để lưới không sập.
- Chữ bên trong: `layout="position"` để chỉ dời vị trí, không bị scale méo theo khung.
- `borderRadius` (và `boxShadow` nếu có) đặt trong `style` để Motion bù méo khi scale.
- `transition={spring.smooth}`; nội dung phụ fade dur.sm với delay dur.sm.
- Thẻ vừa đóng có `zIndex` cao hơn để bay về không bị thẻ bên cạnh đè.
- `<LayoutGroup id={useId()}>` vì `layoutId` toàn cục trên trang.

## Lỗi thường gặp
- Góc bo méo thành elip trong lúc giãn: `borderRadius` chỉ nằm trong class CSS.
- Chữ bị kéo giãn như ảnh: quên `layout="position"` trên con.
- Thẻ gốc vẫn hiển thị trong lưới khi panel mở → hai bản sao cùng lúc.
- Nội dung chi tiết hiện ngay từ đầu, bị bóp méo trong khung đang giãn.
- Quên focus trap/Esc vì panel trông như "chỉ là thẻ to ra": về hành vi nó là dialog.

## Ghi chú nền tảng
- **iOS:** zoom navigation transition (iOS 18+) và matchedGeometryEffect (SwiftUI) là bản native.
- **Android:** Material container transform; Compose `SharedTransitionLayout`.
- **Web:** View Transitions API (`view-transition-name`) là lựa chọn không cần thư viện cho chuyển trang; trong cùng component, `layoutId` đơn giản hơn.
