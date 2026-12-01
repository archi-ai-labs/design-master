import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "./_kit";

const steps = [
  { title: "1. Thông tin công ty", body: "Tên, mã số thuế, địa chỉ." },
  { title: "2. Người liên hệ", body: "Email nhận hoá đơn, số điện thoại." },
  { title: "3. Xác nhận", body: "Kiểm tra lại rồi bấm Hoàn tất." },
];

function Dots({ step }: { step: number }) {
  return (
    <div style={{ display: "flex", gap: 6 }} aria-hidden>
      {steps.map((_, i) => (
        <span key={i} style={{ width: 24, height: 4, borderRadius: 2, background: i <= step ? "var(--k-accent)" : "var(--k-line)" }} />
      ))}
    </div>
  );
}

function Shell({ step, go, children }: { step: number; go: (d: 1 | -1) => void; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      <Dots step={step} />
      {/* overflow hidden: bước mới trượt vào không tràn ra ngoài khung */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }} aria-live="polite">
        {children}
      </div>
      <div className={k.row}>
        <button className={k.btnGhost} disabled={step === 0} onClick={() => go(-1)}>Quay lại</button>
        <button className={k.btn} disabled={step === steps.length - 1} onClick={() => go(1)}>Tiếp</button>
      </div>
    </div>
  );
}

function StepCard({ i }: { i: number }) {
  return (
    <>
      <strong>{steps[i].title}</strong>
      <p className={k.muted}>{steps[i].body}</p>
    </>
  );
}

export function Plain() {
  const [step, setStep] = useState(0);
  return (
    <Shell step={step} go={(d) => setStep((s) => s + d)}>
      <div className={k.card} style={{ position: "absolute", inset: 0 }}>
        <StepCard i={step} />
      </div>
    </Shell>
  );
}

// direction: +1 = tiến (bước mới vào từ phải, bước cũ ra bên trái), -1 = lùi (ngược lại).
// Dùng hàm theo `custom` để CÙNG một variant cho ra hai hướng.
const stepVariants: Variants = {
  enter: (d: number) => ({ x: d * distance.lg, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: dur.md, ease: ease.enter } },
  // Ra nhanh hơn vào; đi về phía ngược hướng bước mới tới
  exit: (d: number) => ({ x: -d * distance.lg, opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }),
};

export function Animated() {
  const [[step, direction], setState] = useState<[number, number]>([0, 1]);
  const reduce = useReduced();
  // Reduced motion: hướng = 0 → x luôn 0, chỉ còn crossfade opacity
  const d = reduce ? 0 : direction;
  return (
    <Shell step={step} go={(dir) => setState(([s]) => [s + dir, dir])}>
      {/* custom ở AnimatePresence là BẮT BUỘC: phần tử đang exit đã bị gỡ khỏi cây,
          chỉ AnimatePresence mới truyền được hướng MỚI cho nó. Thiếu → bấm Lùi ngay sau Tiến
          thì bước cũ vẫn ra theo hướng cũ. mode="wait": bước cũ ra xong bước mới mới vào. */}
      <AnimatePresence mode="wait" custom={d} initial={false}>
        <motion.div
          key={step}
          className={k.card}
          style={{ position: "absolute", inset: 0 }}
          custom={d}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <StepCard i={step} />
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}
