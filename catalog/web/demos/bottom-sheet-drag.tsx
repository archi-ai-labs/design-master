import { useState, type CSSProperties } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, k } from "./_kit";

const SHEET_H = 168;
// Ngưỡng đóng: kéo quá ~1/3 chiều cao HOẶC vuốt nhanh (px/s). Dưới ngưỡng → spring về chỗ cũ.
const CLOSE_OFFSET = 56;
const CLOSE_VELOCITY = 500;

const sheetStyle: CSSProperties = {
  position: "absolute", left: 0, right: 0, bottom: -16, height: SHEET_H + 16, // dư 16px phía dưới: spring nảy nhẹ lên không lộ khe
  borderRadius: "14px 14px 0 0", padding: "8px 16px 0", zIndex: 2, boxSizing: "border-box",
};
const handleStyle: CSSProperties = { width: 36, height: 4, borderRadius: 2, background: "var(--k-line)", margin: "0 auto 10px" };

function SheetBody({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div style={handleStyle} />
      <div className={k.row} style={{ justifyContent: "space-between", marginBottom: 8 }}>
        <strong>Phương thức thanh toán</strong>
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={onClose}>Đóng</button>
      </div>
      <ul className={k.list}>
        <li className={k.card}>Thẻ Visa •••• 4821</li>
        <li className={k.card}>Ví điện tử</li>
      </ul>
    </>
  );
}

export function Plain() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở sheet</button>
      {open && (
        <>
          <div className={k.backdrop} onClick={() => setOpen(false)} />
          <div className={k.panel} style={sheetStyle} role="dialog" aria-modal="true" aria-label="Thanh toán">
            <SheetBody onClose={() => setOpen(false)} />
          </div>
        </>
      )}
    </Center>
  );
}

function DraggableSheet({ onClose }: { onClose: () => void }) {
  // Giữ motion value để tự spring về 0 bằng spring.smooth khi thả dưới ngưỡng
  const y = useMotionValue(0);
  return (
    <motion.div
      className={k.panel}
      style={{ ...sheetStyle, y }}
      role="dialog"
      aria-modal="true"
      aria-label="Thanh toán"
      // Vào/ra đều bằng spring: nếu đóng bằng cú vuốt, exit tiếp tục từ vận tốc của ngón tay
      initial={{ y: SHEET_H }}
      animate={{ y: 0 }}
      exit={{ y: SHEET_H }}
      transition={spring.smooth}
      drag="y"
      // Không kéo lên quá vị trí mở (gần như cứng); kéo xuống bám tay 1:1
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.05, bottom: 1 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > CLOSE_OFFSET || info.velocity.y > CLOSE_VELOCITY) onClose();
        else animate(y, 0, spring.smooth);
      }}
    >
      <SheetBody onClose={onClose} />
    </motion.div>
  );
}

export function Animated() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở sheet</button>
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className={k.backdrop}
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.standard } }}
            exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
          />
        )}
        {open && <DraggableSheet key="sheet" onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </Center>
  );
}
