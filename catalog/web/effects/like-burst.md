---
id: like-burst
name: Like burst
name_vi: Tim nảy + bắn hạt khi thích
category: feedback
purpose: [feedback, delight]
components: [button, toggle]
platforms: [web-desktop, web-mobile, ios, android]
intensity: expressive
cost: low
a11y_risk: low
systems:
  saas: { fit: avoid, note: "Công cụ làm việc không có khoảnh khắc ăn mừng khi đánh dấu sao. Đổi màu icon là đủ; bắn hạt lặp lại 50 lần/ngày thành nhiễu." }
  marketing: { fit: restrained, note: "Chỉ khi có tương tác thích/bình chọn thật (gallery, showcase). Không gắn vào CTA chính để tạo vẻ sinh động." }
  ecommerce: { fit: recommended, note: "Wishlist, thích sản phẩm/bài đánh giá: khoảnh khắc cảm xúc nhỏ, khuyến khích lưu sản phẩm. Bỏ thích thì đổi tức thì." }
  fintech: { fit: avoid, note: "Không có hành động nào nên được ăn mừng bằng hạt bay trong app tiền. Thêm vào danh bạ thụ hưởng, ghim tài khoản: chỉ đổi icon." }
params:
  duration: "Tim spring.bouncy (visualDuration 450ms, bounce 0.3); hạt dur.lg (400ms)"
  easing: "Tim spring.bouncy; hạt ease.enter (bay ra rồi chậm dần)"
  other: "Tim scale 0.6 → 1; 6 hạt toả 360°, bán kính 34px, scale 1 → 0.4, opacity 1 → 0; chỉ chạy khi thích, không chạy khi bỏ thích"
reduced_motion: "Không hạt, không nảy. Giữ đổi icon ♡ → ♥ và đổi màu."
interaction: tap
related: [press-scale, celebration-confetti, badge-pulse, red-means-danger, mostly-neutral-color, attention-budget]
status: approved
review_note: ""
sources:
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" }
  - { title: "Motion — Animation (keyframes, transitions)", url: "https://motion.dev/docs/react-animation" }
  - { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Bấm tim: icon co nhỏ rồi nảy về kích thước thật, đồng thời 6 chấm màu mực bắn ra xung quanh và tan đi. Tim đã thích là ♥ đặc màu mực, không dùng đỏ: đỏ chỉ dành cho lỗi và xoá (`red-means-danger`). Bỏ thích: icon đổi về rỗng ngay, không hiệu ứng.

## So với bản thuần
**Bản thuần:** ♡ đổi thành ♥ đặc màu mực trong 1 frame. Đúng chức năng, rõ trạng thái. Nhưng thích một sản phẩm và tắt một cài đặt có cùng "cảm giác".

**Có hiệu ứng:** Hành động thích có trọng lượng: tim bật lên, hạt toả ra. Bỏ thích thì im lặng. Hai hướng của cùng một toggle có hai sắc thái cảm xúc khác nhau.

**Tại sao khác:**
- *Phần thưởng cảm xúc:* đây là hiệu ứng delight thuần, không thêm thông tin. Giá trị là khiến hành động thích trở nên dễ chịu → làm lại nhiều hơn (lý do app mạng xã hội dùng nó).
- *Bất đối xứng có chủ đích:* chỉ ăn mừng hành động tích cực. Bỏ thích mà cũng nổ hạt thì vô lý; đổi tức thì nói "đã gỡ" trung tính.
- *Phản hồi tại điểm chạm:* trên mobile không có hover; hạt bắn ra vượt khỏi ngón tay nên vẫn thấy được dù ngón tay che icon.
- *Trọng lượng:* spring nảy (bounce 0.3) đọc như vật nhẹ, vui. Chính vì vậy nó không hợp với ngữ cảnh nghiêm túc.

**Khi bản thuần tốt hơn:** Mọi công cụ làm việc (SaaS), app tài chính, và bất kỳ nơi người dùng bấm hành động này hàng chục lần liên tiếp (gắn sao email hàng loạt): phần thưởng lặp lại hết là phần thưởng, chỉ còn là độ trễ thị giác. Người dùng bật reduced motion.

## Khi dùng / khi tránh
- **Dùng:** thích, wishlist, vote, lưu bài trong app tiêu dùng/cộng đồng. Một chỗ duy nhất trên màn hình.
- **Tránh:** SaaS, fintech, admin; nút lặp lại trong danh sách dài (mỗi dòng một tim nổ khi bấm nhanh); gắn hạt cho hành động huỷ/bỏ; dùng thay cho trạng thái rõ ràng (icon phải đổi đặc/rỗng).

## Thông số
- Tim: `spring.bouncy` (visualDuration 0.45s, bounce 0.3) từ scale 0.6. Đây là token duy nhất được phép nảy rõ, và chỉ cho khoảnh khắc vui.
- Hạt: 5–8 hạt, bán kính ≈ 0.6× kích thước nút ra ngoài viền; `dur.lg` (400ms) `ease.enter`; scale và opacity giảm cùng lúc.
- Đổi `key` mỗi lần thích để hạt bắn lại từ đầu, kể cả khi bấm nhanh.
- Màu: tim đặc và hạt cùng màu chữ chính (ink). Không đỏ, không accent (`red-means-danger`, `mostly-neutral-color`).
- Nút cần đủ chỗ quanh nó (không `overflow: hidden` ở cha), nếu không hạt bị cắt.

## Lỗi thường gặp
- Chạy hiệu ứng cả khi bỏ thích.
- Hạt dùng `filter: blur` hoặc hàng chục hạt: tốn GPU trên máy yếu, nhất là trong danh sách cuộn.
- Thiếu `aria-pressed`: screen reader không biết đã thích hay chưa; hiệu ứng không thay được trạng thái.
- Cập nhật số lượt thích bằng hiệu ứng nhưng không đợi/rollback khi server lỗi (xem optimistic-update).

## Ghi chú nền tảng
- **iOS:** kèm haptic `.light` hoặc `.soft`. SF Symbols có hiệu ứng `.bounce` dựng sẵn cho icon.
- **Android:** Material không có like-burst chuẩn; `AnimatedVectorDrawable` là cách native để vẽ tim + hạt.
- **Web:** đặt hạt trong lớp `pointer-events: none` để không chặn lần bấm tiếp theo.
