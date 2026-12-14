import type { ReactNode } from "react";
import { motion } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demos/_kit";

/**
 * Vùng nội dung của khu thành viên đang chờ tải trang (fallback khi chuyển trang). Thanh đầu trang vẫn ở nguyên.
 * Hai bản cùng chữ "Đang tải…" và cùng chỗ; chỉ khác hình chờ: nhiều hình nảy lần lượt (Sai) hay một logo tự vẽ nét (Đúng).
 */

/** Một vòng vẽ logo: nét chạy hết rồi mờ đi, lặp lại. Chỉ báo chờ lặp đều, không phải transition UI nên dài hơn dur.xl là chủ ý. */
const DRAW_CYCLE = dur.xl * 2;
/** Nhịp nảy của bản Sai */
const BOUNCE = dur.xl;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)" }}>
        <strong style={{ fontSize: 14 }}>Khu thành viên</strong>
        <span className={k.muted} style={{ margin: 0, marginLeft: "auto" }}>Lớp của tôi</span>
      </div>
      <section aria-label="Lớp của tôi" aria-busy="true" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
        {children}
        <p role="status" style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Đang tải…</p>
      </section>
    </div>
  );
}

/** Sai: ba hình khác màu (lục giác, giọt, tròn) nảy lên xuống lần lượt. */
const PIECES = [
  { color: "var(--k-accent)", d: "M10 1 L18 5.5 L18 14.5 L10 19 L2 14.5 L2 5.5 Z" },
  { color: "var(--k-warn)", d: "M10 1 C10 1 17 9 17 13 A7 7 0 0 1 3 13 C3 9 10 1 10 1 Z" },
  { color: "var(--k-ok)", d: "M10 2 A8 8 0 1 1 9.99 2 Z" },
];

export function Wrong() {
  const reduce = useReduced();
  return (
    <Frame>
      <div aria-hidden="true" style={{ display: "flex", gap: 10, height: 48, alignItems: "flex-end" }}>
        {PIECES.map((p, i) => (
          <motion.svg key={i} viewBox="0 0 20 20" width={20} height={20}
            animate={reduce ? undefined : { y: [0, -distance.md, 0], rotate: [0, i % 2 ? -12 : 12, 0] }}
            transition={reduce ? undefined : { duration: BOUNCE, ease: ease.standard, delay: i * staggerStep.loose, repeat: Infinity }}>
            <path d={p.d} fill={p.color} />
          </motion.svg>
        ))}
      </div>
    </Frame>
  );
}

/** Đúng: một logo 48 px, nét chữ C tự vẽ rồi lặp. Reduced motion: logo đứng yên, đủ nét. */
export function Right() {
  const reduce = useReduced();
  // Logo mẫu: vòng chữ C hở bên phải. Dự án thật dùng đúng nét logo của mình (dạng stroke, không phải outline).
  const arc = "M33.9 14.1 A13 13 0 1 0 33.9 33.9";
  return (
    <Frame>
      <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden="true">
        <path d={arc} fill="none" stroke="var(--k-line)" strokeWidth={4} strokeLinecap="round" />
        {reduce ? (
          <path d={arc} fill="none" stroke="var(--k-accent)" strokeWidth={4} strokeLinecap="round" />
        ) : (
          <motion.path d={arc} fill="none" stroke="var(--k-accent)" strokeWidth={4} strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 1 }}
            animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }}
            transition={{ duration: DRAW_CYCLE, times: [0, 0.75, 1], ease: ease.standard, repeat: Infinity }} />
        )}
      </svg>
    </Frame>
  );
}
