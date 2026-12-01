import type { ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "./_kit";

const data = [40, 62, 55, 80, 72, 98, 92, 118, 112, 130];
const W = 300;
const H = 120;
const MAX = 140;
const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - (v / MAX) * H] as const);
const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const area = `${line} L${W} ${H} L0 ${H} Z`;
const [lastX, lastY] = pts[pts.length - 1];

const card = { position: "absolute", inset: 12, display: "flex", flexDirection: "column", gap: 6 } as const;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className={k.card} style={card}>
      <span className={k.muted}>Người dùng hoạt động · 10 tuần</span>
      <svg viewBox={`-4 -6 ${W + 8} ${H + 10}`} width="100%" height="100%" role="img" aria-label="Người dùng hoạt động tăng từ 40 lên 130 nghìn trong 10 tuần">
        {/* Lưới tĩnh: khung tham chiếu có sẵn ngay, chỉ dữ liệu mới chuyển động */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="var(--k-line)" />
        ))}
        {children}
      </svg>
    </div>
  );
}

export function Plain() {
  return (
    <Frame>
      <path d={area} fill="var(--k-accent)" opacity={0.12} />
      <path d={line} fill="none" stroke="var(--k-accent)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lastX} cy={lastY} r={4} fill="var(--k-accent)" />
    </Frame>
  );
}

export function Animated() {
  const reduce = useReduced();
  return (
    <Frame>
      {/* Vùng tô hiện SAU khi đường vẽ gần xong: tránh lộ hình dạng trước khi đường tới */}
      <motion.path
        d={area}
        fill="var(--k-accent)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : dur.lg }}
      />
      {/* pathLength 0→1: đường vẽ từ trái sang phải = đọc theo trục thời gian.
          Reduced motion: không vẽ, chỉ fade cả đường. */}
      <motion.path
        d={line}
        fill="none"
        stroke="var(--k-accent)"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? { opacity: 0 } : { pathLength: 0 }}
        animate={reduce ? { opacity: 1 } : { pathLength: 1 }}
        // dur.xl (700ms) chỉ cho LẦN TẢI ĐẦU. Cập nhật dữ liệu sau đó: dùng bar-morph-update / chuyển trực tiếp.
        transition={{ duration: reduce ? dur.md : dur.xl, ease: ease.standard }}
      />
      {/* Điểm cuối (giá trị hiện tại) xuất hiện đúng lúc đường chạm tới */}
      <motion.circle
        cx={lastX}
        cy={lastY}
        r={4}
        fill="var(--k-accent)"
        initial={{ opacity: 0, scale: reduce ? 1 : 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: dur.sm, ease: ease.enter, delay: reduce ? 0 : dur.xl }}
      />
    </Frame>
  );
}
