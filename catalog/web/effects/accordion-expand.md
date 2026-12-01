---
id: accordion-expand
name: Accordion expand
name_vi: Mở rộng accordion
category: layout
purpose: [continuity, orientation]
components: [list, card]
platforms: [web-desktop, web-mobile, ios, android]
intensity: subtle
cost: medium
a11y_risk: low
systems:
  saas: { fit: recommended, note: "Cho panel cài đặt, chi tiết dòng, FAQ trong help. Giữ dur.md vào, dur.sm ra; người dùng mở/đóng liên tục khi dò cấu hình." }
  marketing: { fit: recommended, note: "FAQ, bảng giá chi tiết. Có thể dùng ease.expressive nhưng không quá dur.lg; nội dung chữ không cần kịch tính." }
  ecommerce: { fit: recommended, note: "Mô tả sản phẩm, chính sách đổi trả, size guide trên mobile. Chuyển động giúp không mất vị trí khi trang rất dài." }
  fintech: { fit: recommended, note: "Chi tiết giao dịch, biểu phí, điều khoản. Không nảy, không fade chữ chậm: số tiền phải đọc được ngay khi mở." }
params:
  duration: "Mở dur.md (240ms); đóng dur.sm (150ms)"
  easing: "ease.standard cả hai chiều (đổi trạng thái tại chỗ, không vào/ra màn hình)"
  other: "height 0 → 'auto' + opacity 0 → 1; mũi tên rotate 0 → 180; AnimatePresence initial={false}"
reduced_motion: "Giữ nguyên hoặc chỉ giữ opacity. Đây là thay đổi kích thước tại chỗ, không dịch chuyển lớn, không gây khó chịu tiền đình."
interaction: tap
related: [card-expand-shared, filter-layout-shift, sidebar-collapse]
status: approved
review_note: ""
sources:
  - { title: "WAI-ARIA APG — Accordion pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/" }
  - { title: "NN/g — Accordions on Desktop: When and How to Use", url: "https://www.nngroup.com/articles/accordions-on-desktop/" }
  - { title: "Motion — AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" }
---

## Là gì
Bấm vào tiêu đề, phần nội dung bên dưới mở ra bằng cách cao dần từ 0 tới chiều cao thật, các mục phía dưới bị đẩy xuống mượt theo. Đóng thì thu lại, nhanh hơn lúc mở. Mũi tên xoay 180° cùng nhịp.

## So với bản thuần
**Bản thuần:** Nội dung bật ra trong 1 frame. Mọi thứ bên dưới nhảy xuống vài chục px cùng lúc. Khi đóng, các mục dưới nhảy ngược lên, mắt mất mốc "mình vừa bấm mục nào".

**Có hiệu ứng:** Trong 240ms, nội dung "mọc" ra từ ngay dưới tiêu đề vừa bấm, các mục bên dưới trượt xuống liên tục. Mắt theo được cả hai: chỗ mở ra và chỗ bị đẩy đi.

**Tại sao khác:**
- *Nhân quả không gian:* nội dung mọc ra từ đúng điểm vừa bấm, nên người dùng hiểu nó *thuộc về* tiêu đề đó. Bản thuần chỉ cho thấy "trang đã khác", không cho thấy khác ở đâu.
- *Change blindness:* khi cả khối bên dưới nhảy trong 1 frame, mắt không ghi nhận được chuyển dịch, phải đọc lại để tìm vị trí. Chuyển động liên tục giữ được dấu vết các mục.
- *Vì sao chấp nhận animate `height`:* chỉ khi chiều cao *thật* thay đổi thì các mục bên dưới mới dời theo một cách tự nhiên. Prop `layout` dùng transform scale, làm méo chữ trong lúc chạy và buộc gắn `layout` lên mọi anh em. Nội dung accordion ngắn, nên chi phí reflow vài frame là nhỏ. Đây là ngoại lệ có chủ đích, đánh dấu bằng `motion-lint-allow layout-prop`.
- *Đóng nhanh hơn mở:* khi đóng, người dùng đã đọc xong và muốn đi tiếp.

**Khi bản thuần tốt hơn:** Accordion chứa nội dung rất cao (bảng 50 dòng, editor): animate height kéo dài reflow nhiều frame và giật. Lúc đó mở tức thì, hoặc chỉ fade opacity. Cũng vậy với "Mở tất cả" trên 20+ mục.

## Khi dùng / khi tránh
- **Dùng:** FAQ, nhóm cài đặt, chi tiết dòng trong danh sách, filter group trên mobile.
- **Tránh:** nội dung cao hơn ~1 màn hình; nội dung tải bất đồng bộ (chiều cao đổi giữa chừng làm animation nhảy); dùng accordion để giấu nội dung chính mà người dùng cần so sánh song song.

## Thông số
- Mở dur.md (240ms), đóng dur.sm (150ms), cả hai ease.standard.
- Nội dung fade opacity cùng lúc với height để chữ không bị "cắt ngang" lộ ra từng dòng.
- `overflow: hidden` trên wrapper được animate; padding đặt ở phần tử con, không đặt trên wrapper (nếu không height 0 vẫn còn cao bằng padding).
- `AnimatePresence initial={false}`: mục mở sẵn lúc tải trang không chạy animation.

## Lỗi thường gặp
- Đặt padding/margin trên chính phần tử animate height → khi đóng vẫn còn khe hở, rồi nhảy về 0.
- Animate `max-height` với số đoán (vd 500px): thời gian thực bị lệch, đóng có độ trễ vô hình.
- Quên `aria-expanded` và `aria-controls` trên nút tiêu đề. Chuyển động không thay được trạng thái cho trình đọc màn hình.
- Bounce: accordion nảy trông như layout lỗi.

## Ghi chú nền tảng
- **iOS:** `DisclosureGroup` (SwiftUI) mặc định dùng animation mở/đóng tương tự; bám theo, đừng tự làm khác.
- **Android:** Compose `AnimatedVisibility` + `expandVertically` là bản tương đương.
- **Web:** `<details>/<summary>` native không animate được dễ; nếu cần chuyển động thì tự dựng như demo và giữ đúng ARIA pattern.
