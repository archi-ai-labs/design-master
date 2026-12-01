import { useRef, useState, type RefObject } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "./_kit";

// Mỗi bước kể một ý, hình bên trái đổi theo. values = chiều cao tương đối 3 cột (0–1).
const steps = [
  { title: "Q1: chi phí cao", text: "Phí cổng thanh toán chiếm 3,1% doanh thu.", values: [0.9, 0.5, 0.3] },
  { title: "Q2: đổi đối tác", text: "Chuyển sang cổng mới, phí còn 1,8%.", values: [0.6, 0.7, 0.4] },
  { title: "Q3: tự động đối soát", text: "Bỏ 40 giờ đối soát tay mỗi tháng.", values: [0.35, 0.8, 0.9] },
];
const STEP_H = 200;

/** Bước đang đọc = vị trí cuộn chia đều cho số bước. Dùng chung cho Plain và Animated. */
function useActiveStep(ref: RefObject<HTMLDivElement | null>) {
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ container: ref });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  return active;
}

const layout = { display: "flex", gap: 12, padding: "0 16px" };
// Cột hình dính trên cùng trong suốt quãng cuộn của cột chữ (CSS sticky, không phải JS)
const stickyCol = { position: "sticky" as const, top: 0, height: 220, width: 140, flexShrink: 0, display: "flex", alignItems: "center" };
const chart = { width: "100%", height: 120, display: "flex", alignItems: "flex-end", gap: 8, padding: 10, boxSizing: "border-box" as const };
const barStyle = { flex: 1, height: "100%", borderRadius: 4, background: "var(--k-accent)", transformOrigin: "50% 100%" };

function Steps({ active }: { active: number }) {
  return (
    <div style={{ flex: 1 }}>
      {steps.map((s, i) => (
        <div key={s.title} style={{ height: STEP_H, display: "flex", alignItems: "center" }}>
          <div className={k.card} style={{ opacity: i === active ? 1 : 0.4 }}>
            <strong>{s.title}</strong>
            <p className={k.muted}>{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Plain() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActiveStep(ref);
  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <div style={layout}>
        <div style={stickyCol}>
          {/* Bản thuần: cột đổi chiều cao tức thì khi qua bước mới */}
          <div className={k.card} style={chart} aria-label={steps[active].title}>
            {steps[active].values.map((v, i) => (
              <div key={i} style={{ ...barStyle, transform: `scaleY(${v})` }} />
            ))}
          </div>
        </div>
        <Steps active={active} />
      </div>
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActiveStep(ref);
  const reduce = useReduced();
  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <div style={layout}>
        <div style={stickyCol}>
          <div className={k.card} style={chart} aria-label={steps[active].title}>
            {steps[active].values.map((v, i) => (
              <motion.div
                key={i}
                style={barStyle}
                initial={false}
                // Chuyển theo BƯỚC (trigger), không scrub theo từng px: người đọc dừng ở bước nào thì hình đứng yên ở đó.
                // scaleY thay cho height; mỗi cột trễ nhẹ để mắt so được cột trước–sau.
                animate={{ scaleY: v }}
                transition={reduce ? { duration: dur.xs, ease: ease.standard } : { duration: dur.lg, ease: ease.standard, delay: i * staggerStep.normal }}
              />
            ))}
          </div>
        </div>
        <Steps active={active} />
      </div>
    </div>
  );
}
