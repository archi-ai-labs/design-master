---
id: scroll-reveal
name: Scroll reveal
name_vi: Hiện dần khi cuộn tới
category: scroll
purpose: [hierarchy, delight]
components: [hero, card, image]
platforms: [web-desktop, web-mobile]
intensity: moderate
cost: low
a11y_risk: medium
systems:
  saas: { fit: avoid, note: "Trong app làm việc, nội dung phải có sẵn ngay. Bắt người dùng chờ bảng/biểu đồ 'hiện ra' khi cuộn là cản trở." }
  marketing: { fit: recommended, note: "Hợp lý cho section kể chuyện. Nhưng đây là hiệu ứng bị lạm dụng nhất. Chọn VÀI điểm nhấn, không áp cho mọi block." }
  ecommerce: { fit: restrained, note: "Chỉ cho banner/khối nội dung biên tập. Không áp cho lưới sản phẩm (người dùng cuộn nhanh để quét)." }
  fintech: { fit: restrained, note: "Chỉ trên trang marketing của sản phẩm. Không dùng trong app ngân hàng." }
params:
  duration: "dur.lg (400ms). Landing biểu cảm có thể tới dur.xl (700ms) cho hero"
  easing: "ease.enter (decelerate)"
  other: "y 16px (distance.md), tối đa 32px; once: true; amount 0.3–0.5"
reduced_motion: "Bỏ dịch chuyển y, giữ fade opacity, hoặc hiện ngay không animation."
interaction: scroll
related: [list-stagger-reveal, text-mask-reveal, parallax-layers]
status: approved
review_note: ""
sources:
  - { title: "Motion — Scroll animations (whileInView)", url: "https://motion.dev/docs/react-scroll-animations" }
  - { title: "NN/g — Scrolljacking 101 (và rủi ro hiệu ứng cuộn)", url: "https://www.nngroup.com/articles/scrolljacking-101/" }
  - { title: "WCAG 2.3.3 — Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" }
---

## Là gì
Phần tử ẩn (mờ, lệch xuống vài px) cho tới khi cuộn vào khung nhìn, rồi trượt lên và hiện rõ. Chạy một lần.

## So với bản thuần
**Bản thuần:** Mọi section có sẵn. Cuộn tới đâu thấy tới đó, trang tĩnh như tài liệu.

**Có hiệu ứng:** Mỗi section "đến" khi người dùng cuộn tới, tạo nhịp như lật trang. Mắt bị kéo về khối vừa xuất hiện.

**Tại sao khác:**
- *Dẫn nhịp đọc:* chuyển động thu hút chú ý ngoại vi. Khối mới xuất hiện sẽ được nhìn trước, nên trang có thứ tự đọc rõ hơn.
- *Cảm giác "sống":* trang phản hồi hành động cuộn, tạo cảm giác chăm chút. Đây là giá trị thương hiệu, không phải giá trị tác vụ.
- *Chi phí:* nội dung bị trễ vài trăm ms mỗi lần. Với người đọc lướt hoặc quay lại tìm thông tin, đó là ma sát thuần.

**Khi bản thuần tốt hơn:** Hầu hết UI làm việc (SaaS, admin, ngân hàng), trang tài liệu, lưới sản phẩm, và **mọi trang khi mọi khối đều reveal giống nhau**. Lúc đó hiệu ứng thành nhiễu và là dấu hiệu "template AI" dễ nhận ra nhất.

## Khi dùng / khi tránh
- **Dùng:** landing page, case study, portfolio, storytelling. Chỉ ở 3–5 điểm nhấn có chủ đích.
- **Tránh:** nội dung trên màn hình đầu (above the fold) chạy reveal làm chậm LCP cảm nhận; bảng/biểu đồ trong app; reveal lặp lại mỗi lần cuộn lên/xuống (`once: false`).

## Thông số
- Dịch chuyển 8–32px. Lớn hơn trông như "bay vào", gây mỏi.
- `once: true`. `amount` 0.3–0.5 để không chạy khi mới lấp ló mép.
- Nhiều phần tử con → dùng `list-stagger-reveal`, stagger ≤ 50ms, tổng ≤ 300ms.

## Lỗi thường gặp
- Áp `fade-up` cho MỌI khối với cùng thông số → đơn điệu, "AI slop".
- Nội dung ẩn ở SSR/no-JS: nếu JS lỗi, trang trống. Motion render `initial` ở SSR, nên kiểm tra trang khi JS tắt.
- Reveal làm nhảy layout (animate `height`/`margin`) thay vì transform.
- Dịch chuyển theo chiều ngang trên mobile: dễ gây tràn ngang (horizontal overflow).

## Ghi chú nền tảng
- **Web mobile:** giảm khoảng cách (8–16px), vì màn hình nhỏ và cuộn nhanh.
- **Native app:** hiếm khi phù hợp. Nội dung native thường có sẵn; dùng skeleton/content-fade-in khi tải.
