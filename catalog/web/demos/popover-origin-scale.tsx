import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k } from "./_kit";

type Spot = { id: string; label: string; btn: CSSProperties; pop: CSSProperties; origin: string; items: string[] };

// Mỗi popover mở ra từ góc gần trigger nhất: transformOrigin = điểm neo
const spots: Spot[] = [
  { id: "filter", label: "Bộ lọc ▾", btn: { top: 16, left: 16 }, pop: { top: 54, left: 16 }, origin: "top left", items: ["Đã thanh toán", "Chờ duyệt", "Quá hạn"] },
  { id: "more", label: "Thêm ▴", btn: { bottom: 16, right: 16 }, pop: { bottom: 54, right: 16 }, origin: "bottom right", items: ["Xuất CSV", "In", "Lưu trữ"] },
];

const popStyle: CSSProperties = { position: "absolute", width: 150, padding: 6, zIndex: 2 };
const itemStyle: CSSProperties = { padding: "6px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer" };
// Lớp trong suốt bắt click ra ngoài để đóng
const outsideStyle: CSSProperties = { position: "absolute", inset: 0, zIndex: 1 };

function Menu({ items }: { items: string[] }) {
  return (
    <ul className={k.list} style={{ gap: 0 }} role="menu">
      {items.map((t) => <li key={t} role="menuitem" style={itemStyle}>{t}</li>)}
    </ul>
  );
}

export function Plain() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      {spots.map((s) => (
        <button key={s.id} className={k.btnGhost} style={{ position: "absolute", ...s.btn }} aria-expanded={open === s.id} onClick={() => setOpen(s.id)}>
          {s.label}
        </button>
      ))}
      {open && <div style={outsideStyle} onClick={() => setOpen(null)} />}
      {spots.map((s) => open === s.id && (
        <div key={s.id} className={k.panel} style={{ ...popStyle, ...s.pop }}>
          <Menu items={s.items} />
        </div>
      ))}
    </>
  );
}

export function Animated() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      {spots.map((s) => (
        <button key={s.id} className={k.btnGhost} style={{ position: "absolute", ...s.btn }} aria-expanded={open === s.id} onClick={() => setOpen(s.id)}>
          {s.label}
        </button>
      ))}
      {open && <div style={outsideStyle} onClick={() => setOpen(null)} />}
      <AnimatePresence>
        {spots.map((s) => open === s.id && (
          <motion.div
            key={s.id}
            className={k.panel}
            // transformOrigin đặt ở góc phía trigger: popover "nở ra từ" nút, không phóng từ tâm
            style={{ ...popStyle, ...s.pop, transformOrigin: s.origin }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: dur.sm, ease: ease.exit } }}
          >
            <Menu items={s.items} />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
