---
id: marquee-loop
name: Marquee loop
name_vi: Dải chạy ngang vô hạn
category: brand
purpose: [delight]
components: [hero, image, list]
platforms: [web-desktop, web-mobile]
intensity: moderate
cost: low
a11y_risk: high
systems:
  saas: { fit: avoid, note: "Trong app, nội dung tự chạy là thứ người dùng không thể đọc theo nhịp của mình. Không có trường hợp hợp lý." }
  marketing: { fit: restrained, note: "Dải logo khách hàng, dải từ khoá thương hiệu. Chậm, có tạm dừng, và nội dung trong dải không được là thông tin bắt buộc phải đọc." }
  ecommerce: { fit: avoid, note: "Announcement bar chạy chữ (Freeship đơn từ 500k...) khó đọc, dễ bỏ lỡ điều kiện. Dùng thanh tĩnh hoặc xoay vòng có nút điều khiển." }
  fintech: { fit: avoid, note: "Dải giá chạy (ticker tape) đẹp mắt nhưng không đọc được giá nào chính xác. Dùng bảng/watchlist tĩnh có cập nhật." }
params:
  duration: "1 vòng ~14s (~40px/s). Đây là tốc độ vòng lặp, không phải transition UI nên không lấy từ dur.*"
  easing: "ease.linear (vòng lặp đều; easing làm dải khựng mỗi vòng)"
  other: "2 bản sao nội dung, x 0% → -50%, repeat Infinity; tạm dừng khi hover/focus + nút Tạm dừng; mép mờ bằng mask-image"
reduced_motion: "Không chạy: hiển thị tĩnh (hoặc wrap thành lưới). Bắt buộc useReducedMotion."
interaction: auto
related: [horizontal-scroll-section, gradient-ambient-bg, carousel-snap-drag, motion-has-purpose-and-respects-reduced]
status: approved
review_note: ""
sources:
  - { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" }
  - { title: "Motion — animate() (playback controls)", url: "https://motion.dev/docs/animate" }
  - { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion" }
---

## Là gì
Một dải nội dung (thường là logo) chạy ngang liên tục, nối đuôi không có điểm đầu cuối. Kỹ thuật: nhân đôi nội dung, dịch -50% rồi lặp lại.

## So với bản thuần
**Bản thuần:** Hàng logo tĩnh. Thấy được 4-5 logo đầu, phần còn lại bị cắt hoặc phải xuống dòng thành lưới.

**Có hiệu ứng:** Dải logo trôi chậm, lần lượt cho thấy hết. Section có nhịp, trang trông "sống" mà không cần người dùng làm gì.

**Tại sao khác:**
- *Nhiều nội dung trong ít chỗ:* marquee cho thấy 10 logo trong khung chỉ chứa 5, đổi lại người dùng không chọn được thời điểm xem.
- *Cảm giác số lượng:* dòng chảy không dứt gợi "rất nhiều khách hàng". Đó là tác dụng cảm xúc, không phải thông tin.
- *Mất quyền kiểm soát:* người đọc không đọc theo nhịp của mình được. Chữ đang đọc trôi đi; muốn đọc lại phải chờ một vòng.
- *Chuyển động ngoại vi thường trực:* khi người dùng đọc nội dung cạnh đó, dải chạy liên tục kéo mắt đi. Đây là lý do WCAG 2.2.2 yêu cầu có cách dừng với mọi chuyển động tự chạy >5s, song song với nội dung khác.
- *Dấu hiệu "AI slop":* dải logo marquee nằm trong gần như mọi landing sinh tự động. Dùng vì "trông chuyên nghiệp" mà không nghĩ về nhịp trang, nó là dấu hiệu template rõ nhất.

**Khi bản thuần tốt hơn:** Khi có ít hơn ~8 mục (lưới tĩnh vừa đủ); khi nội dung là thông tin cần đọc (điều kiện khuyến mãi, giá); mọi app; và khi trang đã có chuyển động khác ở hero.

## Khi dùng / khi tránh
- **Dùng:** dải logo khách hàng/đối tác, dải từ khoá trang trí, chỉ khi bỏ lỡ một mục cũng không sao.
- **Tránh:** chữ thông tin (khuyến mãi, cảnh báo, giá); link bấm được bên trong dải (mục tiêu đang chạy); nhiều marquee chạy ngược chiều nhau; tốc độ nhanh.

## Thông số
- **Bắt buộc:** `useReducedMotion()` → không chạy. Có nút Tạm dừng nhìn thấy được (WCAG 2.2.2) và tạm dừng khi hover/focus.
- 30-50px/s. Nhanh hơn không đọc kịp tên logo.
- Track = 2 bản sao giống hệt, animate `x` 0% → -50%, `ease.linear`, `repeat: Infinity`. Bản sao thứ hai `aria-hidden`.
- Dùng `animate()` lấy controls để `pause()`/`play()`; dừng hẳn (`stop()`) khi unmount.
- Mép mờ bằng `mask-image` tĩnh, không animate mask.

## Lỗi thường gặp
- Không nhân đôi nội dung → khoảng trống/giật ở cuối mỗi vòng.
- Bản sao không `aria-hidden` → screen reader đọc danh sách 2 lần.
- Animate `left`/`margin` thay vì `transform`: reflow mỗi frame.
- Tạm dừng bằng cách đổi `animate` prop → dải nhảy về đầu. Dùng controls pause/play.
- Đặt `gap` giữa 2 bản sao trên track: track rộng 2G + gap nên -50% lệch gap/2 mỗi vòng → giật nhẹ ở chỗ nối. Để gap track = 0, đưa khoảng cách vào `padding-right` của mỗi nhóm.

## Ghi chú nền tảng
- **Web mobile:** vẫn chạy được (không phụ thuộc hover), nhưng tạm dừng khi chạm phải xử lý bằng nút riêng; giảm tốc độ vì khung hẹp.
- **iOS / Android native:** hiếm gặp và lạc ngôn ngữ hệ thống. Dùng carousel người dùng tự vuốt (carousel-snap-drag).
- **Pin:** dừng khi tab ẩn (`document.hidden`) hoặc khi dải ra khỏi viewport.
