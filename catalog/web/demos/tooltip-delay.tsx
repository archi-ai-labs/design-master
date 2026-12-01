import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k } from "./_kit";

// Không có token cho delay: đây là "ý định hover" (hover intent), không phải thời lượng animation.
const HOVER_INTENT_MS = 500;
// Vừa đóng 1 tooltip < 300ms mà sang nút kế bên → hiện ngay (người dùng đang "quét" toolbar)
const SKIP_DELAY_MS = 300;

const tools = [
  { id: "copy", icon: "⧉", label: "Sao chép" },
  { id: "edit", icon: "✎", label: "Chỉnh sửa" },
  { id: "archive", icon: "⇩", label: "Lưu trữ" },
  { id: "del", icon: "✕", label: "Xoá" },
];

const barStyle: CSSProperties = { display: "flex", gap: 6, background: "var(--k-bg)", padding: 6, borderRadius: 10, border: "1px solid var(--k-line)" };
const slotStyle: CSSProperties = { position: "relative" };
const iconBtn: CSSProperties = { padding: "8px 11px" };
const tipStyle: CSSProperties = {
  position: "absolute", bottom: "calc(100% + 8px)", left: "50%", whiteSpace: "nowrap", pointerEvents: "none",
  background: "var(--k-fg)", color: "var(--k-bg)", fontSize: 12, padding: "4px 8px", borderRadius: 6,
};

function useHoverIntent() {
  const [shown, setShown] = useState<string | null>(null);
  const shownRef = useRef<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const lastClose = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const set = (v: string | null) => { shownRef.current = v; setShown(v); };
  const open = (id: string, immediate = false) => {
    clearTimeout(timer.current);
    const warm = performance.now() - lastClose.current < SKIP_DELAY_MS;
    // Focus bằng bàn phím: hiện ngay; hover lần đầu: chờ ý định
    if (immediate || warm) set(id);
    else timer.current = window.setTimeout(() => set(id), HOVER_INTENT_MS);
  };
  const close = () => {
    clearTimeout(timer.current);
    if (shownRef.current) lastClose.current = performance.now();
    set(null);
  };
  return { shown, open, close };
}

export function Plain() {
  // Bản thuần: hiện/ẩn tức thì theo hover, không delay, không fade
  const [shown, setShown] = useState<string | null>(null);
  return (
    <Center>
      <div style={barStyle}>
        {tools.map((t) => (
          <span key={t.id} style={slotStyle}>
            <button className={k.btnGhost} style={iconBtn} aria-label={t.label}
              onMouseEnter={() => setShown(t.id)} onMouseLeave={() => setShown(null)}
              onFocus={() => setShown(t.id)} onBlur={() => setShown(null)}>
              {t.icon}
            </button>
            {shown === t.id && <span role="tooltip" style={{ ...tipStyle, transform: "translateX(-50%)" }}>{t.label}</span>}
          </span>
        ))}
      </div>
      <p className={k.muted}>Rê chuột qua các nút</p>
    </Center>
  );
}

export function Animated() {
  const { shown, open, close } = useHoverIntent();
  return (
    <Center>
      <div style={barStyle}>
        {tools.map((t) => (
          <span key={t.id} style={slotStyle}>
            <button className={k.btnGhost} style={iconBtn} aria-label={t.label}
              onMouseEnter={() => open(t.id)} onMouseLeave={close}
              onFocus={() => open(t.id, true)} onBlur={close}
              onKeyDown={(e) => e.key === "Escape" && close()}>
              {t.icon}
            </button>
            <AnimatePresence>
              {shown === t.id && (
                <motion.span
                  role="tooltip"
                  // x -50% để căn giữa; Motion ghép chung với y
                  style={{ ...tipStyle, x: "-50%" }}
                  initial={{ opacity: 0, y: distance.nudge }}
                  animate={{ opacity: 1, y: 0, transition: { duration: dur.sm, ease: ease.enter } }}
                  // Ra rất nhanh, chỉ opacity: tooltip không được "đọng" lại che nội dung
                  exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}
                >
                  {t.label}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        ))}
      </div>
      <p className={k.muted}>Rê chuột qua các nút</p>
    </Center>
  );
}
