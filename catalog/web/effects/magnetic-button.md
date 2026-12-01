---
id: magnetic-button
name: Magnetic button
name_vi: Nút hút theo con trỏ
category: brand
purpose: [delight]
components: [button]
platforms: [web-desktop]
intensity: expressive
cost: low
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Nút di chuyển làm giảm độ chính xác khi bấm và không mang thông tin gì. Công cụ làm việc cần nút đứng yên." }
  marketing: { fit: restrained, note: "Một CTA chính trên hero của site agency/portfolio, khi thương hiệu cần cảm giác vui tay. Không áp cho mọi nút." }
  ecommerce: { fit: avoid, note: "Phần lớn traffic là mobile, không có hover. Trên desktop, nút Thêm vào giỏ trôi đi làm chậm thao tác chính." }
  fintech: { fit: avoid, note: "Nút xác nhận chuyển tiền phải đứng yên, chắc chắn. Kể cả trên trang marketing, nó đọc ra là thiếu nghiêm túc." }
params:
  duration: "useSpring theo spring.smooth (~350ms, bounce 0.1); về tâm cùng spring khi rời vùng"
  easing: "spring.smooth"
  other: "Lực hút 0.3 khoảng cách từ tâm (≤0.4); vùng hút rộng hơn nút ~28px; chỉ pointerType mouse"
reduced_motion: "Tắt hoàn toàn: nút đứng yên. Hover vẫn có đổi màu/hover-lift tiêu chuẩn."
interaction: hover
related: [hover-lift, press-scale, cursor-follower, tilt-3d-card]
status: approved
review_note: ""
sources:
  - { title: "Motion — useSpring", url: "https://motion.dev/docs/react-use-spring" }
  - { title: "MDN — @media (hover)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-usability/" }
---

## Là gì
Khi con trỏ tới gần, nút trượt một phần quãng đường về phía con trỏ như bị nam châm hút; rời vùng thì bật về chỗ cũ.

## So với bản thuần
**Bản thuần:** Nút đứng yên. Hover đổi màu (hoặc không). Người dùng di chuột tới, bấm, xong.

**Có hiệu ứng:** Nút "đón" con trỏ, nghiêng về phía nó vài pixel và theo con trỏ trong vùng hút. Trông sống và vui tay.

**Tại sao khác:**
- *Phản hồi trước khi chạm:* nút phản ứng từ lúc con trỏ còn cách nó vài chục pixel, tạo cảm giác vật lý, có trọng lượng.
- *Không mang thông tin:* khác hover-lift (báo "bấm được"), magnetic không nói thêm gì về chức năng. Giá trị của nó là cá tính thương hiệu, không phải khả dụng.
- *Chi phí khả dụng:* mục tiêu bấm di chuyển trong lúc người dùng nhắm. Theo định luật Fitts, nhắm vào vật đang động chậm hơn và dễ trượt hơn, nhất là với người run tay.
- *Dấu hiệu "AI slop":* magnetic button là một trong những hiệu ứng template phổ biến nhất của landing page sinh tự động. Dùng mặc định, không có lý do thương hiệu, trang trông như mọi trang khác.

**Khi bản thuần tốt hơn:** Gần như mọi nơi: app, form, nút phụ, nút trong danh sách. Và luôn luôn trên thiết bị cảm ứng, nơi hiệu ứng này không tồn tại.

## Khi dùng / khi tránh
- **Dùng:** 1 CTA chính trên hero của site có cá tính thương hiệu rõ (agency, studio, portfolio), khi đội thiết kế chủ đích chọn nó.
- **Tránh:** nhiều nút trên cùng trang; nút trong form; nút hành động nguy hiểm; mọi app làm việc; dùng thay cho hover state rõ ràng.

## Thông số
- Lực hút 0.2-0.35 lần khoảng cách. >0.4 nút như "chạy theo" con trỏ, mất vị trí cố định.
- Đo vị trí trên wrapper **đứng yên**, di chuyển phần tử bên trong. Đo trên chính nút đang chạy gây vòng phản hồi rung.
- Lọc `e.pointerType === "mouse"`. **Không tồn tại trên touch:** ngón tay không có trạng thái "ở gần".
- `useSpring` cho cả hai chiều để chuyển động mượt và về tâm tự nhiên khi rời vùng.

## Lỗi thường gặp
- Áp cho mọi nút trên trang: trang như đang trôi, không có điểm nhấn.
- Nút chạy ra khỏi vùng con trỏ → `pointerleave` → bật về → con trỏ lại vào: vòng giật. Vùng hút phải chứa trọn quãng nút đi được.
- Chữ trong nút di chuyển khác tốc độ nút (parallax trong nút): nhìn đẹp trên Dribbble, khó đọc khi dùng.
- Quên tắt khi `prefers-reduced-motion`.

## Ghi chú nền tảng
- **Web desktop:** chỉ nơi này có ý nghĩa. Bọc bằng `@media (hover: hover) and (pointer: fine)` nếu làm bằng CSS.
- **Web mobile / iOS / Android:** không áp dụng. Dùng press-scale cho phản hồi chạm.
- **Bàn phím:** focus không kích hoạt magnetic; đảm bảo focus ring rõ ràng thay thế.
