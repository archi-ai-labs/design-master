---
id: sticky-scrollytelling
name: Sticky scrollytelling
name_vi: Kể chuyện theo cuộn với hình dính
category: scroll
purpose: [comprehension, hierarchy]
components: [hero, chart, card]
platforms: [web-desktop, web-mobile]
intensity: moderate
cost: medium
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Báo cáo trong app cần xem toàn bộ cùng lúc, so sánh, lọc. Bắt người dùng cuộn qua từng bước mới thấy số liệu là cản trở." }
  marketing: { fit: recommended, note: "Câu chuyện sản phẩm 3–5 bước, case study có số liệu. Đổi hình theo bước, không scrub từng px." }
  ecommerce: { fit: restrained, note: "Trang giới thiệu sản phẩm cao cấp (chất liệu, quy trình). Không dùng cho trang danh mục hay chi tiết sản phẩm thường." }
  fintech: { fit: restrained, note: "Báo cáo thường niên, trang giải thích sản phẩm đầu tư trên web marketing. Không dùng trong app giao dịch." }
params:
  duration: "Đổi hình theo bước: dur.lg (400ms); reduced motion dur.xs (100ms)"
  easing: "ease.standard (đổi trạng thái tại chỗ)"
  other: "Cột hình position: sticky (CSS). Bước = floor(scrollYProgress × số bước). Cột lệch nhau staggerStep.normal (50ms). scaleY thay height"
reduced_motion: "Hình vẫn đổi theo bước (là nội dung) nhưng chuyển trong dur.xs, không stagger."
interaction: scroll
related: [scroll-reveal, chart-draw-in, bar-morph-update, horizontal-scroll-section]
status: approved
review_note: ""
sources:
  - { title: "Motion — useScroll", url: "https://motion.dev/docs/react-use-scroll" }
  - { title: "NN/g — Scrolljacking 101", url: "https://www.nngroup.com/articles/scrolljacking-101/" }
  - { title: "MDN — position: sticky", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position" }
---

## Là gì
Một hình (biểu đồ, ảnh sản phẩm) dính cố định một bên màn hình, trong khi các khối chữ cuộn qua bên cạnh. Mỗi khi một khối chữ mới vào giữa khung, hình chuyển sang trạng thái minh hoạ cho khối đó.

## So với bản thuần
**Bản thuần:** Hình vẫn dính (sticky là CSS), nhưng khi qua bước mới, các cột của biểu đồ nhảy sang chiều cao mới trong 1 frame. Người đọc thấy hình "đã khác" mà không thấy cái gì thay đổi, tăng hay giảm bao nhiêu.

**Có hiệu ứng:** Qua bước mới, từng cột co giãn tới giá trị mới trong 400ms, lệch nhau 50ms. Mắt thấy cột 1 giảm, cột 3 tăng, đúng điều đoạn văn đang nói.

**Tại sao khác:**
- *Hiểu thay đổi dữ liệu:* chuyển động biểu diễn chính phép so sánh trước–sau. Đổi tức thì buộc người đọc ghi nhớ hình cũ rồi so trong đầu (tốn trí nhớ làm việc); animate cho họ *thấy* sự chênh lệch.
- *Change blindness:* thay đổi trong một vùng hình lớn mà không có chuyển động thường bị bỏ sót khi mắt đang đọc chữ ở cột bên.
- *Neo chú ý:* hình đứng yên tại chỗ làm mốc, chữ là thứ duy nhất trôi. Người đọc không phải tìm lại biểu đồ ở mỗi đoạn.
- *Trigger theo bước, không scrub theo px:* hình chỉ đổi ở ranh giới bước. Dừng cuộn giữa chừng thì hình đứng yên ở trạng thái đọc được, không kẹt ở nửa đường.

**Khi bản thuần tốt hơn:** Khi người dùng cần xem và so sánh mọi trạng thái cùng lúc (dashboard, báo cáo tài chính): một biểu đồ tĩnh nhiều series hoặc small multiples tốt hơn nhiều so với bắt cuộn tuần tự. Trên mobile hẹp, xếp dọc (hình rồi chữ cho từng bước) thường dễ đọc hơn sticky chiếm nửa màn.

## Khi dùng / khi tránh
- **Dùng:** storytelling dữ liệu, giải thích quy trình 3–5 bước, case study, báo cáo thường niên trên web.
- **Tránh:** hơn 6 bước (người đọc mất mạch); chặn/đổi tốc độ cuộn (scrolljacking); hình đổi khác hẳn ở mỗi bước (khi đó không có gì để "thấy thay đổi", fade đơn giản đủ).

## Thông số
- Cột hình: `position: sticky; top: 0` với chiều cao bằng khung. Phần tử cuộn cha không được có `overflow: hidden` ở giữa (sticky sẽ chết).
- Bước hiện tại: `useMotionValueEvent(scrollYProgress, "change")` rồi `setState` chỉ khi đổi bước. Ở trang thật dùng `useInView` cho từng khối chữ với `amount: 0.5` cho chính xác hơn.
- Đổi hình: dur.lg, ease.standard, stagger staggerStep.normal giữa các cột.
- Khối chữ ngoài bước hiện tại giảm opacity ~0.4 để dẫn mắt.

## Lỗi thường gặp
- Scrub trực tiếp chiều cao cột theo px cuộn: hình luôn ở trạng thái trung gian, khó đọc số, và mọi cú cuộn nhỏ làm biểu đồ rung.
- Animate `height` của cột thay vì `scaleY` + `transformOrigin` đáy.
- Nội dung chỉ có trong hình: screen reader không đọc được. Mỗi bước phải có chữ/aria-label mô tả số liệu.
- `setState` mỗi sự kiện cuộn: re-render 60 lần/giây. Chỉ set khi chỉ số bước đổi (React tự bỏ qua khi giá trị bằng nhau).

## Ghi chú nền tảng
- **Web desktop:** bố cục hai cột là chuẩn. Kiểm tra màn thấp (laptop 13") để hình sticky không bị cắt.
- **Web mobile:** chuyển hình lên trên, sticky chiếm ≤40% chiều cao, hoặc bỏ sticky và xếp dọc.
- **Native app:** hiếm; onboarding native thường dùng trang lật (pager) thay vì cuộn.
