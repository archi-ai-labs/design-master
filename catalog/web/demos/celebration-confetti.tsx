import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

const N = 18;
const FALL = 110; // px rơi xuống sau khi bay lên
/** ~1.1s: đủ để thấy "pháo" bay lên rồi rơi. Chỉ chạy 1 lần cho khoảnh khắc hiếm. */
const CONFETTI_S = dur.xl * 1.6;
const colors = ["var(--k-accent)", "var(--k-ok)", "var(--k-danger)", "var(--k-muted)"];

// Hạt tính theo index, KHÔNG Math.random trong render: lần bắn nào cũng giống nhau, an toàn khi SSR
const pieces = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2;
  const dist = 70 + (i % 3) * 24;
  return {
    dx: Math.cos(a) * dist,
    up: -Math.abs(Math.sin(a)) * dist * 0.7 - 20, // luôn bắn lên trước
    rotate: (i % 2 ? 1 : -1) * (160 + i * 15),
    color: colors[i % colors.length],
    size: i % 2 ? 6 : 8,
  };
});

const layer = { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" } as const;

function Success({ onReset }: { onReset: () => void }) {
  return (
    <>
      <strong style={{ fontSize: 18, color: "var(--k-ok)" }}>✓ Hoàn tất hồ sơ</strong>
      <p className={k.muted}>Bạn đã sẵn sàng nhận thanh toán đầu tiên.</p>
      <button className={k.btnGhost} onClick={onReset}>Làm lại</button>
    </>
  );
}

export function Plain() {
  const [done, setDone] = useState(false);
  return (
    <Center>
      {done ? <Success onReset={() => setDone(false)} /> : <button className={k.btn} onClick={() => setDone(true)}>Hoàn tất hồ sơ</button>}
    </Center>
  );
}

export function Animated() {
  const [done, setDone] = useState(false);
  const reduce = useReduced();
  return (
    <Center>
      {done ? <Success onReset={() => setDone(false)} /> : <button className={k.btn} onClick={() => setDone(true)}>Hoàn tất hồ sơ</button>}
      {/* Trang trí thuần: aria-hidden, không chặn click. Reduced motion: bỏ hẳn, thông báo thành công vẫn đủ nghĩa */}
      {done && !reduce && (
        <div style={layer} aria-hidden>
          {pieces.map((p, i) => (
            <motion.span
              key={i}
              style={{ position: "absolute", left: "50%", top: "55%", width: p.size, height: p.size * 1.6, borderRadius: 2, background: p.color }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={{ x: p.dx, y: [0, p.up, p.up + FALL], rotate: p.rotate, opacity: [1, 1, 0] }}
              // motion-lint-allow duration-too-long: khoảnh khắc ăn mừng 1 lần, cần thời gian cho pha rơi
              transition={{
                duration: CONFETTI_S,
                x: { duration: CONFETTI_S, ease: ease.enter }, // bung ra nhanh rồi chậm (lực cản không khí)
                y: { duration: CONFETTI_S, ease: [ease.enter, ease.exit], times: [0, 0.35, 1] }, // lên chậm dần, rơi nhanh dần (trọng lực)
                rotate: { duration: CONFETTI_S, ease: ease.standard },
                opacity: { duration: CONFETTI_S, ease: ease.standard, times: [0, 0.7, 1] },
              }}
            />
          ))}
        </div>
      )}
    </Center>
  );
}
