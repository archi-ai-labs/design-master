import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease, spring } from "../tokens";
import { k, sampleItems } from "./_kit";

type Item = (typeof sampleItems)[number];

function useItems() {
  const [items, setItems] = useState<Item[]>(sampleItems.slice(0, 3));
  const next = useRef(1046);
  const add = () => {
    const n = next.current++;
    setItems((list) => [{ id: n, title: `Hoá đơn #${n}`, meta: "1.200.000 ₫" }, ...list]);
  };
  const remove = (id: number) => setItems((list) => list.filter((x) => x.id !== id));
  return { items, add, remove };
}

// position: relative → mode="popLayout" cần cha không phải static để đặt phần tử đang ra
const listStyle: CSSProperties = { position: "relative" };
const rowStyle: CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center" };
const xStyle: CSSProperties = { all: "unset", cursor: "pointer", color: "var(--k-muted)", padding: "0 4px" };

export function Plain() {
  const { items, add, remove } = useItems();
  return (
    <div className={k.scroller}>
      <button className={k.btn} onClick={add} style={{ marginBottom: 8 }}>+ Thêm</button>
      <ul className={k.list} style={listStyle}>
        {items.map((it) => (
          <li key={it.id} className={k.card} style={rowStyle}>
            <span>{it.title}</span>
            <button style={xStyle} onClick={() => remove(it.id)} aria-label={`Xoá ${it.title}`}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Animated() {
  const { items, add, remove } = useItems();
  return (
    // layoutScroll: container cuộn được → Motion trừ scroll offset khi đo layout
    <motion.div className={k.scroller} layoutScroll>
      <button className={k.btn} onClick={add} style={{ marginBottom: 8 }}>+ Thêm</button>
      <ul className={k.list} style={listStyle}>
        {/* popLayout: dòng bị xoá rời flow ngay, các dòng dưới trượt lên đồng thời với lúc nó mờ đi */}
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((it) => (
            <motion.li
              key={it.id} // key ổn định theo id, không dùng index
              layout
              className={k.card}
              style={rowStyle}
              // Thêm: rơi xuống 8px từ phía nút "+ Thêm", các dòng cũ bị đẩy xuống bằng layout
              initial={{ opacity: 0, y: -distance.sm }}
              animate={{ opacity: 1, y: 0, transition: { duration: dur.md, ease: ease.enter } }}
              // Xoá: mờ + co tại chỗ, nhanh hơn lúc vào
              exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.sm, ease: ease.exit } }}
              transition={{ layout: spring.snappy }}
            >
              <span>{it.title}</span>
              <button style={xStyle} onClick={() => remove(it.id)} aria-label={`Xoá ${it.title}`}>✕</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
