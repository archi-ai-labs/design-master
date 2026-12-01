import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k } from "./_kit";

// Giả lập upload: server báo tiến độ theo từng bước không đều (như thực tế), mỗi 450ms
const STEPS = [0, 8, 23, 31, 52, 60, 78, 91, 100];
const STEP_MS = 450;

function useUpload() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= STEPS.length - 1) return;
    const t = setTimeout(() => setI(i + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [i]);
  return STEPS[i];
}

const track = { position: "relative", width: 260, height: 6, borderRadius: 999, background: "var(--k-line)", overflow: "hidden" } as const;
// Thanh đầy đủ chiều rộng, thu bằng scaleX từ mép trái → chỉ transform, không animate width
const fill = { position: "absolute", inset: 0, background: "var(--k-accent)", transformOrigin: "0% 50%" } as const;

function Label({ p }: { p: number }) {
  return (
    <div style={{ width: 260, display: "flex", justifyContent: "space-between" }}>
      <span>{p < 100 ? "Đang tải lên hoa-don-q3.pdf" : "Đã tải lên hoa-don-q3.pdf"}</span>
      <span className={k.muted} style={{ fontVariantNumeric: "tabular-nums" }}>{p}%</span>
    </div>
  );
}

export function Plain() {
  const p = useUpload();
  return (
    <Center>
      <Label p={p} />
      <div style={track} role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ tải lên">
        {/* Bản thuần: thanh nhảy cóc theo từng bước */}
        <div style={{ ...fill, transform: `scaleX(${p / 100})` }} />
      </div>
    </Center>
  );
}

export function Animated() {
  const p = useUpload();
  return (
    <Center>
      <Label p={p} />
      <div style={track} role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ tải lên">
        <motion.div
          style={fill}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: p / 100 }}
          // Nội suy giữa 2 bước: dur.md (240ms) < STEP_MS → thanh luôn tới đích trước khi có bước mới, không tụt lại sau số %
          // ease.standard: đổi giá trị tại chỗ, tăng tốc nhẹ rồi chậm lại ở đích
          transition={{ duration: dur.md, ease: ease.standard }}
        />
      </div>
    </Center>
  );
}
