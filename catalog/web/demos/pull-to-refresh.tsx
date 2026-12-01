import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "./_kit";

// Danh sách đi quá 48px (≈96px tay kéo với elastic 0.5) rồi thả = làm mới. Trong lúc tải, dừng ở 40px để chừa chỗ cho chỉ báo
const THRESHOLD = 48;
const HOLD = 40;
const REFRESH_MS = 1200;

const initial = ["Đơn #2041 · Đang giao", "Đơn #2038 · Đã giao", "Đơn #2033 · Đã giao"];

function useRefresh() {
  const [items, setItems] = useState(initial);
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<number>(undefined);
  const next = useRef(2042); // số đơn mới, tăng dần → key luôn duy nhất
  useEffect(() => () => clearTimeout(timer.current), []);
  const refresh = (done?: () => void) => {
    if (refreshing) return;
    setRefreshing(true);
    timer.current = window.setTimeout(() => {
      setItems((xs) => [`Đơn #${next.current++} · Mới đặt`, ...xs].slice(0, 4));
      setRefreshing(false);
      done?.();
    }, REFRESH_MS);
  };
  return { items, refreshing, refresh };
}

const box = { position: "absolute", inset: 0, overflow: "hidden" } as const;
const header = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", position: "relative", zIndex: 1, background: "var(--k-soft)" } as const;
const indicator = { position: "absolute", top: 44, left: 0, right: 0, display: "grid", placeItems: "center", height: 40, color: "var(--k-muted)", fontSize: 12 } as const;
const listStyle = { padding: "0 16px", background: "var(--k-soft)", position: "relative" } as const;

function Rows({ items }: { items: string[] }) {
  return (
    <ul className={k.list}>
      {items.map((t) => (
        <li key={t} className={k.card} style={{ padding: "8px 14px" }}>{t}</li>
      ))}
    </ul>
  );
}

/** Bản thuần: không có cử chỉ kéo, chỉ có nút làm mới; danh sách đổi tức thì */
export function Plain() {
  const { items, refreshing, refresh } = useRefresh();
  return (
    <div style={box}>
      <div style={header}>
        <strong>Đơn hàng</strong>
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={() => refresh()} disabled={refreshing}>
          {refreshing ? "Đang tải…" : "↻ Làm mới"}
        </button>
      </div>
      <div style={listStyle}><Rows items={items} /></div>
    </div>
  );
}

export function Animated() {
  const { items, refreshing, refresh } = useRefresh();
  const reduce = useReduced();
  const y = useMotionValue(0);
  // Chỉ báo gắn trực tiếp vào khoảng kéo: mũi tên xoay dần tới 180° và rõ dần khi gần ngưỡng → người dùng thấy "còn bao xa"
  const arrowRotate = useTransform(y, [0, THRESHOLD], [0, 180]);
  const arrowOpacity = useTransform(y, [0, THRESHOLD], [0, 1]);
  const [armed, setArmed] = useState(false);
  const armedRef = useRef(false);

  // Thả tay: tay vừa rời → dùng spring (nối tiếp vận tốc của cú thả)
  const settle = (to: number) => animate(y, to, spring.smooth);
  const start = () => {
    settle(HOLD);
    refresh(() => settle(0));
  };
  // Ngưỡng tính theo quãng danh sách THỰC SỰ đi (y), không theo quãng tay kéo — cái người dùng nhìn thấy mới là cái đo
  const onDrag = () => {
    armedRef.current = y.get() >= THRESHOLD;
    setArmed(armedRef.current);
  };
  const onDragEnd = () => {
    setArmed(false);
    if (armedRef.current && !refreshing) start();
    else settle(0);
  };

  return (
    <div style={box}>
      <div style={header}>
        <strong>Đơn hàng</strong>
        {/* Cử chỉ phải có đường thay thế bằng một lần bấm (WCAG 2.5.1) → vẫn giữ nút */}
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={start} disabled={refreshing}>
          {refreshing ? "Đang tải…" : "↻ Làm mới"}
        </button>
      </div>
      <div style={indicator} aria-hidden>
        {refreshing ? (
          // Reduced motion: không xoay, chữ "Đang tải…" trên nút đã đủ báo trạng thái
          <motion.span
            style={{ display: "inline-block", fontSize: 18 }}
            animate={reduce ? undefined : { rotate: 360 }}
            // Lặp vô hạn đều → ease.linear hợp lệ
            transition={{ repeat: Infinity, duration: dur.xl, ease: ease.linear }}
          >
            ↻
          </motion.span>
        ) : (
          <motion.span style={{ rotate: arrowRotate, opacity: arrowOpacity, fontSize: 18 }}>↓</motion.span>
        )}
        {!refreshing && <span style={{ position: "absolute", bottom: 0 }}>{armed ? "Thả để làm mới" : ""}</span>}
      </div>
      <motion.div
        style={{ ...listStyle, y, touchAction: "none", cursor: "grab" }}
        drag={refreshing ? false : "y"}
        // Không cho kéo lên; kéo xuống có lực cản (elastic 0.5): đi được nửa quãng tay kéo → cảm giác "kéo dây"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        dragMomentum={false}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
      >
        <Rows items={items} />
      </motion.div>
    </div>
  );
}
