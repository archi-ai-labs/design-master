import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease, spring } from "../tokens";
import { k } from "./_kit";

// Thời gian toast ở lại màn hình — không phải thời lượng animation nên không lấy từ dur.*
const TOAST_MS = 4000;
const MAX_TOASTS = 3;
const messages = ["Đã lưu bản nháp", "Đã gửi hoá đơn #1043", "Đã sao chép liên kết", "Đã xuất CSV"];

type Toast = { id: number; text: string };

function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, number>());
  // Gallery remount (Replay) → huỷ mọi timer còn treo
  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => clearTimeout(t));
  }, []);
  const remove = useCallback((id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);
  const push = () => {
    const id = nextId.current++;
    // Giữ tối đa 3: toast cũ nhất bị đẩy ra khi có cái mới
    setToasts((list) => [...list, { id, text: messages[id % messages.length] }].slice(-MAX_TOASTS));
    timers.current.set(id, window.setTimeout(() => remove(id), TOAST_MS));
  };
  return { toasts, push, remove };
}

// position:absolute → đủ điều kiện cho AnimatePresence mode="popLayout"
const stackStyle: CSSProperties = { position: "absolute", right: 12, bottom: 12, width: 200, display: "flex", flexDirection: "column", gap: 6 };
const toastStyle: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", fontSize: 13, boxShadow: "0 4px 12px rgb(16 24 40 / .12)" };
// Nút ở góc trên trái để chồng toast (góc dưới phải) không che nó
const btnStyle: CSSProperties = { position: "absolute", top: 16, left: 16 };
const closeStyle: CSSProperties = { all: "unset", cursor: "pointer", color: "var(--k-muted)", padding: "0 4px" };

export function Plain() {
  const { toasts, push, remove } = useToasts();
  return (
    <>
      <button className={k.btn} style={btnStyle} onClick={push}>Lưu</button>
      <div style={stackStyle} role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={k.card} style={toastStyle}>
            {t.text}
            <button style={closeStyle} onClick={() => remove(t.id)} aria-label="Đóng">✕</button>
          </div>
        ))}
      </div>
    </>
  );
}

export function Animated() {
  const { toasts, push, remove } = useToasts();
  return (
    <>
      <button className={k.btn} style={btnStyle} onClick={push}>Lưu</button>
      <div style={stackStyle} role="status" aria-live="polite">
        {/* popLayout: toast đang ra bị "nhấc" khỏi flow ngay → các toast còn lại dời chỗ cùng lúc, không chờ exit xong */}
        <AnimatePresence mode="popLayout" initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              className={k.card}
              style={toastStyle}
              // Vào: trồi lên 16px từ mép dưới (phía góc neo của chồng), decelerate
              initial={{ opacity: 0, y: distance.md, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
              // Ra: nhanh hơn vào, chỉ mờ + co nhẹ tại chỗ (không bay đi để khỏi kéo mắt)
              exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.sm, ease: ease.exit } }}
              // Các toast còn lại dời chỗ: spring gọn, không nảy
              transition={{ layout: spring.snappy }}
            >
              {t.text}
              <button style={closeStyle} onClick={() => remove(t.id)} aria-label="Đóng">✕</button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
