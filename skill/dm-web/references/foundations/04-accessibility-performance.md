---
title: Accessibility & hiệu năng
order: 4
---

# Accessibility & hiệu năng

## Reduced motion — bắt buộc, không phải tuỳ chọn

- **Root app:** `<MotionConfig reducedMotion="user">`. Khi hệ điều hành bật Reduce Motion, Motion chuyển các giá trị *vị trí* (transform x/y/scale/rotate… và width/height/top/left/right/bottom) sang tức thì (`type: false`); **opacity và màu vẫn animate**. Đã kiểm trong mã nguồn Motion v14: `motion-dom/render/utils/keys-position.mjs` + `animation/interfaces/visual-element-target.mjs`.
- **Chuyển động gắn cuộn / lặp vô hạn / parallax:** MotionConfig KHÔNG đủ. Nó chỉ tác động lên animation chạy qua `animate`/`variants`, còn giá trị bind qua `style={{ y }}` từ `useScroll`/`useTransform` thì không. Lặp vô hạn bằng opacity cũng vẫn chạy. Dùng `useReducedMotion()` và tắt hẳn; app có ép `<MotionConfig reducedMotion="always">` (nút xem thử, cài đặt trong app) thì đọc thêm `MotionConfigContext`, như `useReduced()` trong demo-kit (motion-lint: `scroll-linked-no-reduce`, `infinite-no-reduce`).
- **Fallback đúng:** thay chuyển động không gian bằng fade, hoặc đổi tức thì. Không chỉ "chậm lại".
- **WCAG 2.3.3 Animation from Interactions (AAA):** chuyển động do tương tác gây ra phải tắt được.
- **WCAG 2.2.2 Pause, Stop, Hide (A):** nội dung tự chuyển động > 5 giây (marquee, nền động, carousel tự chạy) phải có cách dừng.
- **WCAG 2.3.1 Three Flashes (A):** không nhấp nháy > 3 lần/giây.
- **Rủi ro tiền đình cao nhất:** parallax, zoom lớn, xoay, chuyển động toàn màn hình, scrolljacking.

## Hiệu năng

- **Chỉ animate `transform` và `opacity`** (compositor, không reflow). Motion hỗ trợ `x, y, scale, rotate` qua transform.
- **Đổi kích thước/vị trí trong layout** → prop `layout` (FLIP) thay vì animate `width/height/top/left` (lint: `layout-prop`).
- **Tránh animate:** `filter: blur()`, `backdrop-filter`, `box-shadow` (lint warn). Bóng động: đặt bóng ở lớp giả và animate opacity của lớp đó.
- **Spring cho tương tác có thể bị ngắt:** spring giữ vận tốc khi bị ngắt; tween bắt đầu lại từ 0 nên giật.
- **Nhiều phần tử:** list > 50 item thì không stagger toàn bộ; chỉ animate phần trong viewport.
- **Bundle:** dùng `LazyMotion` + `m` khi bundle size quan trọng (landing page mobile).
- **Đo:** Chrome DevTools → Performance → kiểm tra frame drop; Rendering → Paint flashing.

## Nguồn
- Motion — Accessibility: https://motion.dev/docs/react-accessibility
- WCAG 2.3.3: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- WCAG 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- web.dev — Animations guide (high-performance): https://web.dev/articles/animations-guide
- MDN — prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
