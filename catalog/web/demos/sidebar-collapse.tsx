import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "./_kit";

const nav = [
  { icon: "▦", label: "Tổng quan" },
  { icon: "◧", label: "Hoá đơn" },
  { icon: "◉", label: "Khách hàng" },
  { icon: "⚙", label: "Cài đặt" },
];
const W_OPEN = 140;
const W_CLOSED = 48;

const asideStyle = { flexShrink: 0, display: "flex", flexDirection: "column" as const, gap: 4, padding: 8, background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", overflow: "hidden" };
const itemStyle = { display: "flex", alignItems: "center", gap: 10, height: 32, padding: "0 8px", borderRadius: 6, whiteSpace: "nowrap" as const, fontSize: 13 };
const iconStyle = { width: 16, textAlign: "center" as const, flexShrink: 0 };
// Nút thu gọn theo rule recognizable-icons: nút tròn có viền, chevron, vắt qua giữa mép phải sidebar.
// Nằm NGOÀI <aside> (aside có overflow: hidden) nên không bị cắt nửa.
const TOGGLE = 24;
const toggleStyle = (open: boolean): CSSProperties => ({
  position: "absolute", zIndex: 3, top: "50%", marginTop: -TOGGLE / 2, left: (open ? W_OPEN : W_CLOSED) - TOGGLE / 2,
  width: TOGGLE, height: TOGGLE, padding: 0, borderRadius: "50%", border: "1px solid var(--k-line)",
  background: "var(--k-bg)", color: "var(--k-fg)", font: "600 14px/1 inherit", display: "grid", placeItems: "center",
  cursor: "pointer", boxShadow: "0 1px 3px rgb(16 24 40 / .12)",
});
// Chevron chỉ hướng sidebar sẽ đi: ‹ khi đang mở (thu vào), › khi đang thu (mở ra)
const toggleProps = (open: boolean, sideId: string, onToggle: () => void) => ({
  style: toggleStyle(open),
  "aria-expanded": open,
  "aria-controls": sideId,
  "aria-label": open ? "Thu gọn thanh bên" : "Mở rộng thanh bên",
  onClick: onToggle,
});

function Main() {
  return (
    <div className={k.card} style={{ margin: 12 }}>
      <strong>Doanh thu tháng 11</strong>
      <p className={k.muted}>48,2 tr ₫ · tăng 12% so với tháng 10</p>
    </div>
  );
}

export function Plain() {
  const [open, setOpen] = useState(true);
  const sideId = useId();
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      <aside id={sideId} style={{ ...asideStyle, width: open ? W_OPEN : W_CLOSED }}>
        {nav.map((n) => (
          <div key={n.label} style={itemStyle} title={n.label}>
            <span style={iconStyle}>{n.icon}</span>
            {open && <span>{n.label}</span>}
          </div>
        ))}
      </aside>
      <button {...toggleProps(open, sideId, () => setOpen(!open))}>{open ? "‹" : "›"}</button>
      <div style={{ flex: 1, minWidth: 0 }}><Main /></div>
    </div>
  );
}

export function Animated() {
  const [open, setOpen] = useState(true);
  const reduce = useReduced();
  // Spring snappy: có thể bấm liên tục, spring nối tiếp vận tốc thay vì giật về đầu.
  const layoutT = spring.snappy;
  // Reduced motion: tắt layout animation → đổi bề rộng tức thì (thông tin vẫn đổi, chỉ bỏ chuyển động)
  const box = reduce ? false : true;
  const pos = reduce ? false : "position";
  const sideId = useId();
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      {/* KHÔNG animate width. Đổi width bằng style, prop `layout` đo trước/sau rồi
          tween bằng transform (FLIP) → không reflow mỗi frame. */}
      <motion.aside id={sideId} layout={box} transition={layoutT} style={{ ...asideStyle, width: open ? W_OPEN : W_CLOSED }}>
        {nav.map((n) => (
          // layout="position": icon chỉ dịch vị trí, không bị kéo méo theo scale của sidebar cha
          <motion.div key={n.label} layout={pos} transition={layoutT} style={itemStyle} title={n.label}>
            <span style={iconStyle}>{n.icon}</span>
            <AnimatePresence initial={false}>
              {open && (
                <motion.span
                  // Nhãn hiện SAU khi sidebar đã mở gần xong (delay), ẩn NGAY khi bắt đầu thu → không bao giờ thấy chữ bị cắt
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: dur.sm, ease: ease.enter, delay: reduce ? 0 : dur.sm } }}
                  exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}
                >
                  {n.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.aside>
      {/* Nút tròn trượt cùng mép sidebar (layout="position", cùng spring) → luôn nằm trên ranh giới đang dịch chuyển */}
      <motion.button layout={pos} transition={layoutT} {...toggleProps(open, sideId, () => setOpen(!open))}>{open ? "‹" : "›"}</motion.button>
      {/* Vùng nội dung cũng có layout để trượt cùng nhịp với sidebar thay vì nhảy.
          "position": chỉ animate vị trí; bề rộng đổi ngay → card không bị kéo méo theo scale. */}
      <motion.div layout={pos} transition={layoutT} style={{ flex: 1, minWidth: 0 }}>
        <Main />
      </motion.div>
    </div>
  );
}
