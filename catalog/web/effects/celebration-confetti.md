---
id: celebration-confetti
name: Celebration confetti
name_vi: Pháo giấy ăn mừng
category: attention
purpose: [delight, feedback]
components: [modal, card, page]
platforms: [web-desktop, web-mobile, ios, android]
intensity: expressive
cost: medium
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Chỉ cho cột mốc thật sự hiếm: hoàn tất onboarding, tạo dự án đầu tiên, đóng deal lớn. Không bao giờ cho việc lặp hằng ngày (lưu, gửi)." }
  marketing: { fit: restrained, note: "Đăng ký waitlist/nhận ưu đãi thành công. Một lần, sau đó là nội dung bước tiếp theo." }
  ecommerce: { fit: restrained, note: "Đặt đơn đầu tiên, đạt hạng thành viên. Đừng bắn mỗi lần đặt hàng: lần thứ 5 nó thành tiếng ồn." }
  fintech: { fit: restrained, note: "Đạt mục tiêu tiết kiệm, hoàn tất KYC. KHÔNG cho chuyển tiền/thanh toán: màn hình đó cần số tiền, người nhận, mã giao dịch rõ ràng." }
params:
  duration: "dur.xl × 1.6 (~1.1s), chạy 1 lần. Vượt token có chủ đích cho pha rơi"
  easing: "x: ease.enter (bung nhanh rồi chậm); y: [ease.enter, ease.exit] (lên chậm dần, rơi nhanh dần như trọng lực)"
  other: "16-20 hạt motion.span, toạ độ tính theo index (không Math.random), opacity tắt ở 70% thời gian"
reduced_motion: "Không render hạt. Thông báo thành công (icon, chữ, màu) đã đủ nghĩa."
interaction: tap
related: [like-burst, copy-confirm, button-state-morph, attention-budget]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-usability/" }
  - { title: "Motion — Animation (keyframes, per-value transition)", url: "https://motion.dev/docs/react-animation" }
---

## Là gì
Khi người dùng hoàn thành một việc lớn, một chùm mảnh giấy màu bung ra từ giữa, bay lên rồi rơi xuống và tan trong ~1s. Làm bằng ~18 `motion.span`, không cần thư viện ngoài.

## So với bản thuần
**Bản thuần:** Bấm "Hoàn tất hồ sơ" → hiện dòng "✓ Hoàn tất hồ sơ" màu xanh. Đúng, rõ, nhưng cảm giác giống mọi lần bấm Lưu khác.

**Có hiệu ứng:** Cùng thông báo đó, cộng một chùm pháo giấy ngắn. Khoảnh khắc được đánh dấu là "đặc biệt", khác với thao tác thường ngày.

**Tại sao khác:**
- *Phần thưởng cảm xúc:* hoàn thành một chuỗi nhiều bước (onboarding, KYC) tốn công. Phản hồi tương xứng với công sức làm người dùng thấy được ghi nhận, và nhớ cột mốc đó.
- *Phân cấp phản hồi:* nếu mọi thành công đều cùng một dấu ✓, cột mốc lớn lẫn với việc nhỏ. Confetti tạo bậc phản hồi cao nhất, chỉ dùng được khi nó hiếm.
- *Vật lý quen thuộc:* bung nhanh rồi chậm (lực cản), lên chậm dần rồi rơi nhanh dần (trọng lực). Đường đi đúng vật lý trông "thật", linear trông như lỗi đồ hoạ.
- *Chi phí:* ~1s mắt bị kéo khỏi nội dung, và hiệu ứng nhắc lại sẽ mất giá trị rất nhanh.

**Khi bản thuần tốt hơn:** Mọi hành động lặp lại; mọi màn hình liên quan tiền đi ra (chuyển khoản, thanh toán): người dùng cần kiểm tra chi tiết, không cần ăn mừng; công cụ chuyên nghiệp nơi người dùng hoàn tất hàng chục việc mỗi ngày; và khi kết quả còn chưa chắc chắn (đơn mới "đang xử lý").

## Khi dùng / khi tránh
- **Dùng:** lần đầu hoàn tất một chuỗi quan trọng, đạt mục tiêu người dùng tự đặt, cột mốc gamification.
- **Tránh:** thao tác thường ngày; bắn khi thành công chưa được server xác nhận; che nội dung bước tiếp theo; âm thanh tự phát kèm theo.

## Thông số
- 16-24 hạt. Hơn 40 phần tử DOM bắt đầu giật trên mobile tầm trung; cần nhiều hơn thì dùng canvas.
- Toạ độ, góc, màu tính theo index: lần bắn nào cũng giống nhau, không lệch SSR/CSR.
- Lớp hạt `position: absolute`, `pointerEvents: none`, `aria-hidden`: không chặn click, không bị đọc.
- Chạy 1 lần, ~1-1.2s. Không lặp. Gắn theo cờ "đã ăn mừng" lưu ở server/local nếu màn hình có thể mở lại.

## Lỗi thường gặp
- Dùng `Math.random()` trong render: mỗi lần re-render hạt nhảy chỗ khác.
- Hạt bay ra ngoài khung và gây thanh cuộn ngang: container cần `overflow: hidden`.
- Bắn confetti trước khi API trả về thành công, rồi hiện lỗi: tệ hơn không có hiệu ứng.
- Thêm thư viện confetti 30KB+ cho 1 khoảnh khắc: vài `motion.div` là đủ.

## Ghi chú nền tảng
- **iOS:** kết hợp haptic `.success`. Haptic truyền tải "thành công" ngay cả khi người dùng tắt hiệu ứng.
- **Android:** dùng `HapticFeedbackConstants.CONFIRM` tương tự; hạt vẽ bằng Canvas/Compose cho mượt.
- **Web:** tôn trọng `prefers-reduced-motion`: bỏ hạt, giữ thông báo.
