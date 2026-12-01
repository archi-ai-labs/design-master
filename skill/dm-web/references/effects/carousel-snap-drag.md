<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# carousel-snap-drag — Carousel kéo và hít vào thẻ (Carousel snap drag)
Cử chỉ (gesture) · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Nội dung app cần thấy hết để so sánh; carousel giấu dữ liệu sau thao tác. Dùng lưới hoặc danh sách. |
| marketing | ◐ restrained | Testimonial, gallery ảnh. Không tự chạy; có nút trước/sau và chấm vị trí; thẻ kế tiếp lộ một phần để gợi kéo. |
| ecommerce | ● recommended | Ảnh sản phẩm, hàng 'sản phẩm tương tự' trên mobile. Spring smooth, vuốt nhanh tối đa 1 thẻ mỗi lần. |
| fintech | ◐ restrained | Chọn thẻ/tài khoản trong ví. Không bounce; số dư thẻ đang chọn phải hiện rõ bên ngoài carousel. |

- **Thông số:** Thả tay: spring.smooth (~350ms, bounce 0.1); nút trước/sau dùng cùng spring. Reduced motion dur.sm (150ms) ease.standard; easing spring.smooth (nhận vận tốc thả tay); drag='x', dragMomentum false, dragElastic 0.2 ở biên; đích = làm tròn (x + vận tốc × 0.2s) / bước thẻ, giới hạn ±1 thẻ
- **Reduced motion:** Giữ kéo theo tay; khi thả/bấm nút, chuyển bằng tween dur.sm, không đà, không nảy.
- **Liên quan:** `swipe-actions`, `horizontal-scroll-section`, `bottom-sheet-drag`, `keyboard-reachable`, `gesture-has-alternative`

## Là gì
Dải thẻ kéo được theo chiều ngang. Khi thả tay, dải không dừng ở vị trí bất kỳ mà trượt tiếp theo đà rồi "hít" vào thẻ gần nhất, căn đúng mép.

## So với bản thuần
**Bản thuần:** Chỉ có nút ‹ › và chấm. Bấm › thì dải nhảy sang thẻ kế trong 1 frame; mắt không biết thẻ mới đến từ đâu, có cảm giác như cả nội dung bị thay. Không kéo được bằng tay.

**Có hiệu ứng:** Kéo thì dải bám theo ngón tay; thả nhanh thì sang thẻ kế, thả chậm chưa quá nửa thì về chỗ cũ. Bấm nút cũng thấy dải trượt, nên biết thẻ cũ đi sang trái, thẻ mới vào từ phải.

**Tại sao khác:**
- *Thao tác trực tiếp:* vật dịch 1:1 theo tay, phản hồi tức thì không qua trung gian.
- *Định hướng không gian:* trượt cho thấy các thẻ nằm trên một dải ngang, cái nào bên trái, cái nào bên phải. Chấm vị trí khớp với hướng chuyển động.
- *Vật lý:* điểm dừng được tính theo vận tốc thả (quán tính), như một vật thật được đẩy. Snap về thẻ gần nhất loại bỏ trạng thái "dừng lơ lửng giữa hai thẻ", thứ buộc người dùng chỉnh lại.
- *Gợi ý kéo được:* thẻ kế lộ ra một phần ở mép phải là affordance mạnh hơn chấm vị trí.

**Khi bản thuần tốt hơn:** NN/g ghi nhận carousel thường bị lướt qua, thẻ 2 trở đi hiếm khi được xem: nếu nội dung quan trọng, lưới tĩnh hoặc danh sách dọc tốt hơn mọi kiểu carousel. Về kỹ thuật, cuộn ngang native với `scroll-snap-type: x mandatory` cho cảm giác vuốt đúng hệ điều hành, có sẵn quán tính, bàn phím và trình đọc màn hình, mà không cần JS; chỉ dùng drag bằng Motion khi cần kiểm soát mà CSS không làm được (giới hạn ±1 thẻ, đồng bộ với thành phần khác).

## Khi dùng / khi tránh
- **Dùng:** ảnh sản phẩm, gợi ý liên quan, chọn thẻ ngân hàng, onboarding vài trang trên mobile.
- **Tránh:** tự chạy (auto-advance) không có nút dừng (WCAG 2.2.2); nội dung chính/CTA quan trọng nằm ở thẻ 2+; carousel lồng trong carousel hoặc trong section cuộn ngang.

## Thông số
- `dragMomentum={false}` và tự tính đích: `round(-(x + v × 0.2) / bước)`, kẹp ±1 thẻ so với thẻ hiện tại.
- Chuyển tới đích bằng `animate(x, đích, spring.smooth)` trên motion value, dùng chung cho kéo và nút.
- `dragConstraints` = thẻ đầu/cuối; `dragElastic` 0.1–0.2 để kéo quá biên có lực cản rồi bật về.
- `touch-action: pan-y`: vẫn cuộn dọc trang được khi ngón tay đặt lên carousel.
- Luôn có nút trước/sau dùng được bằng bàn phím (WCAG 2.5.7) và `aria-roledescription="carousel"`/`"slide"`.

