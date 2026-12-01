---
id: gradient-ambient-bg
name: Ambient gradient background
name_vi: Nền gradient trôi chậm
category: brand
purpose: [delight]
components: [hero, page]
platforms: [web-desktop, web-mobile]
intensity: subtle
cost: high
a11y_risk: high
systems:
  saas: { fit: avoid, note: "Nền động sau bảng và form làm giảm tương phản không đều và tốn pin cả ngày làm việc. Không có lý do." }
  marketing: { fit: restrained, note: "Hero của landing khi thương hiệu cần cảm giác mềm, sống. Chậm, mờ nhạt, có nút tạm dừng. Không trải khắp trang." }
  ecommerce: { fit: avoid, note: "Ảnh sản phẩm cần nền ổn định để màu sắc trung thực. Nền đổi màu làm lệch cảm nhận màu sản phẩm." }
  fintech: { fit: avoid, note: "Trong app thì không. Trên trang marketing, nền mờ tĩnh truyền đạt cùng thẩm mỹ mà không có rủi ro tiền đình và pin." }
params:
  duration: "Chu kỳ mỗi đốm 9-15s, khác nhau giữa các đốm. Đây là tốc độ vòng lặp nền, không phải transition UI"
  easing: "ease.standard với repeatType mirror (đi rồi về, không nhảy đầu vòng)"
  other: "2-3 đốm radial-gradient, chỉ animate x/y/scale; KHÔNG animate filter blur; opacity 0.3-0.4; nút tạm dừng"
reduced_motion: "Nền tĩnh (giữ màu, bỏ chuyển động). Bắt buộc useReducedMotion."
interaction: auto
related: [marquee-loop, parallax-layers, scroll-reveal, motion-has-purpose-and-respects-reduced]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "web.dev — How to create high-performance CSS animations", url: "https://web.dev/articles/animations-guide" }
  - { title: "MDN — radial-gradient()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient" }
---

## Là gì
Vài đốm màu lớn, mềm mép trôi và phình rất chậm phía sau nội dung hero, tạo nền gradient "thở" liên tục.

## So với bản thuần
**Bản thuần:** Cùng các đốm màu, đứng yên. Nền vẫn có chiều sâu màu, trang tĩnh.

**Có hiệu ứng:** Các đốm trôi chậm theo chu kỳ 9-15s. Hero có cảm giác sống, ấm, như ánh sáng thay đổi.

**Tại sao khác:**
- *Không khí, không thông tin:* chuyển động nền không mang ý nghĩa nào; nó chỉ tạo tâm trạng. Toàn bộ giá trị là cảm xúc thương hiệu.
- *Chậm để không bị chú ý:* ở 9-15s/chu kỳ, mắt khó nhận ra chuyển động trực tiếp, chỉ cảm thấy nền "khác" mỗi lần nhìn lại. Nhanh hơn, nó thành vật tranh chú ý với headline.
- *Chi phí ẩn:* chạy liên tục nghĩa là GPU làm việc liên tục, tốn pin trên laptop/điện thoại suốt thời gian tab mở. Với người nhạy cảm tiền đình, mảng màu lớn di chuyển chậm vẫn có thể gây khó chịu.
- *Dấu hiệu "AI slop":* nền blob gradient tím-xanh trôi là hình ảnh đặc trưng của landing AI/SaaS sinh tự động năm 2023-2026. Dùng mặc định, trang lập tức lẫn vào đám đông.

**Khi bản thuần tốt hơn:** Gần như luôn luôn. Gradient tĩnh cho 90% thẩm mỹ với 0% chi phí. Đặc biệt: sau chữ dài (tương phản đổi theo thời gian), trên mobile (pin), và trong mọi app.

## Khi dùng / khi tránh
- **Dùng:** 1 hero của landing có thương hiệu mềm mại (wellness, sáng tạo), khi đội thiết kế chọn chủ đích.
- **Tránh:** nền sau chữ dài; trải khắp trang; animate `filter: blur()` hoặc đổi màu gradient; tốc độ nhanh; nhiều đốm (>3).

## Thông số
- **Bắt buộc:** `useReducedMotion()` → nền tĩnh. Có nút tạm dừng (WCAG 2.2.2: chuyển động tự chạy >5s song song với nội dung). Dừng khi tab ẩn hoặc hero ra khỏi viewport.
- Đốm = `radial-gradient(circle, màu 0%, transparent 65%)`: mép tự mềm, **không cần `filter: blur`** (blur trên vùng 260px+ là một trong những thứ đắt nhất để render).
- Chỉ animate `x`, `y`, `scale`. Chu kỳ khác nhau giữa các đốm (9s, 12s, 15s) để không lộ nhịp lặp.
- `repeatType: "mirror"`: đi rồi về, không có cú nhảy về điểm đầu.
- Kiểm tương phản chữ ở trạng thái xấu nhất (đốm đậm nhất nằm sau chữ).

## Lỗi thường gặp
- Animate `filter: blur()` hoặc `background-position` của gradient lớn: repaint toàn vùng mỗi frame, quạt laptop chạy.
- Đổi màu gradient theo thời gian: tương phản chữ thay đổi, có lúc dưới chuẩn.
- Quên dọn animation khi unmount → vòng lặp chạy ngầm sau khi rời trang (SPA).
- Không có cách tắt: vi phạm WCAG 2.2.2.

## Ghi chú nền tảng
- **Web mobile:** cân nhắc tắt hẳn (pin, nhiệt), giữ nền tĩnh.
- **iOS / Android native:** hiếm khi hợp; nền động trong app làm app trông như màn hình chờ. Nếu cần, dùng Metal/AGSL shader và tôn trọng cài đặt giảm chuyển động của hệ thống.
