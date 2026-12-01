# Brief cho agent viết hiệu ứng

Dự án: /Users/apple/Projects/archi-ai-labs/design-master — thư viện hiệu ứng UI/UX (React + Motion v14, import từ "motion/react") để nạp cho một Claude Code skill. Người dùng duyệt từng hiệu ứng trong gallery: demo **Plain** (bản thuần) đặt cạnh **Animated** (có hiệu ứng).

## Đọc trước (bắt buộc)
- catalog/SCHEMA.md — phần chung + phần Hiệu ứng: schema + quy tắc demo
- catalog/web/taxonomy.yaml — giá trị hợp lệ cho mọi trường
- catalog/web/tokens.ts — dur / ease / spring / distance / staggerStep / personalities. KHÔNG viết số magic cho duration/ease
- catalog/web/demos/_kit.tsx + gallery/kit.css — class dùng chung (stage 360×220, position:relative, overflow:hidden)
- 3 mục mẫu chuẩn (bắt chước giọng, độ sâu, cấu trúc): catalog/web/effects/{press-scale,modal-scale-fade,scroll-reveal}.md và catalog/web/demos/ tương ứng

## Viết gì
Với mỗi id được giao: `catalog/web/effects/<id>.md` + `catalog/web/demos/<id>.tsx`. Chỉ tạo/sửa file của id mình. Không sửa file chung (tokens, kit, taxonomy, scripts, mục mẫu).

## Yêu cầu nội dung
- Tiếng Việt, thuật ngữ giữ tiếng Anh. Câu ngắn, cụ thể, có số. Không văn mẫu marketing.
- **So với bản thuần** là phần quan trọng nhất: bản thuần trông/cảm thế nào → có hiệu ứng thì khác gì → **tại sao** (cơ chế nhận thức: nhân quả/phản hồi <100ms, định hướng không gian, liên tục vật thể, change blindness, cảm nhận tốc độ/chờ, phân cấp chú ý, trọng lượng/vật lý, chi phí nhận thức) → khi nào bản thuần TỐT HƠN (luôn trung thực, nhiều hiệu ứng nên "avoid" ở vài hệ thống).
- `systems`: đủ saas, marketing, ecommerce, fintech; note cụ thể cho từng hệ thống (không lặp chung chung). Hãy dám ghi `avoid`. Hiệu ứng trang trí/brand nên avoid ở saas/fintech.
- Thông số bám tokens.ts (ghi tên token + giá trị ms). Easing: vào = ease.enter, ra = ease.exit (ra nhanh hơn vào), tại chỗ = ease.standard; spring cho thứ bị kéo/chạm/ngắt.
- sources: 1–3 nguồn có thật, URL https cụ thể (ưu tiên: m3.material.io, developer.apple.com/design/human-interface-guidelines, carbondesignsystem.com, nngroup.com, w3.org/WAI, motion.dev/docs, web.dev, developer.mozilla.org). Chỉ dùng URL bạn chắc chắn tồn tại; nếu không chắc, dùng trang gốc của tài liệu (vd https://motion.dev/docs/react-gestures, https://m3.material.io/styles/motion/overview, https://www.nngroup.com/articles/animation-purpose-ux/).
- `related` chỉ dùng id trong danh sách toàn bộ dưới đây.
- status: draft, review_note: "".

## Yêu cầu demo
- `export function Plain()` và `export function Animated()`, cùng markup/class, Plain KHÔNG có chuyển động (đổi trạng thái tức thì).
- Import chỉ từ: react, motion/react, ../tokens, ./_kit (có `useReduced`). API Motion v14 có: motion, AnimatePresence, LayoutGroup, Reorder, useScroll, useTransform, useSpring, useInView, useReducedMotion, MotionConfig, stagger, useAnimate, animate, useMotionValue, useMotionValueEvent, useDragControls.
- Tự chứa trong stage 360×220. Cần cuộn → tạo div `k.scroller` với ref, truyền `useScroll({ container: ref })` / `viewport={{ root: ref }}`.
- Demo `auto` (tự chạy khi mount) phải có ý nghĩa khi gallery remount bằng nút Replay. Hiệu ứng tương tác (hover/tap/drag) để người dùng tự thao tác.
- Lặp vô hạn hoặc gắn cuộn → BẮT BUỘC dùng `useReduced()` của `./_kit` và tắt/giảm khi true. Không dùng thẳng `useReducedMotion()`: nó bỏ qua MotionConfig nên nút "Xem như giảm chuyển động" của gallery không tác động.
- Chỉ animate transform/opacity (x, y, scale, rotate, opacity, pathLength, clipPath được). Cần đổi kích thước → prop `layout` hoặc `height: "auto"` kèm comment `// motion-lint-allow layout-prop` (accordion).
- Giá trị thời gian vượt token (vd marketing hero 1.2s) chỉ khi thật cần, kèm `// motion-lint-allow duration-too-long` và lý do.
- Màu dùng CSS var của stage: var(--k-accent), --k-bg, --k-fg, --k-muted, --k-line, --k-soft, --k-danger, --k-ok. Style inline được phép.
- Code ngắn, có comment tiếng Việt giải thích các lựa chọn quan trọng. Đây là snippet skill sẽ copy.

## Tự kiểm (bắt buộc trước khi báo xong)
```
npx tsx scripts/validate.ts 2>&1 | grep -E "<id1>|<id2>|..."      # chỉ lỗi của file mình (lỗi related của batch khác chưa viết thì bỏ qua)
npx tsx scripts/lint-motion.ts catalog/web/demos/<id>.tsx ...           # 0 error; warn phải có lý do
npx tsc --noEmit -p . 2>&1 | grep -E "catalog/web/demos/(<id1>|<id2>)"  # 0 lỗi type ở file mình
```

## Báo cáo (ngắn, ≤200 từ)
Danh sách id đã viết; hiệu ứng nào bạn ghi `avoid` ở đâu; mọi warn lint còn lại + lý do; nguồn nào bạn không chắc chắn.

## Toàn bộ id trong thư viện
feedback: press-scale, hover-lift, toggle-spring, button-state-morph, input-focus-ring, validation-shake, like-burst, copy-confirm
state: skeleton-shimmer, progress-indicator, optimistic-update, content-fade-in, pull-to-refresh
overlay: modal-scale-fade, bottom-sheet-drag, toast-stack, popover-origin-scale, tooltip-delay, drawer-slide
layout: list-stagger-reveal, list-add-remove, drag-reorder, accordion-expand, tab-indicator-shared, filter-layout-shift, card-expand-shared
navigation: page-crossfade, stack-push-slide, step-wizard-direction, sidebar-collapse
scroll: scroll-reveal, parallax-layers, scroll-progress-bar, sticky-scrollytelling, horizontal-scroll-section, header-shrink, text-mask-reveal
gesture: swipe-actions, carousel-snap-drag
attention: badge-pulse, row-highlight-flash, nudge-wiggle, celebration-confetti
data: number-ticker, chart-draw-in, bar-morph-update
brand: magnetic-button, cursor-follower, tilt-3d-card, marquee-loop, svg-path-draw, kinetic-text-split, gradient-ambient-bg
