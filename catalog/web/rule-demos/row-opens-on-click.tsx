import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demos/_kit";

const SESSIONS = [
  { name: "design-master", meta: "14:02 · 38 lượt" },
  { name: "dev-toolkit-mac", meta: "11:20 · 12 lượt" },
  { name: "tronsave-new-ui", meta: "Hôm qua · 5 lượt" },
];

const list = { listStyle: "none", margin: 0, padding: 14, display: "grid", gap: 4 } as const;
const row = { display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, fontSize: 13, width: "100%", boxSizing: "border-box", textAlign: "left", border: 0, background: "none", color: "var(--k-fg)" } as const;

function Name({ name, meta }: { name: string; meta: string }) {
  return (
    <span style={{ flex: 1, minWidth: 0 }}>
      <span style={{ display: "block", fontWeight: 600 }}>{name}</span>
      <span className={k.muted} style={{ display: "block", margin: 0 }}>{meta}</span>
    </span>
  );
}

/** Sai: mỗi hàng có nút "Open" nhỏ ở cuối; bấm vào tên không làm gì. */
export function Wrong() {
  return (
    <ul style={list}>
      {SESSIONS.map((s) => (
        <li key={s.name} style={row}>
          <Name {...s} />
          <button type="button" className={k.btnGhost} style={{ padding: "4px 10px", fontSize: 12 }}>Open</button>
        </li>
      ))}
    </ul>
  );
}

/** Đúng: cả hàng là nút; hover/focus thì nổi lên và "Mở ›" trượt vào; bấm thì lún nhẹ. */
export function Right() {
  const reduced = useReduced();
  const t = { duration: dur.sm, ease: ease.standard };
  return (
    <ul style={list}>
      {SESSIONS.map((s) => (
        <li key={s.name}>
          <motion.button
            type="button" aria-label={`Mở phiên ${s.name}`} style={{ ...row, cursor: "pointer" }}
            initial="rest" animate="rest" whileHover="active" whileFocus="active" whileTap="press"
            variants={{
              rest: { y: 0, scale: 1, backgroundColor: "rgb(0 0 0 / 0)" },
              active: { y: reduced ? 0 : -distance.nudge / 2, scale: 1, backgroundColor: "var(--k-soft)" },
              press: { y: 0, scale: reduced ? 1 : 0.99, backgroundColor: "var(--k-soft)" },
            }}
            transition={t}
          >
            <Name {...s} />
            <motion.span
              aria-hidden="true" style={{ fontSize: 12, fontWeight: 700 }}
              variants={{ rest: { opacity: 0, x: reduced ? 0 : -distance.sm }, active: { opacity: 1, x: 0 }, press: { opacity: 1, x: 0 } }}
              transition={t}
            >
              Mở ›
            </motion.span>
          </motion.button>
        </li>
      ))}
    </ul>
  );
}
