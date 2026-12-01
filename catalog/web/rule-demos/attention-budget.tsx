import { useId } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demos/_kit";

/**
 * Cùng một thẻ tổng quan, ba thứ cùng cần chú ý: thông báo mới, bài chờ duyệt, gói sắp hết.
 * Sai: cả ba cùng tự chuyển động mãi. Đúng: chỉ chuông nhịp lan 3 nhịp rồi dừng; hai thứ kia dùng màu ấm và số.
 */
type Mode = "all" | "one";

/** Chuông: 3 nhịp lan (~3,3s) ở bản Đúng. */
const PULSES = 3;

const warmBadge = { background: "var(--k-warn)" } as const;
const ring = { position: "absolute", inset: 0, borderRadius: 999, ...warmBadge } as const;
const pending = { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)", fontSize: 12, fontWeight: 600 } as const;
const line = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontSize: 13 } as const;

function Bell({ mode, reduce }: { mode: Mode; reduce: boolean }) {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <button type="button" className={k.btnGhost} aria-label="Thông báo, 2 chưa đọc" style={{ padding: "6px 9px" }}>🔔</button>
      <span style={{ position: "absolute", top: -6, right: -8, display: "inline-flex" }}>
        {!reduce && (
          <motion.span aria-hidden="true" style={ring}
            initial={{ scale: 1, opacity: 0.5 }} animate={{ scale: 2.2, opacity: 0 }}
            // Sai: lan mãi. Đúng: 3 nhịp rồi thôi, nghỉ dur.lg giữa các nhịp.
            transition={{ duration: dur.xl, ease: ease.enter, repeat: mode === "all" ? Infinity : PULSES - 1, repeatDelay: dur.lg }} />
        )}
        <span className={k.badge} style={{ position: "relative", ...warmBadge }}>2</span>
      </span>
    </span>
  );
}

function Dashboard({ mode }: { mode: Mode }) {
  const id = useId();
  const reduce = !!useReduced();
  const loud = mode === "all" && !reduce;
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 12 }}>
        <div style={line}>
          <strong id={id} style={{ fontSize: 14 }}>Tổng quan tuần này</strong>
          <Bell mode={mode} reduce={reduce} />
        </div>
        <div style={line}>
          <span>Bài đã đăng</span>
          <strong>12</strong>
        </div>
        <div style={line}>
          <span>Bài cần duyệt</span>
          {/* Sai: nhấp nháy chậm mãi (~1 nhịp/1,4s). Đúng: huy hiệu cam đứng yên, số nói đủ. */}
          <motion.span style={pending}
            animate={loud ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
            transition={loud ? { duration: dur.xl * 2, ease: ease.standard, repeat: Infinity } : { duration: dur.xs }}>
            Chờ duyệt · 3
          </motion.span>
        </div>
        <div style={{ ...line, borderTop: "1px solid var(--k-line)", paddingTop: 12 }}>
          <span className={k.muted} style={{ margin: 0 }}>Gói Miễn phí: còn 2/10 bài</span>
          {/* Sai: lắc mỗi ~2s, không bao giờ thôi. Đúng: đứng yên. */}
          <motion.button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}
            animate={loud ? { rotate: [0, -6, 6, -4, 4, 0] } : { rotate: 0 }}
            transition={loud ? { duration: dur.lg, ease: ease.standard, repeat: Infinity, repeatDelay: dur.xl * 2 } : { duration: dur.sm }}>
            Nâng cấp
          </motion.button>
        </div>
      </section>
    </div>
  );
}

/** Sai: chuông lan, "Chờ duyệt" nhấp nháy, "Nâng cấp" lắc — cả ba cùng lúc và không bao giờ dừng. */
export function Wrong() {
  return <Dashboard mode="all" />;
}

/** Đúng: chỉ chuông lan 3 nhịp rồi dừng; "Chờ duyệt" là huy hiệu cam đứng yên; "Nâng cấp" đứng yên. Reduced motion: không có vòng lan. */
export function Right() {
  return <Dashboard mode="one" />;
}
