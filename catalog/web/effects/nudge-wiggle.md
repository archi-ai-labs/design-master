---
id: nudge-wiggle
name: Nudge wiggle
name_vi: Lắc nhẹ để gợi ý
category: attention
purpose: [attention]
components: [button, badge]
platforms: [web-desktop, web-mobile, ios, android]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: restrained, note: "Gợi ý tính năng mới hoặc bước onboarding tiếp theo, tối đa 1-2 lần mỗi phiên, dừng ngay khi người dùng đã tương tác." }
  marketing: { fit: restrained, note: "Có thể cho nút chat/hỗ trợ sau khi người dùng đứng yên lâu. Lắc liên tục để ép click là dark pattern." }
  ecommerce: { fit: restrained, note: "Icon giỏ hàng lắc 1 lần khi thêm sản phẩm từ chỗ xa giỏ. Không lắc banner khuyến mãi." }
  fintech: { fit: avoid, note: "Lắc gợi cảm giác đùa giỡn hoặc lỗi, làm giảm tin cậy. Gợi ý bằng chú thích tĩnh hoặc coachmark có nút đóng." }
params:
  duration: "Một lần lắc dur.lg (400ms). Chờ 1-3s người dùng đứng yên (demo giả lập bằng delay 1.2s từ lúc mount); lắc lại tối đa 1 lần sau dur.xl × 3 (2.1s)"
  easing: "ease.standard"
  other: "rotate keyframes [0, -6, 6, -4, 4, 0] độ. Tổng < 5s. Dừng ngay khi hover/focus/click"
reduced_motion: "Bỏ lắc. Giữ chỉ báo tĩnh (viền màu nhấn, nhãn Mới) để gợi ý vẫn tồn tại."
interaction: auto
related: [validation-shake, badge-pulse, tooltip-delay, attention-budget]
status: approved
review_note: ""
sources:
  - { title: "NN/g — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-usability/" }
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "Motion — Animation (keyframes, repeat)", url: "https://motion.dev/docs/react-animation" }
---

## Là gì
Một phần tử xoay qua lại vài độ trong 400ms, 1-2 lần, khi người dùng đứng yên và chưa dùng tới nó. Nhắc khéo "thứ này ở đây".

## So với bản thuần
**Bản thuần:** Chip "Mới: Xuất CSV" nằm yên trên toolbar. Màu nhấn khác biệt, nhưng người dùng quen toolbar sẽ không nhìn lại nó.

**Có hiệu ứng:** Khi người dùng dừng tay (demo giả lập bằng 1.2s sau khi mount), chip lắc nhẹ. Mắt bị kéo về, người dùng thấy có tính năng mới. Rê chuột vào là thôi lắc.

**Tại sao khác:**
- *Thói quen làm mù:* giao diện quen thuộc được não "bỏ qua" (banner blindness). Phần tử tĩnh thêm vào toolbar quen hiếm khi được thấy. Chuyển động phá thói quen đó.
- *Xoay, không trượt ngang:* lắc ngang (validation-shake) đã gắn với "sai/từ chối". Xoay quanh tâm đọc như "gọi", tách nghĩa khỏi lỗi.
- *Chờ đứng yên:* nhắc khi người dùng đang thao tác là cắt ngang. Đợi họ dừng tay thì nhắc ít xâm lấn hơn.
- *Chi phí:* mỗi lần lắc lấy một ít sự chú ý. Lặp lại thì từ "gợi ý" thành "quấy rầy".

**Khi bản thuần tốt hơn:** Hầu hết mọi lúc trong công cụ chuyên nghiệp. Nếu tính năng mới thật sự quan trọng, một dòng giới thiệu tĩnh hoặc coachmark có nút đóng truyền tải nhiều thông tin hơn (cái gì, để làm gì) mà không gây xao nhãng.

## Khi dùng / khi tránh
- **Dùng:** tính năng mới chưa ai dùng, bước tiếp theo trong onboarding mà người dùng đang bỏ qua, icon đích khi một vật vừa "bay" vào đó (giỏ hàng).
- **Tránh:** lắc vô hạn; lắc mỗi lần tải trang; lắc trong lúc người dùng đang gõ; lắc để ép mua/nâng cấp; lắc phần tử báo lỗi (dùng validation-shake).

## Thông số
- Biên độ ±4-6°. Lớn hơn trông như rung lỗi.
- Hữu hạn: `repeat: 1` (2 lần), tổng < 5s. Không bao giờ `repeat: Infinity` cho nhắc nhở.
- Hủy ngay khi người dùng hover/focus/click vào phần tử: đã thấy rồi thì không nhắc nữa. Lưu cờ đã-xem để phiên sau không lắc lại.
- Delay theo thời gian đứng yên (1-3s), không theo thời gian từ lúc mount.

## Lỗi thường gặp
- Lắc ngay khi trang tải: người dùng chưa kịp định hướng đã bị kéo đi.
- Hẹn giờ không dọn khi unmount → lắc trên màn hình khác.
- Lắc nhiều thứ cùng lúc (badge + nút + icon): không còn biết nhìn đâu.
- Dùng cùng chuyển động cho lỗi và gợi ý: người dùng tưởng mình làm sai.

## Ghi chú nền tảng
- **iOS:** wiggle gắn với chế độ chỉnh sửa màn hình chính (icon lắc = có thể xoá/di chuyển). Tránh lắc icon kiểu đó trong app để không gây hiểu nhầm.
- **Android:** Material ưu tiên chỉ báo tĩnh (badge, dot) hoặc feature discovery tap target.
- **Web:** đặt `transform-origin` hợp lý (đáy cho icon chuông, tâm cho chip).
