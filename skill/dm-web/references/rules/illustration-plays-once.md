<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# illustration-plays-once — Animation minh hoạ chạy một lần rồi dừng
Banner & minh hoạ · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Animation minh hoạ chạy một lần rồi dừng ở khung cuối, chỉ giữ chuyển động nghỉ rất nhẹ. Không lặp lại cả câu chuyện. Reduced motion: hiện thẳng khung cuối.

Người dùng: “phát lại nhiều quá gây mệt”

- **Liên quan:** `svg-path-draw`, `illustration-beside-text`, `no-fake-numbers`, `motion-has-purpose-and-respects-reduced`

## Quy tắc
- App phải sống động: animation minh hoạ (vẽ nét, các phần tử rơi vào chỗ, dấu ✓ hiện ra) được phép và nên có.
- Câu chuyện minh hoạ **chạy đúng một lần** khi hiện ra, rồi **dừng ở khung cuối**.
- Sau khi dừng chỉ được giữ một chuyển động nghỉ (idle) rất nhẹ: biên độ vài px hoặc đổi độ mờ, nhịp chậm, trên một phần tử nhỏ. Không lặp lại cả câu chuyện, không cho phần tử biến mất rồi xuất hiện lại.
- Luôn tôn trọng `prefers-reduced-motion`: khi bật thì hiện thẳng khung cuối, không chạy câu chuyện, không có idle.
- Thời lượng, easing lấy từ token chuyển động (`dur.*`, `ease.*`) theo phần chuyển động của skill `dm-web`.

## Vì sao
Lần đầu xem, câu chuyện minh hoạ giúp người dùng hiểu trang làm gì. Từ lần thứ hai trở đi nó chỉ là thứ chuyển động liên tục ở rìa mắt, kéo chú ý khỏi dữ liệu và gây mệt. Dừng ở khung cuối giữ được kết quả của câu chuyện (lịch đã xếp, việc đã xong). Idle rất nhẹ cho trang cảm giác còn sống mà không đòi người dùng nhìn. Người nhạy cảm với chuyển động cần tắt được hẳn.

## Sai và đúng
**Sai:** Ba bài rơi vào ô lịch, dấu ✓ tự vẽ, rồi cứ khoảng 2 giây mọi thứ biến mất và chạy lại từ đầu, mãi mãi.
**Đúng:** Cùng câu chuyện đó chạy một lần trong khoảng 1 giây. Sau đó lịch đứng yên với ba bài đã xếp, chỉ dấu ✓ nhấp nhô 1–2px rất chậm. Bật reduced motion thì thấy ngay khung cuối.
**Tại sao khác:** Bản Sai bắt mắt người dùng xem lại câu chuyện đã biết. Bản Đúng kể một lần rồi nhường chỗ cho chữ và nút "Xem lịch".

## Ngoại lệ
- Chỉ báo đang tải (spinner, skeleton shimmer) lặp được trong lúc chờ: đó là trạng thái hệ thống, không phải minh hoạ. Hết chờ thì dừng.
- Quy tắc này chỉ áp cho minh hoạ. Chuyển động lặp ngoài minh hoạ theo `motion-has-purpose-and-respects-reduced`.
- Người dùng chủ động bấm "Xem lại" (ví dụ minh hoạ hướng dẫn): chạy lại một lần nữa rồi lại dừng.

## Cách kiểm
- Tìm `repeat: Infinity`, `iteration-count: infinite`, `loop` trong code minh hoạ: mỗi chỗ phải là idle rất nhẹ (biên độ nhỏ, một phần tử) hoặc chỉ báo đang tải, không phải cả chuỗi.
- Mở trang, đợi 5 giây: minh hoạ phải đã đứng ở khung cuối.
- Bật reduced motion trong hệ điều hành rồi tải lại: thấy ngay khung cuối, không có gì chuyển động.
- Chạy `npx tsx scripts/lint-motion.ts` trên file: lặp vô hạn mà thiếu `useReducedMotion` là lỗi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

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
```

Nguồn: [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
