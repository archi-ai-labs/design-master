import { useId, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demos/_kit";

type Mode = "static" | "enter" | "still";

const SKILLS = [
  { name: "Nghe", mark: "♪" },
  { name: "Nói", mark: "“”" },
  { name: "Đọc", mark: "≡" },
];

/** Phần tử thứ i hiện sau i nhịp. "static" và "still" (giảm chuyển động) hiện thẳng khung cuối. */
function Enter({ mode, index, children, style }: { mode: Mode; index: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <motion.div
      style={style}
      initial={mode === "enter" ? { opacity: 0, y: distance.md } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.lg, ease: ease.enter, delay: index * staggerStep.loose }}
    >
      {children}
    </motion.div>
  );
}

function Illustration() {
  return (
    <svg viewBox="0 0 72 72" width={72} height={72} aria-hidden="true">
      <circle cx={36} cy={36} r={32} fill="var(--k-bg)" stroke="var(--k-line)" />
      <rect x={18} y={22} width={36} height={28} rx={6} fill="var(--k-soft)" stroke="var(--k-line)" />
      <rect x={24} y={30} width={20} height={4} rx={2} fill="var(--k-accent)" />
      <rect x={24} y={38} width={14} height={4} rx={2} fill="var(--k-line)" />
    </svg>
  );
}

function Hero({ mode }: { mode: Mode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} style={{ padding: 16, display: "grid", gap: 14, alignContent: "start", height: "100%", boxSizing: "border-box" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {/* Tiêu đề và mô tả là chữ chính: luôn hiện ngay, không bọc trong chuyển động */}
        <div style={{ display: "grid", gap: 6, flex: 1 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 18, lineHeight: 1.25 }}>Học tiếng Anh mỗi ngày, vui như chơi</h2>
          <p className={k.muted} style={{ margin: 0, fontSize: 13 }}>Bài ngắn, có người chữa, học ở đâu cũng được.</p>
        </div>
        <Enter mode={mode} index={0} style={{ flex: "none" }}><Illustration /></Enter>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {SKILLS.map((s, i) => (
          <Enter key={s.name} mode={mode} index={i + 1}>
            <div className={k.card} style={{ display: "grid", justifyItems: "center", gap: 6, padding: "14px 8px" }}>
              <span aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 8, background: "var(--k-soft)", display: "grid", placeItems: "center", fontWeight: 700 }}>{s.mark}</span>
              <strong style={{ fontSize: 14 }}>{s.name}</strong>
            </div>
          </Enter>
        ))}
      </div>
    </section>
  );
}

/** Sai: màn đầu trang giới thiệu đứng im, mọi thứ hiện cùng lúc. */
export function Wrong() {
  return <Hero mode="static" />;
}

/** Đúng: tiêu đề có ngay; minh hoạ rồi ba thẻ lần lượt trượt lên một lần rồi đứng yên. Giảm chuyển động: hiện khung cuối. */
export function Right() {
  const reduce = useReduced();
  return <Hero mode={reduce ? "still" : "enter"} />;
}
