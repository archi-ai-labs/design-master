import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, useReduced } from "./_kit";

// Kích thước switch: track 44×24, núm 20, lề 2 → núm đi 20px
const TRAVEL = 20;
const track = { position: "relative", width: 44, height: 24, borderRadius: 999, background: "var(--k-line)", border: 0, padding: 0, cursor: "pointer", overflow: "hidden" } as const;
const fill = { position: "absolute", inset: 0, background: "var(--k-accent)" } as const;
const knob = { position: "absolute", top: 2, left: 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgb(0 0 0 / .25)" } as const;

/** Biên độ lắc của chuông (độ), tắt dần về 0 */
const RING = [0, 16, -13, 9, -6, 3, 0];

function BellIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function Row({ bell, children }: { bell: ReactNode; children: ReactNode }) {
  return (
    <Center>
      <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {bell}
        <span>Thông báo email</span>
        {children}
      </label>
    </Center>
  );
}

export function Plain() {
  const [on, setOn] = useState(false);
  return (
    <Row bell={<span style={{ display: "inline-grid", color: on ? "var(--k-accent)" : "var(--k-muted)" }}><BellIcon /></span>}>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        <span style={{ ...fill, opacity: on ? 1 : 0 }} />
        <span style={{ ...knob, transform: `translateX(${on ? TRAVEL : 0}px)` }} />
      </button>
    </Row>
  );
}

export function Animated() {
  const [on, setOn] = useState(false);
  const reduced = useReduced();
  // Chuông: chỉ lắc khi vừa bật (initial={false} nên tải trang không lắc); tắt thì chỉ đổi màu
  const bell = (
    <motion.span
      style={{ display: "inline-grid", transformOrigin: "50% 4px" }}
      initial={false}
      animate={{ rotate: on && !reduced ? RING : 0, color: on ? "var(--k-accent)" : "var(--k-muted)" }}
      transition={{ rotate: on ? { duration: dur.xl, ease: ease.standard } : { duration: dur.xs }, color: { duration: dur.sm, ease: ease.standard } }}
    >
      <BellIcon />
    </motion.span>
  );
  return (
    <Row bell={bell}>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        {/* Màu nền: lớp phủ accent fade tại chỗ → ease.standard */}
        <motion.span style={fill} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: dur.sm, ease: ease.standard }} />
        {/* Núm: spring vì người dùng bấm liên tục → spring nối tiếp vận tốc, không giật khi bị ngắt giữa chừng */}
        <motion.span style={knob} initial={false} animate={{ x: on ? TRAVEL : 0 }} transition={spring.snappy} />
      </button>
    </Row>
  );
}
