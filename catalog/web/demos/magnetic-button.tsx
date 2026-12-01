import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { spring } from "../tokens";
import { Center, k, useReduced } from "./_kit";

/** Nút đi theo 30% khoảng cách từ tâm tới con trỏ. >0.4 trông như nút "chạy trốn". */
const PULL = 0.3;
// Vùng hút rộng hơn nút một chút (padding trên wrapper đứng yên)
const zone = { padding: 28, borderRadius: 16 } as const;

export function Plain() {
  return (
    <Center>
      <div style={zone}>
        <button className={k.btn}>Bắt đầu dự án</button>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Spring làm mượt: con trỏ giật thì nút vẫn trôi êm; rời vùng thì spring kéo về tâm
  const x = useSpring(mx, spring.smooth);
  const y = useSpring(my, spring.smooth);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    // Chỉ chuột: trên cảm ứng không có hover, ngón tay chạm là bấm luôn
    if (reduce || e.pointerType !== "mouse") return;
    // Đo trên wrapper ĐỨNG YÊN, không đo trên nút đang di chuyển (tránh vòng phản hồi gây rung)
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * PULL);
    my.set((e.clientY - (r.top + r.height / 2)) * PULL);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <Center>
      <div style={zone} onPointerMove={onMove} onPointerLeave={reset}>
        <motion.button className={k.btn} style={{ x, y }}>Bắt đầu dự án</motion.button>
      </div>
    </Center>
  );
}
