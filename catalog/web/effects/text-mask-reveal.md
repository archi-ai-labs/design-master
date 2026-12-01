---
id: text-mask-reveal
name: Text mask reveal
name_vi: Chữ trồi lên từ mặt nạ
category: scroll
purpose: [delight, hierarchy]
components: [hero]
platforms: [web-desktop, web-mobile]
intensity: expressive
cost: low
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Tiêu đề trong app phải đọc được ngay; chờ ~0.9s để chữ trồi lên là trễ vô ích, lặp lại mỗi lần vào màn." }
  marketing: { fit: recommended, note: "Hero headline, tiêu đề case study, một lần mỗi trang. Đây là chỗ đáng dùng thời lượng dur.xl." }
  ecommerce: { fit: restrained, note: "Chỉ banner chiến dịch/lookbook. Không dùng cho tên sản phẩm, giá, hay tiêu đề danh mục." }
  fintech: { fit: avoid, note: "Trong app không dùng. Trên landing của sản phẩm tài chính, một hero tĩnh rõ ràng truyền đạt tin cậy tốt hơn." }
params:
  duration: "Mỗi dòng dur.xl (700ms) — vượt ngưỡng 500ms của UI, có motion-lint-allow (hero, chạy một lần). Tổng 3 dòng ~0.86s"
  easing: "ease.enter (decelerate: chữ trồi nhanh rồi đáp nhẹ)"
  other: "Cha overflow hidden, con y '100%' → 0; stagger theo dòng staggerStep.loose (80ms, có thể tới ~100–120ms cho hero lớn); phụ đề fade sau dòng cuối"
reduced_motion: "Bỏ dịch chuyển y; mỗi dòng chỉ fade opacity trong dur.md, không stagger."
interaction: auto
related: [kinetic-text-split, scroll-reveal, list-stagger-reveal]
status: approved
review_note: ""
sources:
  - { title: "Motion — Animation (transition, delay)", url: "https://motion.dev/docs/react-animation" }
  - { title: "NN/g — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" }
  - { title: "WCAG 2.3.3 — Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Mỗi dòng của tiêu đề lớn nằm trong một "khe" có `overflow: hidden`. Dòng chữ bắt đầu ở ngay dưới mép khe (y 100%, bị che) rồi trồi lên vị trí. Các dòng lần lượt trồi, cách nhau ~80–100ms.

Khác `kinetic-text-split` ở chỗ: tách theo **dòng** thay vì theo từ, nên chữ trong mỗi dòng không bị cắt nhịp và đọc liền hơn. Một tiêu đề chỉ dùng một trong hai.

## So với bản thuần
**Bản thuần:** Tiêu đề có sẵn khi trang tải. Đọc được ngay, nhưng trên landing mà mọi đối thủ đều có một tiêu đề lớn tĩnh, nó không có khoảnh khắc nào để nhớ.

**Có hiệu ứng:** Các dòng mọc lên từ đường kẻ vô hình, theo nhịp đọc: dòng 1, rồi dòng 2, rồi dòng 3, cuối cùng phụ đề mờ vào. Tiêu đề được "trình bày" như một câu nói, không phải dán lên.

**Tại sao khác:**
- *Dẫn nhịp đọc:* stagger theo dòng áp thứ tự đọc từ trên xuống. Mắt theo từng dòng vừa xuất hiện, câu chữ được đọc trọn thay vì quét lướt.
- *Chuyển động có giới hạn:* chữ chỉ đi đúng một chiều cao dòng (~30px), không bay từ xa vào. Mặt nạ giấu điểm xuất phát nên trông như chữ có sẵn trong trang, chỉ "lộ ra", tinh tế hơn fade-up thông thường.
- *Thương hiệu, không phải tác vụ:* giá trị là cảm giác chăm chút và nhịp điệu. Trả bằng ~0.9s người dùng chưa đọc được tiêu đề.
- *Thời lượng dài có lý do:* dur.xl (700ms) vượt mức UI vì chạy đúng một lần, ở vị trí trung tâm, với quãng đi ngắn. Ngắn hơn (240ms) thì trông như giật, mất nhịp trình bày.

**Khi bản thuần tốt hơn:** Mọi nơi ngoài hero marketing: tiêu đề trang trong app, trang được vào lại nhiều lần (lần thứ ba thì hiệu ứng chỉ còn là chờ), trang mà LCP là tiêu đề (chữ ẩn ở frame đầu làm trải nghiệm tải cảm nhận chậm hơn), và mọi người dùng bật reduced motion.

## Khi dùng / khi tránh
- **Dùng:** headline hero landing, tiêu đề section kể chuyện, màn chào portfolio. Một lần mỗi trang.
- **Tránh:** body text, đoạn dài, danh sách; nhiều tiêu đề trên cùng trang đều reveal (thành nhiễu); tách theo từng ký tự cho câu dài (xem kinetic-text-split, còn chậm hơn).

## Thông số
- Cấu trúc: dòng cha `display: block; overflow: hidden`, con `display: block` animate `y: "100%" → 0`.
- Mỗi dòng dur.xl, ease.enter; stagger staggerStep.loose (80ms). Hero rất lớn có thể 100–120ms, tổng không quá ~1.2s.
- Tách dòng thủ công theo cụm nghĩa. Tách tự động theo bề rộng phải đo lại khi resize (đổi font, đổi viewport).
- `aria-label` = cả câu trên thẻ heading, các span dòng `aria-hidden`, để screen reader đọc một lần, không ngắt quãng.
- Chừa `padding-bottom` 2–4px ở khe để không cắt chân chữ (g, y, dấu nặng tiếng Việt).

## Lỗi thường gặp
- Khe dùng `line-height` sát: dấu tiếng Việt (ặ, ỵ) và chân chữ bị cắt cả sau khi animation xong.
- Không có fallback khi JS lỗi/SSR: chữ kẹt ở y 100%, hero trống. Kiểm tra khi tắt JS.
- Stagger quá chậm (≥200ms) với 4–5 dòng: người dùng chờ hơn 1.5s để đọc headline.
- Chạy lại mỗi lần cuộn qua (`once: false`) khi gắn với whileInView.

## Ghi chú nền tảng
- **Web desktop:** nơi hiệu ứng có tác dụng nhất (tiêu đề lớn, nhiều khoảng trống).
- **Web mobile:** tiêu đề xuống nhiều dòng hơn; gộp lại còn 2–3 khe hoặc giảm stagger để tổng thời gian không tăng.
- **Native app:** hiếm dùng; màn chào native nên ngắn, và hệ điều hành đã có animation mở app riêng.
