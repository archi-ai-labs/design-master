import { motion, stagger } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, sampleItems, useReduced } from "./_kit";

const rowStyle = { display: "flex", justifyContent: "space-between" };

export function Plain() {
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {sampleItems.map((it) => (
          <li key={it.id} className={k.card} style={rowStyle}>
            <span>{it.title}</span>
            <span className={k.muted}>{it.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  return (
    <div className={k.scroller}>
      <motion.ul
        className={k.list}
        initial="hidden"
        animate="show"
        // Cha chỉ điều phối nhịp: mỗi dòng trễ 50ms so với dòng trước (4 dòng → tổng trễ 150ms)
        variants={{ hidden: {}, show: { transition: { delayChildren: stagger(staggerStep.normal) } } }}
      >
        {sampleItems.map((it) => (
          <motion.li
            key={it.id}
            className={k.card}
            style={rowStyle}
            // Reduced motion: bỏ dịch chuyển, chỉ fade
            variants={{
              hidden: { opacity: 0, y: reduce ? 0 : distance.sm },
              show: { opacity: 1, y: 0, transition: { duration: dur.md, ease: ease.enter } },
            }}
          >
            <span>{it.title}</span>
            <span className={k.muted}>{it.meta}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
