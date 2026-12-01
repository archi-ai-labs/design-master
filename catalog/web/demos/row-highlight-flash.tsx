import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, sampleItems, useReduced } from "./_kit";

const rows = sampleItems.slice(0, 3);
const updates = ["3.120.000 ₫", "1.150.000 ₫", "11.900.000 ₫", "2.600.000 ₫", "870.000 ₫", "12.050.000 ₫"];
/** Giữ màu ~40% thời gian rồi mờ dần: tổng dur.xl×2 = 1.4s. */
const FLASH_S = dur.xl * 2;

const rowStyle = { position: "relative", overflow: "hidden", display: "flex", justifyContent: "space-between", padding: "8px 12px" } as const;
// Tint ấm nhạt ("yellow fade"), không dùng accent: màu chỉ mang nghĩa cố định, cam/vàng = cần chú ý (rule attention-is-warm, mostly-neutral-color)
const tint = { position: "absolute", inset: 0, background: "var(--k-warn-soft)", pointerEvents: "none" } as const;
const text = { position: "relative" } as const; // chữ nằm trên lớp tint

function useFeed() {
  const [metas, setMetas] = useState(rows.map((r) => r.meta));
  const [tick, setTick] = useState(0);
  const changed = tick === 0 ? -1 : (tick * 2) % rows.length; // dòng vừa đổi (cố định để demo lặp lại được)
  function next() {
    const t = tick + 1;
    const idx = (t * 2) % rows.length;
    setMetas((m) => m.map((v, i) => (i === idx ? updates[t % updates.length] : v)));
    setTick(t);
  }
  return { metas, tick, changed, next };
}

export function Plain() {
  const { metas, next } = useFeed();
  return (
    <Center>
      <ul className={k.list}>
        {rows.map((r, i) => (
          <li key={r.id} className={k.card} style={rowStyle}>
            <span style={text}>{r.title}</span>
            <strong style={text}>{metas[i]}</strong>
          </li>
        ))}
      </ul>
      <button className={k.btn} onClick={next}>Nhận cập nhật</button>
    </Center>
  );
}

export function Animated() {
  const { metas, tick, changed, next } = useFeed();
  const reduce = useReduced();
  return (
    <Center>
      <ul className={k.list}>
        {rows.map((r, i) => (
          <li key={r.id} className={k.card} style={rowStyle}>
            {i === changed && (
              // Lớp tint riêng, chỉ animate opacity (không animate backgroundColor của dòng).
              // key={tick}: cùng một dòng đổi 2 lần liên tiếp vẫn flash lại.
              <motion.span
                key={tick}
                aria-hidden
                style={tint}
                initial={{ opacity: 1 }}
                // Reduced motion: opacity không gây khó chịu tiền đình nên vẫn giữ, chỉ bỏ pha "giữ màu"
                animate={{ opacity: reduce ? 0 : [1, 1, 0] }}
                // motion-lint-allow duration-too-long: 1.4s cố ý — mắt có thể đang nhìn chỗ khác, cần thời gian để kịp liếc tới
                transition={{ duration: FLASH_S, ease: ease.standard, times: reduce ? undefined : [0, 0.4, 1] }}
              />
            )}
            <span style={text}>{r.title}</span>
            <strong style={text}>{metas[i]}</strong>
          </li>
        ))}
      </ul>
      <button className={k.btn} onClick={next}>Nhận cập nhật</button>
    </Center>
  );
}
