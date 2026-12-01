---
id: step-wizard-direction
name: Step wizard directional slide
name_vi: Trượt theo hướng bước
category: navigation
purpose: [orientation, continuity]
components: [page, input, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: low
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Onboarding, tạo workspace, cấu hình tích hợp 3–5 bước. Trượt ngắn 32px, ra 150ms vào 240ms, không chậm thao tác điền form." }
  marketing: { fit: recommended, note: "Form đăng ký nhiều bước, quiz chọn gói. Có thể dùng personality expressive nhưng giữ quãng trượt ngắn." }
  ecommerce: { fit: recommended, note: "Checkout nhiều bước (giao hàng → thanh toán → xác nhận). Hướng lùi rõ giúp người mua dám quay lại sửa địa chỉ." }
  fintech: { fit: recommended, note: "KYC, mở tài khoản, chuyển tiền nhiều bước. Không nảy; bước xác nhận cuối không nên có hiệu ứng nổi bật hơn các bước khác." }
params:
  duration: "Vào dur.md (240ms); ra dur.sm (150ms). mode wait → tổng ~390ms"
  easing: "Vào ease.enter; ra ease.exit"
  other: "x ±distance.lg (32px) + opacity; hướng = custom={direction} (+1 tiến, -1 lùi)"
reduced_motion: "direction = 0 → bỏ trượt ngang, chỉ crossfade opacity giữa các bước."
interaction: tap
related: [stack-push-slide, page-crossfade, progress-indicator]
status: approved
review_note: ""
sources:
  - { title: "Material 3 — Transitions", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" }
  - { title: "Motion — AnimatePresence (custom, mode)", url: "https://motion.dev/docs/react-animate-presence" }
  - { title: "NN/g — Wizards: Definition and Design Recommendations", url: "https://www.nngroup.com/articles/wizards/" }
---

## Là gì
Trong form nhiều bước, bấm "Tiếp" thì bước cũ trượt ngắn sang trái và mờ đi, bước mới vào từ bên phải. Bấm "Quay lại" thì hướng đảo ngược. Hệ motion của Material gọi đây là *shared axis X*.

## So với bản thuần
**Bản thuần:** Bấm Tiếp hay Quay lại, nội dung thẻ đổi tức thì. Hai hướng trông giống hệt nhau. Nếu hai bước có bố cục tương tự (cùng vài ô input), người dùng có thể không nhận ra đã sang bước khác, chỉ thanh tiến trình nhỏ ở trên là dấu hiệu duy nhất.

**Có hiệu ứng:** Tiến = nội dung chạy sang trái như lật trang tới; lùi = chạy sang phải như lật về. Hướng chuyển động khớp với hướng của nút bấm và của thanh tiến trình.

**Tại sao khác:**
- *Định hướng không gian:* các bước là một dải ngang có thứ tự. Hướng trượt cho biết mình vừa đi tới hay đi lùi trên dải đó mà không cần đọc số bước.
- *Nhân quả:* nút "Tiếp" bên phải → nội dung đến từ phải. Chuyển động nối hành động với kết quả, giảm "mình vừa bấm nhầm nút à?".
- *Chống change blindness:* hai bước giống nhau về bố cục vẫn được đánh dấu là "đã đổi" nhờ nhịp ra–vào.
- *Quãng ngắn (32px), không trượt cả bề rộng:* chỉ cần gợi hướng. Trượt 100% bắt mắt theo dõi một vật đi xa, mỏi và chậm.

**Khi bản thuần tốt hơn:** Wizard chỉ 2 bước, hoặc bước tiếp theo có bố cục khác hẳn (chọn gói → nhập thẻ): thay đổi đã đủ rõ. Form rất dài mà người dùng thường nhảy thẳng tới bước bất kỳ qua stepper: nhảy 1 → 4 bằng trượt một lần đánh lừa cảm giác khoảng cách, đổi tức thì hoặc fade trung thực hơn.

## Khi dùng / khi tránh
- **Dùng:** onboarding, checkout, KYC, cấu hình nhiều bước, carousel giới thiệu có nút Tiếp.
- **Tránh:** tab cùng cấp (không có thứ tự → page-crossfade); điều hướng sâu nông (stack-push-slide); bước báo lỗi validation (giữ nguyên bước, dùng validation-shake hoặc thông báo tại chỗ).

## Thông số
- Quãng trượt distance.lg (32px): đủ gợi hướng, không bắt mắt đuổi theo vật đi xa.
- Ra dur.sm + ease.exit, vào dur.md + ease.enter. `mode="wait"` để không chồng hai bước.
- Hướng truyền qua `custom` ở **cả** `AnimatePresence` và phần tử con. Variant viết dạng hàm `(d) => ({ x: d * 32 })`.
- Đặt `aria-live="polite"` ở khung bước hoặc chuyển focus tới tiêu đề bước mới để screen reader biết đã sang bước.

## Lỗi thường gặp
- Chỉ truyền `custom` cho phần tử con: phần tử đang exit đã rời cây React nên giữ hướng CŨ. Bấm Tiếp rồi Lùi nhanh → bước cũ ra sai hướng.
- Lưu direction ở state riêng rồi setState hai lần: render trung gian dùng hướng cũ. Gộp `[step, direction]` vào một state.
- Không khoá khung chứa (`overflow: hidden`, chiều cao cố định): bước cao thấp khác nhau làm nút Tiếp nhảy lên xuống.
- Animate cả thanh tiến trình và nút bằng trượt: chỉ nội dung bước di chuyển, khung (nút, stepper) đứng yên làm mốc.

## Ghi chú nền tảng
- **iOS:** wizard native thường là push trong navigation stack; khi đó dùng stack-push-slide để có vuốt mép quay lại.
- **Android:** Material Components có sẵn `MaterialSharedAxis` (trục X).
- **Web:** nếu mỗi bước là một URL, đọc hướng từ lịch sử (bước mới lớn hơn hay nhỏ hơn bước cũ) chứ không chỉ từ nút bấm, để nút Back trình duyệt cũng trượt đúng hướng.
