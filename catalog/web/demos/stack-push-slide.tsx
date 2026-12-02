import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, sampleItems, useReduced } from "./_kit";

type Item = (typeof sampleItems)[number];

const screen = { position: "absolute" as const, inset: 0, background: "var(--k-soft)", display: "flex", flexDirection: "column" as const };
const bar = { height: 44, flexShrink: 0, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", fontWeight: 600 };

function ListScreen({ onOpen }: { onOpen: (it: Item) => void }) {
  return (
    <>
      <div style={bar}>Hoá đơn</div>
      <ul className={k.list} style={{ padding: 12 }}>
        {sampleItems.slice(0, 3).map((it) => (
          <li key={it.id}>
            <button className={k.card} style={{ width: "100%", display: "flex", justifyContent: "space-between", font: "inherit", color: "inherit", cursor: "pointer" }} onClick={() => onOpen(it)}>
              <span>{it.title}</span>
              <span className={k.muted}>{it.meta} ›</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function DetailScreen({ item, onBack }: { item: Item; onBack: () => void }) {
  return (
    <>
      <div style={bar}>
        {/* Nút lùi ghi TÊN màn trước: cùng với hướng trượt, cho biết "đi lùi sẽ về đâu" */}
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={onBack}><span aria-hidden="true">‹ </span>Hoá đơn</button>
        {item.title}
      </div>
      <div style={{ padding: 16 }}>
        <strong style={{ fontSize: 24 }}>{item.meta}</strong>
        <p className={k.muted}>Hạn thanh toán 15/12 · Chưa thanh toán</p>
      </div>
    </>
  );
}

export function Plain() {
  const [item, setItem] = useState<Item | null>(null);
  return (
    <div style={screen}>
      {item ? <DetailScreen item={item} onBack={() => setItem(null)} /> : <ListScreen onOpen={setItem} />}
    </div>
  );
}

export function Animated() {
  const [item, setItem] = useState<Item | null>(null);
  const reduce = useReduced();
  const pushed = item !== null;
  // Push dùng dur.lg + ease.enter (màn mới "đáp xuống"); pop nhanh hơn với ease.exit
  const t = pushed ? { duration: dur.lg, ease: ease.enter } : { duration: dur.md, ease: ease.exit };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Màn dưới KHÔNG biến mất: lùi sang trái 30% (parallax nhẹ) và tối đi → vẫn "nằm dưới" chồng */}
      <motion.div
        style={screen}
        animate={{ x: pushed && !reduce ? "-30%" : 0 }}
        transition={t}
        aria-hidden={pushed}
        inert={pushed}
      >
        <ListScreen onOpen={setItem} />
        <motion.div
          style={{ position: "absolute", inset: 0, background: "rgb(16 18 24 / .18)", pointerEvents: "none" }}
          initial={false}
          animate={{ opacity: pushed ? 1 : 0 }}
          transition={t}
        />
      </motion.div>
      <AnimatePresence>
        {item && (
          <motion.div
            key="detail"
            // Bóng đổ tĩnh ở mép trái: nhấn mạnh màn mới nằm TRÊN màn cũ (không animate boxShadow)
            style={{ ...screen, boxShadow: "-8px 0 24px rgb(16 24 40 / .15)" }}
            // Reduced motion: bỏ trượt ngang, chỉ fade
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0, transition: { duration: dur.sm, ease: ease.exit } } : { x: "100%", transition: { duration: dur.md, ease: ease.exit } }}
            transition={{ duration: dur.lg, ease: ease.enter }}
          >
            <DetailScreen item={item} onBack={() => setItem(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
