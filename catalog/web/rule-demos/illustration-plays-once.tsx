import { useId } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "../demos/_kit";

/**
 * Câu chuyện minh hoạ: ba bài rơi vào ô lịch, rồi vòng tròn và dấu ✓ tự vẽ (xem hiệu ứng svg-path-draw).
 * Cùng một câu chuyện cho cả hai bản; chỉ khác: lặp lại mãi (Sai) hay chạy một lần rồi nghỉ (Đúng).
 */
type Mode = "loop" | "once" | "still";

const SLOTS = [
  { x: 10, y: 34 }, { x: 42, y: 34 }, { x: 74, y: 34 },
  { x: 10, y: 62 }, { x: 42, y: 62 }, { x: 74, y: 62 },
];
const POSTS = [
  { slot: 0, color: "var(--k-accent)" },
  { slot: 4, color: "var(--k-fg)" },
  { slot: 2, color: "var(--k-muted)" },
];

/** Mốc thời gian: các bài cách nhau dur.sm; vòng tròn bắt đầu khi bài cuối gần đáp; ✓ vẽ khi vòng gần khép. Tổng ≈ 1s. */
const at = {
  post: (i: number) => i * dur.sm,
  ring: 2 * dur.sm + dur.md,
  tick: 2 * dur.sm + dur.md * 2,
};
const STORY_END = at.tick + dur.md;
/** Chu kỳ lặp của bản Sai: câu chuyện chạy lại sau mỗi ~2s */
const LOOP = dur.xl * 3;
/** Nhịp nghỉ của bản Đúng: rất chậm, biên độ nhỏ. Không phải transition UI nên dài hơn dur.xl là chủ ý. */
const IDLE = dur.xl * 4;

function play(mode: Mode, delay: number, d: number) {
  if (mode === "loop") return { duration: d, ease: ease.standard, delay, repeat: Infinity, repeatDelay: LOOP - d };
  return { duration: d, ease: ease.standard, delay };
}

function Illustration({ mode }: { mode: Mode }) {
  // "still" = reduced motion: hiện thẳng khung cuối, không chạy gì
  const from = <T,>(v: T) => (mode === "still" ? false : v);
  return (
    <svg viewBox="0 0 120 100" width={120} height={100} aria-hidden="true" style={{ flex: "none" }}>
      {/* Khung lịch */}
      <rect x={4} y={8} width={104} height={84} rx={8} fill="var(--k-bg)" stroke="var(--k-line)" />
      <rect x={4} y={8} width={104} height={18} rx={8} fill="var(--k-soft)" />
      {SLOTS.map((s, i) => <rect key={i} x={s.x} y={s.y} width={28} height={22} rx={4} fill="var(--k-soft)" />)}
      {/* Bài rơi vào ô */}
      {POSTS.map((p, i) => (
        <motion.g key={i} initial={from({ opacity: 0, y: -distance.sm })} animate={{ opacity: 1, y: 0 }} transition={play(mode, at.post(i), dur.md)}>
          <rect x={SLOTS[p.slot].x} y={SLOTS[p.slot].y} width={28} height={22} rx={4} fill={p.color} />
          <rect x={SLOTS[p.slot].x + 5} y={SLOTS[p.slot].y + 6} width={18} height={3} rx={1.5} fill="var(--k-bg)" opacity={0.85} />
        </motion.g>
      ))}
      {/* Dấu hoàn tất: nghỉ rất nhẹ sau khi câu chuyện xong (chỉ bản Đúng, không reduced motion) */}
      <motion.g
        animate={mode === "once" ? { y: -distance.nudge / 2 } : undefined}
        transition={mode === "once" ? { duration: IDLE, ease: ease.standard, delay: STORY_END, repeat: Infinity, repeatType: "mirror" } : undefined}
      >
        <circle cx={100} cy={80} r={15} fill="var(--k-bg)" />
        <motion.circle cx={100} cy={80} r={13} fill="none" stroke="var(--k-ok)" strokeWidth={2.5}
          initial={from({ pathLength: 0 })} animate={{ pathLength: 1 }} transition={play(mode, at.ring, dur.lg)} />
        <motion.path d="M94 80 L98.5 84.5 L106 76" fill="none" stroke="var(--k-ok)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
          initial={from({ pathLength: 0 })} animate={{ pathLength: 1 }} transition={play(mode, at.tick, dur.md)} />
      </motion.g>
    </svg>
  );
}

function Card({ mode }: { mode: Mode }) {
  const id = useId();
  return (
    <Center>
      <section className={k.card} aria-labelledby={id} style={{ display: "flex", gap: 14, alignItems: "center", width: "100%", boxSizing: "border-box" }}>
        <Illustration mode={mode} />
        <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
          <strong id={id}>Lịch tuần đã sẵn sàng</strong>
          <p className={k.muted} style={{ margin: 0 }}>Ba bài đã vào lịch. Bạn duyệt trước thứ Hai là kịp đăng.</p>
          <button className={k.btn} style={{ marginTop: 4 }}>Xem lịch</button>
        </div>
      </section>
    </Center>
  );
}

/** Sai: cả câu chuyện lặp lại mãi, mỗi ~2s bài lại biến mất rồi rơi xuống, ✓ lại vẽ lại. */
export function Wrong() {
  return <Card mode="loop" />;
}

/** Đúng: chạy một lần, dừng ở khung cuối, chỉ còn ✓ nhấp nhô rất nhẹ. Reduced motion: hiện thẳng khung cuối. */
export function Right() {
  const reduce = useReduced();
  return <Card mode={reduce ? "still" : "once"} />;
}
