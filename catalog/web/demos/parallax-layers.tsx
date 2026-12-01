import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { k, useReduced } from "./_kit";

const HERO_H = 220;

/** Ba lớp của hero. Lớp càng "xa" càng tụt lại khi cuộn (y dương bù lại quãng cuộn). */
function Hero({ back, mid, front }: { back?: MotionValue<number>; mid?: MotionValue<number>; front?: MotionValue<number> }) {
  return (
    <section style={{ position: "relative", height: HERO_H, overflow: "hidden", background: "var(--k-accent)" }}>
      {/* Lớp xa: khối tròn lớn, mờ */}
      <motion.div aria-hidden style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", left: 140, top: -40, background: "rgb(255 255 255 / .14)", y: back }} />
      {/* Lớp giữa: "đồi" */}
      <motion.div aria-hidden style={{ position: "absolute", left: -40, right: -40, top: 130, height: 140, borderRadius: "50% 50% 0 0", background: "rgb(255 255 255 / .22)", y: mid }} />
      {/* Lớp gần: chữ */}
      <motion.div style={{ position: "absolute", left: 20, top: 48, color: "#fff", y: front }}>
        <h2 style={{ margin: 0, fontSize: 26 }}>Thanh toán<br />không biên giới</h2>
        <p style={{ margin: "6px 0 0", opacity: 0.8, fontSize: 13 }}>↓ Cuộn để thấy các lớp tách nhau</p>
      </motion.div>
    </section>
  );
}

function Body() {
  return (
    <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
      {["Phí 0 ₫ nội địa", "Quy đổi 30 loại tiền", "Đối soát tự động"].map((t) => (
        <div key={t} className={k.card} style={{ height: 64 }}><strong>{t}</strong></div>
      ))}
    </div>
  );
}

export function Plain() {
  // Mọi lớp cuộn cùng tốc độ: hero là một ảnh phẳng
  return (
    <div className={k.scroller} style={{ padding: 0 }}>
      <Hero />
      <Body />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  // scrollY (px) của container demo; quãng 0→HERO_H là lúc hero đang cuộn khuất
  const { scrollY } = useScroll({ container: ref });
  // Chênh lệch tốc độ vừa phải (lớp xa trễ ~45%). Tỉ lệ càng lớn càng dễ gây chóng mặt.
  // Reduced motion: [0,0] → mọi lớp đứng yên tương đối, hero cuộn như ảnh phẳng (BẮT BUỘC với parallax).
  const back = useTransform(scrollY, [0, HERO_H], reduce ? [0, 0] : [0, HERO_H * 0.45]);
  const mid = useTransform(scrollY, [0, HERO_H], reduce ? [0, 0] : [0, HERO_H * 0.2]);
  // Lớp chữ trôi lên nhanh hơn một chút → tách khỏi nền
  const front = useTransform(scrollY, [0, HERO_H], reduce ? [0, 0] : [0, -HERO_H * 0.1]);
  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <Hero back={back} mid={mid} front={front} />
      <Body />
    </div>
  );
}
