import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "./_kit";

type Status = "paid" | "due";
const invoices: { id: number; status: Status }[] = [
  { id: 1042, status: "paid" }, { id: 1043, status: "due" }, { id: 1044, status: "paid" },
  { id: 1045, status: "due" }, { id: 1046, status: "paid" }, { id: 1047, status: "paid" }, { id: 1048, status: "due" },
];
const filters: { id: "all" | Status; label: string }[] = [
  { id: "all", label: "Tất cả" }, { id: "paid", label: "Đã trả" }, { id: "due", label: "Chờ trả" },
];

const wrap: CSSProperties = { position: "absolute", inset: 0, padding: 16, display: "flex", flexDirection: "column", gap: 10 };
// position: relative → yêu cầu của mode="popLayout"
const grid: CSSProperties = { position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 };
const tile: CSSProperties = { padding: "8px 10px", fontSize: 13, display: "flex", alignItems: "center", gap: 6 };
const chipOn: CSSProperties = { background: "var(--k-accent)", color: "var(--k-accent-fg)", borderColor: "var(--k-accent)" };
const dot = (s: Status): CSSProperties => ({ width: 7, height: 7, borderRadius: 4, background: s === "paid" ? "var(--k-ok)" : "var(--k-danger)" });

function useFilter() {
  const [f, setF] = useState<"all" | Status>("all");
  const shown = invoices.filter((x) => f === "all" || x.status === f);
  const chips = (
    <div style={{ display: "flex", gap: 6 }}>
      {filters.map((c) => (
        <button key={c.id} className={k.chip} style={f === c.id ? chipOn : undefined} aria-pressed={f === c.id} onClick={() => setF(c.id)}>
          {c.label}
        </button>
      ))}
    </div>
  );
  return { shown, chips };
}

export function Plain() {
  const { shown, chips } = useFilter();
  return (
    <div style={wrap}>
      {chips}
      <div style={grid}>
        {shown.map((x) => (
          <div key={x.id} className={k.card} style={tile}><span style={dot(x.status)} />#{x.id}</div>
        ))}
      </div>
    </div>
  );
}

export function Animated() {
  const { shown, chips } = useFilter();
  return (
    <div style={wrap}>
      {chips}
      <div style={grid}>
        {/* popLayout: ô bị lọc bỏ rời lưới ngay, ô còn lại trượt vào chỗ trống cùng lúc → 1 nhịp duy nhất */}
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((x) => (
            <motion.div
              key={x.id} // key = id hoá đơn: cùng một ô được theo dõi qua mọi lần lọc
              layout
              className={k.card}
              style={tile}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.sm, ease: ease.exit } }}
              // Ô còn lại dời chỗ: spring gọn không nảy — người dùng cần đọc kết quả, không cần xem nhảy múa
              transition={{ layout: spring.snappy }}
            >
              <span style={dot(x.status)} />#{x.id}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
