import { useId, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k } from "./_kit";

// Vòng focus là lớp riêng bao ngoài input (lệch 3px), chỉ đổi opacity + scale → không đụng layout, không animate boxShadow
const wrap = { position: "relative", width: 240 } as const;
const ring = {
  position: "absolute", inset: -3, borderRadius: 10,
  border: "2px solid var(--k-accent)", pointerEvents: "none",
} as const;

function Label({ id }: { id: string }) {
  return <label htmlFor={id} className={k.muted} style={{ alignSelf: "flex-start", marginLeft: 44 }}>Email công việc</label>;
}

export function Plain() {
  const [focused, setFocused] = useState(false);
  const id = useId();
  return (
    <Center>
      <Label id={id} />
      <div style={wrap}>
        {/* Bản thuần: vòng focus bật/tắt tức thì — vẫn đủ chuẩn a11y */}
        <div style={{ ...ring, opacity: focused ? 1 : 0 }} />
        <input id={id} className={k.input} placeholder="VD: ban@congty.vn" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      </div>
    </Center>
  );
}

export function Animated() {
  const [focused, setFocused] = useState(false);
  const id = useId();
  return (
    <Center>
      <Label id={id} />
      <div style={wrap}>
        <motion.div
          style={ring}
          initial={false}
          // Vào: vòng "siết" từ 1.04 về 1 → mắt bắt được viền mới. Phải xong trong 100ms: focus là phản hồi, không được trễ
          animate={focused ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
          transition={{ duration: dur.xs, ease: focused ? ease.enter : ease.exit }}
        />
        <input id={id} className={k.input} placeholder="VD: ban@congty.vn" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      </div>
    </Center>
  );
}
