import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { k, sampleItems, useReduced } from "./_kit";

// Header cao 88px, gọn lại còn 52px. Phần chênh (36px) KHÔNG animate height:
// header là sticky với top âm → 36px trên cùng tự cuộn khuất theo trình duyệt (0 reflow).
const FULL = 88;
const COMPACT = 52;
const COLLAPSE = FULL - COMPACT;

const rows = [...sampleItems, ...sampleItems.map((r) => ({ ...r, id: r.id + 10 }))];

const headerStyle = {
  position: "sticky" as const,
  zIndex: 1,
  height: FULL,
  boxSizing: "border-box" as const,
  padding: "0 16px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "flex-end",
  background: "var(--k-bg)",
};

function List() {
  return (
    <ul className={k.list} style={{ padding: 16 }}>
      {rows.map((r) => (
        <li key={r.id} className={k.card} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{r.title}</span>
          <span className={k.muted}>{r.meta}</span>
        </li>
      ))}
    </ul>
  );
}

export function Plain() {
  // Header cố định 88px: luôn chiếm 40% chiều cao khung 220px
  return (
    <div className={k.scroller} style={{ padding: 0 }}>
      <header style={{ ...headerStyle, top: 0, borderBottom: "1px solid var(--k-line)" }}>
        <p className={k.muted}>Tháng 11 · 8 hoá đơn</p>
        <div style={{ height: COMPACT, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Hoá đơn</h2>
          <button className={k.btn}>Tạo</button>
        </div>
      </header>
      <List />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  // scrollY tính bằng px trong container của demo (không phải window)
  const { scrollY } = useScroll({ container: ref });
  // Tiêu đề thu nhỏ đúng trong quãng 36px header đang gọn lại — gắn cuộn nên tự "dừng" khi người dùng dừng.
  // Reduced motion: bỏ scale (header vẫn gọn lại vì đó là cuộn native), chỉ giữ đổi opacity.
  const titleScale = useTransform(scrollY, [0, COLLAPSE], reduce ? [1, 1] : [1, 0.8]);
  const eyebrowOpacity = useTransform(scrollY, [0, COLLAPSE * 0.6], [1, 0]);
  // Viền đáy chỉ hiện khi header đã gọn: báo "nội dung đang cuộn bên dưới"
  const lineOpacity = useTransform(scrollY, [COLLAPSE - 8, COLLAPSE], [0, 1]);

  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <header style={{ ...headerStyle, top: -COLLAPSE }}>
        <motion.p className={k.muted} style={{ opacity: eyebrowOpacity }}>Tháng 11 · 8 hoá đơn</motion.p>
        <div style={{ height: COMPACT, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* transformOrigin trái: chữ co về phía mép, không trôi vào giữa */}
          <motion.h2 style={{ margin: 0, fontSize: 22, scale: titleScale, transformOrigin: "0% 50%" }}>Hoá đơn</motion.h2>
          <button className={k.btn}>Tạo</button>
        </div>
        <motion.div
          aria-hidden
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 1, background: "var(--k-line)", opacity: lineOpacity }}
        />
      </header>
      <List />
    </div>
  );
}
