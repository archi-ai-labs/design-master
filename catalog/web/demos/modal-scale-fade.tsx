import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k } from "./_kit";

function Dialog({ onClose }: { onClose: () => void }) {
  return (
    <>
      <p style={{ margin: 0, fontWeight: 600 }}>Xoá 3 hoá đơn?</p>
      <p className={k.muted}>Không thể hoàn tác.</p>
      <div className={k.row}>
        <button className={k.btnGhost} onClick={onClose}>Huỷ</button>
        <button className={k.btn} onClick={onClose}>Xoá</button>
      </div>
    </>
  );
}

export function Plain() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở dialog</button>
      {open && (
        <>
          <div className={k.backdrop} onClick={() => setOpen(false)} />
          <div className={k.surface} role="dialog" aria-modal="true">
            <Dialog onClose={() => setOpen(false)} />
          </div>
        </>
      )}
    </Center>
  );
}

export function Animated() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở dialog</button>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop chỉ fade: nó là "ánh sáng", không phải vật thể */}
            <motion.div
              key="backdrop"
              className={k.backdrop}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.standard } }}
              exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
            />
            {/* Dialog: vào chậm-dần (decelerate) từ 96%, ra nhanh hơn vào (accelerate) */}
            <motion.div
              key="dialog"
              className={k.surface}
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: dur.sm, ease: ease.exit } }}
            >
              <Dialog onClose={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Center>
  );
}
