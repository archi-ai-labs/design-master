import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, sampleItems, useReduced } from "./_kit";

// Giả lập tải 3s để kịp quan sát shimmer; Replay = tải lại
const LOAD_MS = 3000;

function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, []);
  return loaded;
}

const bar = (w: number, h = 10) => ({ width: w, height: h, borderRadius: 4, background: "var(--k-line)" });
// Dòng khung và dòng thật dùng CHUNG style (cùng padding, cùng chiều cao) → khi nội dung về, layout không nhảy
const rowStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 14px", minHeight: 20 } as const;

function SkeletonRows() {
  return (
    <ul className={k.list} aria-hidden>
      {sampleItems.map((it) => (
        <li key={it.id} className={k.card} style={rowStyle}>
          <div style={bar(110, 12)} />
          <div style={bar(70)} />
        </li>
      ))}
    </ul>
  );
}

function RealRows() {
  return (
    <ul className={k.list}>
      {sampleItems.map((it) => (
        <li key={it.id} className={k.card} style={rowStyle}>
          <span>{it.title}</span>
          <span className={k.muted}>{it.meta}</span>
        </li>
      ))}
    </ul>
  );
}

const box = { position: "absolute", inset: 0, padding: 16, overflow: "hidden" } as const;

export function Plain() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      {/* Bản thuần: khung xương tĩnh, không chuyển động */}
      {loaded ? <RealRows /> : <SkeletonRows />}
    </div>
  );
}

export function Animated() {
  const loaded = useLoaded();
  const reduce = useReduced();
  return (
    <div style={box} aria-busy={!loaded}>
      {loaded ? <RealRows /> : <SkeletonRows />}
      {/* MỘT dải sáng quét qua cả vùng (không mỗi khối một dải) → mọi khối sáng theo cùng một làn sóng.
          Reduced motion: không render dải sáng, khung xương tĩnh vẫn báo "đang tải" */}
      {!loaded && !reduce && (
        <motion.div
          aria-hidden
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .65) 50%, transparent 70%)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          // Lặp vô hạn đều → ease.linear. Chu kỳ 1.4s (dur.xl × 2): chậm hơn mọi UI transition để đọc như "nhịp thở", không như cảnh báo
          // motion-lint-allow duration-too-long — chu kỳ của vòng lặp nền, không phải thời lượng chuyển trạng thái
          transition={{ repeat: Infinity, duration: dur.xl * 2, ease: ease.linear }}
        />
      )}
    </div>
  );
}
