---
id: stack-push-slide
name: Stack push / pop slide
name_vi: Đẩy màn mới vào chồng
category: navigation
purpose: [orientation, continuity]
components: [page, navigation, list]
platforms: [web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Chỉ cho panel chi tiết trên mobile hoặc drawer nhiều tầng. Trên desktop nhiều cột, chi tiết mở ở cột phải, không cần trượt cả màn." }
  marketing: { fit: avoid, note: "Website marketing không có ngăn xếp màn hình; trượt route kiểu app trên web desktop trông như slideshow và làm nút Back trình duyệt khó hiểu." }
  ecommerce: { fit: recommended, note: "Danh sách → chi tiết sản phẩm → đánh giá trên mobile. Người dùng app đã quen mô hình này từ iOS/Android." }
  fintech: { fit: recommended, note: "Tài khoản → giao dịch → chi tiết giao dịch. Hướng trượt nhất quán giúp biết đang ở tầng nào. Không nảy." }
params:
  duration: "Push dur.lg (400ms); pop dur.md (240ms)"
  easing: "Push ease.enter; pop ease.exit"
  other: "Màn mới x 100% → 0; màn dưới x 0 → -30% và tối 18%; bóng tĩnh ở mép trái màn mới"
reduced_motion: "Bỏ trượt ngang, màn mới chỉ fade (dur.sm–dur.md); màn dưới đứng yên, vẫn tối nhẹ."
interaction: tap
related: [page-crossfade, step-wizard-direction, drawer-slide, clear-breadcrumb]
status: approved
review_note: ""
sources:
  - { title: "Material 3 — Transitions", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" }
  - { title: "Motion — AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Đi sâu một tầng (danh sách → chi tiết): màn mới trượt vào từ phải và đè lên, màn cũ lùi sang trái một đoạn ngắn và tối đi. Quay lại thì ngược lại. Đây là điều hướng ngăn xếp (navigation stack) của iOS.

## So với bản thuần
**Bản thuần:** Chạm một hoá đơn, màn chi tiết thay thế danh sách trong 1 frame. Bấm "‹ Hoá đơn" thì danh sách hiện lại. Không có gì cho biết chi tiết nằm "sâu hơn" danh sách, hay danh sách vẫn còn giữ vị trí cuộn.

**Có hiệu ứng:** Chi tiết đi vào từ phải, danh sách vẫn thấy được ở mép trái, tối và lùi lại. Khi quay về, chi tiết trượt ra phải và danh sách tiến lên đúng chỗ cũ.

**Tại sao khác:**
- *Bản đồ không gian:* trục ngang mã hoá độ sâu: phải = sâu hơn, trái = nông hơn. Sau vài lần, người dùng đoán được nút lùi và vuốt mép trái sẽ đưa họ đi đâu mà không cần đọc.
- *Liên tục vật thể:* màn dưới không biến mất mà lùi và tối lại, nên não hiểu nó vẫn ở đó, chờ quay lại. Đây cũng là lý do người dùng tin vị trí cuộn được giữ.
- *Phân cấp lớp:* bóng đổ ở mép và lớp tối 18% cho biết màn nào ở trên, cùng ngôn ngữ độ sâu như modal.
- *Pop nhanh hơn push:* quay lại là thao tác người dùng đã chủ đích, họ biết mình về đâu nên không cần thời gian định hướng.

**Khi bản thuần tốt hơn:** Web desktop có nhiều cột hoặc master–detail cạnh nhau: chi tiết chỉ cần hiện ở cột phải, trượt cả màn là thừa. Cũng không nên khi người dùng nhảy ngang giữa các mục cùng cấp (dùng page-crossfade), vì trượt sẽ gán sai quan hệ sâu/nông.

## Khi dùng / khi tránh
- **Dùng:** điều hướng phân cấp trên mobile: danh sách → chi tiết → chi tiết con, cài đặt nhiều tầng.
- **Tránh:** tab bar/bottom nav (cùng cấp); mở form tạo mới (dùng modal/sheet từ dưới lên vì đó là tác vụ tạm, không phải tầng sâu hơn); trượt khoảng cách toàn màn trên desktop rộng.

## Thông số
- Push dur.lg (400ms, ease.enter), pop dur.md (240ms, ease.exit). personality precise có thể dùng 300ms cho cả push.
- Màn dưới lùi 25–33% bề rộng (parallax nhẹ), không lùi 100%: phải còn thấy nó.
- Lớp tối màn dưới 10–20% opacity. Bóng màn trên là bóng tĩnh, không animate `boxShadow`.
- Màn dưới cần `inert`/`aria-hidden` khi bị phủ để focus và screen reader không lọt xuống.

## Lỗi thường gặp
- Đảo hướng: push trượt từ trái, hoặc pop cũng trượt vào từ phải. Phá vỡ bản đồ không gian ngay lập tức.
- Màn cũ unmount khi push: mất vị trí cuộn và state, quay lại thì danh sách về đầu.
- Dùng cùng hướng trượt cho cả nút Back trình duyệt và link sâu: cần biết hướng điều hướng (push/pop) để chọn hướng animation.
- Thời lượng ≥500ms: người dùng mở 10 chi tiết liên tiếp sẽ thấy app ì.

## Ghi chú nền tảng
- **iOS:** UINavigationController làm sẵn, kèm vuốt mép trái để pop có thể ngắt giữa chừng. Web mô phỏng nên hỗ trợ cả cử chỉ này hoặc ít nhất không xung đột với vuốt back của Safari.
- **Android:** Material Components thường dùng shared axis X (trượt ngắn + fade) thay vì trượt cả màn; cả hai đều giữ đúng hướng sâu/nông.
- **Web mobile:** Safari/Chrome có cử chỉ back riêng; nếu đồng thời chạy animation pop sẽ thấy hai lần trượt. Kiểm tra `popstate` có đến từ cử chỉ hệ thống để bỏ animation.
