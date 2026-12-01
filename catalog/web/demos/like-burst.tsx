import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, useReduced } from "./_kit";

const btn = {
  position: "relative", width: 56, height: 56, borderRadius: "50%", border: "1px solid var(--k-line)",
  background: "var(--k-bg)", cursor: "pointer", fontSize: 26, lineHeight: 1, display: "grid", placeItems: "center",
} as const;

// 6 hạt toả đều 360°, bán kính 34px (ra ngoài viền nút ~6px)
const RADIUS = 34;
const particles = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
// Tim và hạt màu mực (ink), không đỏ: đỏ chỉ dành cho lỗi và xoá (rule red-means-danger, mostly-neutral-color)
const dot = { position: "absolute", left: "50%", top: "50%", width: 6, height: 6, margin: -3, borderRadius: "50%", background: "var(--k-fg)", pointerEvents: "none" } as const;

export function Plain() {
  const [liked, setLiked] = useState(false);
  return (
    <Center>
      <button style={{ ...btn, color: liked ? "var(--k-fg)" : "var(--k-muted)" }} aria-pressed={liked} aria-label="Yêu thích" onClick={() => setLiked(!liked)}>
        <span>{liked ? "♥" : "♡"}</span>
      </button>
    </Center>
  );
}

export function Animated() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0); // đổi key mỗi lần thích → hạt bắn lại từ đầu
  const reduce = useReduced();
  const toggle = () => {
    if (!liked) setBurst((b) => b + 1);
    setLiked(!liked);
  };
  return (
    <Center>
      <button style={{ ...btn, color: liked ? "var(--k-fg)" : "var(--k-muted)" }} aria-pressed={liked} aria-label="Yêu thích" onClick={toggle}>
        {/* Tim: chỉ nảy khi THÍCH (khoảnh khắc vui). Bỏ thích thì đổi tức thì — không ăn mừng việc huỷ */}
        <motion.span
          key={reduce ? "static" : `heart-${burst}`}
          initial={liked && !reduce ? { scale: 0.6 } : false}
          animate={{ scale: 1 }}
          // spring.bouncy (bounce 0.3): chỉ dùng cho khoảnh khắc vui, đây là chỗ hợp lệ
          transition={spring.bouncy}
        >
          {liked ? "♥" : "♡"}
        </motion.span>
        {/* Hạt: bay ra rồi mờ, giảm tốc (ease.enter). Reduced motion → không render */}
        {liked && !reduce && burst > 0 &&
          particles.map((a, i) => (
            <motion.span
              key={`${burst}-${i}`}
              aria-hidden
              style={dot}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: Math.cos(a) * RADIUS, y: Math.sin(a) * RADIUS, scale: 0.4, opacity: 0 }}
              transition={{ duration: dur.lg, ease: ease.enter }}
            />
          ))}
      </button>
    </Center>
  );
}
