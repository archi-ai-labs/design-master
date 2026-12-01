import { useState } from "react";
import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "./_kit";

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
