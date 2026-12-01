import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center } from "./_kit";

// Kích thước switch: track 44×24, núm 20, lề 2 → núm đi 20px
const TRAVEL = 20;
const track = { position: "relative", width: 44, height: 24, borderRadius: 999, background: "var(--k-line)", border: 0, padding: 0, cursor: "pointer", overflow: "hidden" } as const;
const fill = { position: "absolute", inset: 0, background: "var(--k-accent)" } as const;
const knob = { position: "absolute", top: 2, left: 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgb(0 0 0 / .25)" } as const;

function Row({ children }: { children: ReactNode }) {
  return (
    <Center>
      <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>Thông báo email</span>
        {children}
      </label>
    </Center>
  );
}

export function Plain() {
  const [on, setOn] = useState(false);
  return (
    <Row>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        <span style={{ ...fill, opacity: on ? 1 : 0 }} />
        <span style={{ ...knob, transform: `translateX(${on ? TRAVEL : 0}px)` }} />
      </button>
    </Row>
  );
}

export function Animated() {
  const [on, setOn] = useState(false);
  return (
    <Row>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        {/* Màu nền: lớp phủ accent fade tại chỗ → ease.standard */}
        <motion.span style={fill} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: dur.sm, ease: ease.standard }} />
        {/* Núm: spring vì người dùng bấm liên tục → spring nối tiếp vận tốc, không giật khi bị ngắt giữa chừng */}
        <motion.span style={knob} initial={false} animate={{ x: on ? TRAVEL : 0 }} transition={spring.snappy} />
      </button>
    </Row>
  );
}
