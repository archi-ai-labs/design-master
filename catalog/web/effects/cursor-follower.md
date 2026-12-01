---
id: cursor-follower
name: Cursor follower
name_vi: Vòng tròn đi theo con trỏ
category: brand
purpose: [delight]
components: [page, card]
platforms: [web-desktop]
intensity: expressive
cost: medium
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Thêm một vật luôn chuyển động cạnh con trỏ trong công cụ dùng 8 tiếng/ngày là nhiễu thuần, và có độ trễ so với con trỏ thật." }
  marketing: { fit: restrained, note: "Portfolio, studio sáng tạo, trang trình diễn sản phẩm nghệ thuật. Phải có lý do thương hiệu, không phải trang trí mặc định." }
  ecommerce: { fit: avoid, note: "Người mua cần quét sản phẩm nhanh. Follower che ảnh/giá và không tồn tại trên mobile, nơi phần lớn đơn hàng đến." }
  fintech: { fit: avoid, note: "Không có lý do. Gây cảm giác trang trí, thiếu nghiêm túc, và cản trở người dùng dùng kính lúp/zoom." }
params:
  duration: "Theo: useSpring spring.snappy (~200ms). Đổi kích thước/hiện-ẩn: dur.sm (150ms), ease.standard"
  easing: "spring.snappy cho vị trí; ease.standard cho scale/opacity"
  other: "Vòng 28px, scale 1.8 trên phần tử bấm được; pointerEvents none; giữ con trỏ hệ thống"
reduced_motion: "Không render follower. Con trỏ hệ thống đã đủ."
interaction: hover
related: [magnetic-button, hover-lift, tilt-3d-card]
status: approved
review_note: ""
sources:
  - { title: "Motion — useSpring", url: "https://motion.dev/docs/react-use-spring" }
  - { title: "MDN — @media (pointer)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer" }
  - { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Một vòng tròn (hoặc chấm) bám theo con trỏ với độ trễ nhẹ, phình to khi lướt qua phần tử bấm được. Hay gặp ở portfolio và site agency.

## So với bản thuần
**Bản thuần:** Con trỏ hệ thống. Hover vào card đổi con trỏ thành bàn tay. Không có gì thêm.

**Có hiệu ứng:** Một vòng tròn trôi theo con trỏ, đuổi kịp sau ~200ms, phình to khi vào card. Trang có cảm giác "được thiết kế riêng".

**Tại sao khác:**
- *Cá tính, không phải chức năng:* follower không báo thêm điều gì mà con trỏ dạng bàn tay chưa báo. Giá trị của nó hoàn toàn là thẩm mỹ và thương hiệu.
- *Độ trễ là đặc tính và cũng là lỗi:* độ trễ tạo cảm giác mềm mại, nhưng cũng là hai thứ chỉ vị trí lệch nhau. Mắt phải chọn theo dõi cái nào; khi nhắm chính xác, người dùng bỏ qua follower.
- *Chuyển động thường trực:* mọi lần di chuột đều kéo theo một vật động ở điểm nhìn. Với người nhạy cảm tiền đình hoặc khó tập trung, đây là gánh nặng liên tục.
- *Dấu hiệu "AI slop":* cursor follower là hiệu ứng template của landing "sáng tạo". Không có lý do thương hiệu, nó chỉ nói "trang này dùng template".

**Khi bản thuần tốt hơn:** Mọi giao diện làm việc, mọi trang cần đọc nhiều, mọi thiết bị cảm ứng (hiệu ứng không tồn tại), và mọi lúc người dùng cần nhắm chính xác (form, bảng, bản đồ).

## Khi dùng / khi tránh
- **Dùng:** portfolio, trang trình diễn tác phẩm, campaign microsite, khi follower mang hình ảnh thương hiệu (vd hiện chữ "Xem" trên ảnh dự án).
- **Tránh:** ẩn con trỏ hệ thống (`cursor: none`); app; trang có form; trang dài nhiều chữ; kết hợp với magnetic và tilt trên cùng trang.

## Thông số
- **Không bao giờ `cursor: none`:** con trỏ hệ thống tôn trọng cài đặt cỡ/màu con trỏ của người dùng (trợ năng). Follower chỉ đi kèm.
- `pointerEvents: none` và `aria-hidden` trên follower: không chặn click, không bị đọc.
- Toạ độ tương đối với container (`clientX - rect.left`), dùng motion value trong `style`, không setState mỗi lần di chuột.
- Chỉ `pointerType === "mouse"`. **Không tồn tại trên touch.**
- Spring nhanh (spring.snappy). Trễ >300ms trông như lag.

## Lỗi thường gặp
- Gắn `mousemove` lên `window` và `setState` mỗi event: re-render toàn trang 60 lần/giây.
- Follower nằm dưới modal/overlay hoặc trên tooltip: cần z-index rõ ràng.
- Dùng `mix-blend-mode: difference` trên vùng lớn: tốn paint và đảo màu nội dung khó đọc.
- Follower vẫn hiện khi con trỏ đã rời cửa sổ hoặc container.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất áp dụng. Kiểm `@media (pointer: fine)` trước khi mount.
- **Web mobile / iOS / Android:** không áp dụng. iPadOS có pointer effects riêng của hệ thống khi dùng trackpad; đừng mô phỏng lại.
