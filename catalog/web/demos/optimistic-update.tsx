import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "./_kit";

// Giả lập server: 900ms mới trả lời; việc "Đối soát hoá đơn #1044" lỗi ở lần đầu để thấy rollback, bấm "Thử lại" thì thành công
const SERVER_MS = 900;
const tasks = [
  { id: 1, title: "Gửi báo giá cho An Phát" },
  { id: 2, title: "Cập nhật hợp đồng Q4" },
  { id: 3, title: "Đối soát hoá đơn #1044", fails: true },
];

type Row = { done: boolean; pending: boolean };

function useServerTimers() {
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
}

const rowStyle = { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", position: "relative", overflow: "hidden", cursor: "pointer" } as const;
const box = { width: 16, height: 16, borderRadius: 4, border: "2px solid var(--k-accent)", display: "grid", placeItems: "center", flex: "none" } as const;
const tick = { width: 8, height: 8, borderRadius: 2, background: "var(--k-accent)" } as const;
// Dòng là một checkbox: bấm chuột, Space hoặc Enter đều đổi trạng thái
const checkProps = (checked: boolean, onToggle: () => void) => ({
  role: "checkbox" as const,
  "aria-checked": checked,
  tabIndex: 0,
  onClick: onToggle,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); onToggle(); }
  },
});
const wrap = { position: "absolute", inset: 0, padding: 16, display: "flex", flexDirection: "column", gap: 8 } as const;
const smallBtn = { padding: "4px 10px", fontSize: 12 } as const;

/** Lỗi theo rule success-fades-error-stays: role="alert", KHÔNG tự tắt, có "Thử lại" và ✕. Vùng alert luôn có sẵn trong DOM để trình đọc màn hình bắt được nội dung mới. */
function ErrorLine({ text, onRetry, onClose }: { text: string | null; onRetry: () => void; onClose: () => void }) {
  return (
    <div role="alert" style={{ minHeight: 26, display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-danger)" }}>
      {text && (
        <>
          <span style={{ flex: 1 }}>{text}</span>
          <button className={k.btnGhost} style={smallBtn} onClick={onRetry}>Thử lại</button>
          <button className={k.btnGhost} style={smallBtn} aria-label="Đóng thông báo lỗi" onClick={onClose}>✕</button>
        </>
      )}
    </div>
  );
}

/** Bản thuần = cập nhật bi quan (pessimistic): chờ server rồi mới đổi */
export function Plain() {
  const [rows, setRows] = useState<Record<number, Row>>({});
  const [error, setError] = useState<number | null>(null);
  const later = useServerTimers();
  const toggle = (id: number, fails?: boolean) => {
    const cur = rows[id] ?? { done: false, pending: false };
    if (cur.pending) return;
    setError(null);
    setRows((r) => ({ ...r, [id]: { ...cur, pending: true } }));
    later(() => {
      setRows((r) => ({ ...r, [id]: { done: fails ? cur.done : !cur.done, pending: false } }));
      if (fails) setError(id); // lỗi ở lại tới khi người dùng Thử lại hoặc đóng
    }, SERVER_MS);
  };
  return (
    <div style={wrap}>
      <ul className={k.list}>
        {tasks.map((t) => {
          const r = rows[t.id] ?? { done: false, pending: false };
          return (
            <li key={t.id} className={k.card} style={rowStyle} {...checkProps(r.done, () => toggle(t.id, t.fails))}>
              <span style={box}>{r.done && <span style={tick} />}</span>
              <span style={{ flex: 1, textDecoration: r.done ? "line-through" : undefined, opacity: r.done ? 0.5 : 1 }}>{t.title}</span>
              {r.pending && <span className={k.muted}>Đang lưu…</span>}
            </li>
          );
        })}
      </ul>
      <ErrorLine
        text={error !== null ? "Không lưu được “Đối soát hoá đơn #1044”." : null}
        onRetry={() => error !== null && toggle(error, false)}
        onClose={() => setError(null)}
      />
    </div>
  );
}

/** Lạc quan (optimistic): đổi NGAY, server trả lỗi thì hoàn tác + nói rõ */
export function Animated() {
  const [rows, setRows] = useState<Record<number, Row>>({});
  const [error, setError] = useState<{ id: number; n: number } | null>(null);
  const later = useServerTimers();
  const toggle = (id: number, fails?: boolean) => {
    const cur = rows[id] ?? { done: false, pending: false };
    if (cur.pending) return;
    if (error?.id === id) setError(null);
    setRows((r) => ({ ...r, [id]: { done: !cur.done, pending: true } })); // hiện kết quả ngay
    later(() => {
      if (fails) {
        setRows((r) => ({ ...r, [id]: { done: cur.done, pending: false } })); // rollback về giá trị cũ
        setError({ id, n: Date.now() }); // không hẹn giờ tắt: lỗi ở lại tới khi người dùng xử lý
      } else setRows((r) => ({ ...r, [id]: { done: !cur.done, pending: false } }));
    }, SERVER_MS);
  };
  return (
    <div style={wrap}>
      <ul className={k.list}>
        {tasks.map((t) => {
          const r = rows[t.id] ?? { done: false, pending: false };
          const flashKey = error?.id === t.id ? error.n : null;
          return (
            <li key={t.id} className={k.card} style={rowStyle} {...checkProps(r.done, () => toggle(t.id, t.fails))}>
              {/* Rollback: dòng loé đỏ một nhịp để mắt tìm thấy nơi vừa bị hoàn tác (key theo lần lỗi → loé lại mỗi lần) */}
              {flashKey !== null && (
                <motion.span
                  key={flashKey}
                  aria-hidden
                  style={{ position: "absolute", inset: 0, background: "var(--k-danger)", pointerEvents: "none" }}
                  initial={{ opacity: 0.18 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: dur.xl, ease: ease.standard }}
                />
              )}
              <span style={box}>
                {/* Dấu tick: spring vì người dùng bấm trực tiếp, có thể bấm lại giữa chừng */}
                <AnimatePresence initial={false}>
                  {r.done && (
                    <motion.span
                      key="tick"
                      style={tick}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, transition: spring.snappy }}
                      exit={{ scale: 0, transition: { duration: dur.xs, ease: ease.exit } }}
                    />
                  )}
                </AnimatePresence>
              </span>
              <motion.span
                style={{ flex: 1, textDecoration: r.done ? "line-through" : undefined }}
                initial={false}
                // Đang chờ server: hơi nhạt hơn trạng thái cuối — báo "chưa chắc" mà không chặn thao tác
                animate={{ opacity: r.done ? (r.pending ? 0.65 : 0.5) : 1 }}
                transition={{ duration: dur.sm, ease: ease.standard }}
              >
                {t.title}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <ErrorLine
        text={error ? "Không lưu được “Đối soát hoá đơn #1044”. Đã hoàn tác." : null}
        onRetry={() => error && toggle(error.id, false)}
        onClose={() => setError(null)}
      />
    </div>
  );
}
