import { useEffect, useState } from "react";
import { AnimatePresence, motion, stagger } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, sampleItems } from "./_kit";

// Giả lập tải dữ liệu 1.2s; Replay = tải lại
const LOAD_MS = 1200;

function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, []);
  return loaded;
}

const box = { position: "absolute", inset: 0, padding: 16 } as const;
const rowStyle = { display: "flex", justifyContent: "space-between", padding: "8px 14px" } as const;
// Chỗ giữ "Đang tải" nằm chồng lên cùng vị trí → hai lớp crossfade, không đẩy layout
const loadingStyle = { position: "absolute", inset: 0, display: "grid", placeItems: "center" } as const;

export function Plain() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      {loaded ? (
        <ul className={k.list}>
          {sampleItems.map((it) => (
            <li key={it.id} className={k.card} style={rowStyle}>
              <span>{it.title}</span>
              <span className={k.muted}>{it.meta}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={k.muted} style={loadingStyle}>Đang tải hoá đơn…</p>
      )}
    </div>
  );
}

const listVariants = {
  hidden: {},
  // Stagger rất chặt (30ms × 4 = 90ms tổng): đọc như một khối hiện ra có nhịp, không bắt chờ từng dòng
  show: { transition: { delayChildren: stagger(staggerStep.tight) } },
};
const itemVariants = {
  hidden: { opacity: 0 },
  // Chỉ opacity, không dịch chuyển: nội dung đã ở đúng chỗ, chỉ là "hiện rõ"
  show: { opacity: 1, transition: { duration: dur.md, ease: ease.enter } },
};

export function Animated() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      <AnimatePresence initial={false}>
        {loaded ? (
          <motion.ul key="list" className={k.list} variants={listVariants} initial="hidden" animate="show">
            {sampleItems.map((it) => (
              <motion.li key={it.id} className={k.card} style={rowStyle} variants={itemVariants}>
                <span>{it.title}</span>
                <span className={k.muted}>{it.meta}</span>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          // Chữ "Đang tải" rời đi nhanh hơn nội dung vào (ra < vào)
          <motion.p key="loading" className={k.muted} style={loadingStyle} exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}>
            Đang tải hoá đơn…
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
