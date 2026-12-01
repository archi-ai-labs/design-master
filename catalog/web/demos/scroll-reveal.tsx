import { useRef } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "./_kit";

const sections = ["Tính năng", "Bảo mật", "Tích hợp", "Bảng giá", "Khách hàng"];

export function Plain() {
  return (
    <div className={k.scroller}>
      <p className={k.muted}>↓ Cuộn xuống</p>
      {sections.map((s) => (
        <div key={s} className={k.card} style={{ marginBottom: 72 }}>
          <strong>{s}</strong>
          <p className={k.muted}>Nội dung mô tả ngắn cho section.</p>
        </div>
      ))}
    </div>
  );
}

export function Animated() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  return (
    <div ref={root} className={k.scroller}>
      <p className={k.muted}>↓ Cuộn xuống</p>
      {sections.map((s) => (
        <motion.div
          key={s}
          className={k.card}
          style={{ marginBottom: 72 }}
          // Reduced motion: chỉ fade, không dịch chuyển
          initial={{ opacity: 0, y: reduce ? 0 : distance.md }}
          whileInView={{ opacity: 1, y: 0 }}
          // once: chỉ chạy lần đầu; amount: chạy khi 40% phần tử đã vào khung
          viewport={{ root, once: true, amount: 0.4 }}
          transition={{ duration: dur.lg, ease: ease.enter }}
        >
          <strong>{s}</strong>
          <p className={k.muted}>Nội dung mô tả ngắn cho section.</p>
        </motion.div>
      ))}
    </div>
  );
}