## Lỗi thường gặp
- Chỉ có kéo, không có nút: người dùng chuột trên desktop và người dùng bàn phím không qua được thẻ 2.
- Để dragMomentum mặc định rồi snap sau: dải trôi tự do rồi giật ngược về thẻ, hai chuyển động nối nhau.
- Click vào thẻ (link) kích hoạt sau khi kéo: chặn click nếu vừa kéo quá vài px.
- Bounce rõ (≥0.3) ở mỗi lần snap: sau 5 thẻ thì rung rinh gây mệt, và sai giọng ở fintech.

## Ghi chú nền tảng
- **iOS:** UIScrollView `isPagingEnabled` hoặc SwiftUI `scrollTargetBehavior(.viewAligned)`: dùng native thay vì tự viết.
- **Android:** M3 Carousel component (multi-browse, hero) có sẵn snap và kích thước thẻ co giãn.
- **Web mobile:** ưu tiên CSS scroll snap; Motion drag hợp lý khi cần hiệu ứng đồng bộ (thẻ phóng to theo vị trí, liên kết với thumbnail).

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

const slides = [
  { title: "Giày chạy Aero", price: "1.890.000 ₫" },
  { title: "Áo gió Lite", price: "690.000 ₫" },
  { title: "Bình nước 750ml", price: "220.000 ₫" },
  { title: "Tất chạy (3 đôi)", price: "180.000 ₫" },
];
const CARD_W = 240;
const GAP = 12;
const STEP = CARD_W + GAP;
const LAST = slides.length - 1;
const clamp = (i: number) => Math.max(0, Math.min(LAST, i));

const frame = { position: "absolute" as const, inset: 0, display: "flex", flexDirection: "column" as const, justifyContent: "center", gap: 12, overflow: "hidden" };
const trackStyle = { display: "flex", gap: GAP, paddingLeft: 16, width: "max-content" };
const cardStyle = { width: CARD_W, height: 120, flexShrink: 0, boxSizing: "border-box" as const, display: "flex", flexDirection: "column" as const, justifyContent: "flex-end" };

function Slides() {
  return slides.map((s, i) => (
    <div key={s.title} className={k.card} style={cardStyle} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${slides.length}`}>
      <strong>{s.title}</strong>
      <span className={k.muted}>{s.price}</span>
    </div>
  ));
}

/** Nút trước/sau + chấm: phương án không cần kéo (bàn phím, chuột, WCAG 2.5.7) */
function Controls({ index, go }: { index: number; go: (i: number) => void }) {
  return (
    <div className={k.row} style={{ justifyContent: "center" }}>
      <button className={k.btnGhost} aria-label="Trước" disabled={index === 0} onClick={() => go(index - 1)}>‹</button>
      {slides.map((s, i) => (
        <span key={s.title} aria-hidden style={{ width: 6, height: 6, borderRadius: 3, background: i === index ? "var(--k-accent)" : "var(--k-line)" }} />
      ))}
      <button className={k.btnGhost} aria-label="Sau" disabled={index === LAST} onClick={() => go(index + 1)}>›</button>
    </div>
  );
}

export function Plain() {
  const [index, setIndex] = useState(0);
  // Bản thuần: không kéo được; bấm nút → dải thẻ nhảy tức thì sang thẻ mới
  return (
    <div style={frame} aria-roledescription="carousel">
      <div style={{ ...trackStyle, transform: `translateX(${-index * STEP}px)` }}><Slides /></div>
      <Controls index={index} go={(i) => setIndex(clamp(i))} />
    </div>
  );
}

export function Animated() {
  const [index, setIndex] = useState(0);
  const x = useMotionValue(0);
  const reduce = useReduced();

  const go = (i: number) => {
    const next = clamp(i);
    setIndex(next);
    // Spring smooth: nhận vận tốc lúc thả tay → thẻ "trôi" tiếp rồi dừng đúng mép, không khựng.
    // Reduced motion: tween ngắn, không đà.
    animate(x, -next * STEP, reduce ? { duration: dur.sm, ease: ease.standard } : spring.smooth);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // Chiếu điểm dừng theo quán tính (vận tốc × 0.2s) rồi làm tròn về thẻ gần nhất.
    // Vuốt nhanh-ngắn vẫn qua thẻ; kéo chậm quá nửa thẻ cũng qua. Tối đa ±1 thẻ mỗi lần vuốt để không "bay" mất.
    const projected = x.get() + info.velocity.x * 0.2;
    const target = Math.round(-projected / STEP);
    go(Math.max(index - 1, Math.min(index + 1, target)));
  };

  return (
    <div style={frame} aria-roledescription="carousel">
      <motion.div
        style={{ ...trackStyle, x, touchAction: "pan-y", cursor: "grab" }}
        drag="x"
        // Biên kéo = thẻ đầu/cuối; dragElastic: kéo quá biên có lực cản rồi bật về
        dragConstraints={{ left: -LAST * STEP, right: 0 }}
        dragElastic={0.2}
        // Tắt quán tính mặc định: điểm dừng do onDragEnd quyết định (snap), không trôi tự do
        dragMomentum={false}
        onDragEnd={onDragEnd}
        whileDrag={{ cursor: "grabbing" }}
      >
        <Slides />
      </motion.div>
      <Controls index={index} go={go} />
    </div>
  );
}
```

Nguồn: [NN/g — Carousel Usability](https://www.nngroup.com/articles/designing-effective-carousels/) · [WAI-ARIA APG — Carousel Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) · [MDN — CSS scroll snap](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap)
