import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { spring } from "../tokens";
import { Center, useReduced } from "./_kit";

/** Nghiêng tối đa 8°. >12° trông như card "lật", chữ khó đọc. */
const MAX_DEG = 8;

// perspective đặt trên wrapper đứng yên: nhỏ = méo mạnh, 800px là vừa cho vật ~220px
const wrap = { perspective: 800, width: 220, height: 132 } as const;
const cardStyle = {
  width: "100%",
  height: "100%",
  borderRadius: 14,
  padding: 16,
  boxSizing: "border-box",
  color: "var(--k-accent-fg)",
  // lint-ui-allow no-default-gradient mặt thẻ ngân hàng là hình minh hoạ vật thể, không phải nền thẻ dữ liệu
  background: "linear-gradient(135deg, var(--k-accent), var(--k-fg))",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxShadow: "0 12px 28px rgb(16 24 40 / .25)",
} as const;

function Face() {
  return (
    <>
      <strong>Thẻ Platinum</strong>
      <span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>•••• 4821</span>
    </>
  );
}

export function Plain() {
  return (
    <Center>
      <div style={wrap}>
        <div style={cardStyle}>
          <Face />
        </div>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Vị trí con trỏ chuẩn hoá 0..1 trong card; 0.5 = giữa (phẳng)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  // Con trỏ ở trên → mép trên lùi ra xa (rotateX dương). Spring làm mượt và kéo về phẳng khi rời.
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_DEG, -MAX_DEG]), spring.smooth);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_DEG, MAX_DEG]), spring.smooth);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return; // chỉ chuột; reduced motion: card đứng yên
    // Đo trên wrapper đứng yên (card đang xoay sẽ cho rect sai)
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <Center>
      <div style={wrap} onPointerMove={onMove} onPointerLeave={reset}>
        <motion.div style={{ ...cardStyle, rotateX, rotateY }}>
          <Face />
        </motion.div>
      </div>
    </Center>
  );
}
