import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k } from "./_kit";

const faqs = [
  { id: "fee", q: "Phí chuyển khoản là bao nhiêu?", a: "Miễn phí trong hệ thống. Liên ngân hàng 3.300 ₫ mỗi giao dịch." },
  { id: "limit", q: "Hạn mức mỗi ngày?", a: "Mặc định 100 triệu ₫. Có thể nâng trong Cài đặt › Bảo mật." },
  { id: "time", q: "Bao lâu thì tiền tới?", a: "Napas 24/7: dưới 30 giây. Ngoài giờ có thể tới sáng hôm sau." },
];

function Header({ q, open, onClick, chevron }: { q: string; open: boolean; onClick: () => void; chevron: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-expanded={open}
      style={{ all: "unset", cursor: "pointer", display: "flex", width: "100%", justifyContent: "space-between", padding: "8px 12px", fontWeight: 600, boxSizing: "border-box" }}
    >
      {q}
      {chevron}
    </button>
  );
}

const itemStyle = { background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 8 };
const bodyStyle = { margin: 0, padding: "0 12px 10px", color: "var(--k-muted)", fontSize: 13 };

export function Plain() {
  const [open, setOpen] = useState<string | null>("fee");
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {faqs.map((f) => (
          <li key={f.id} style={itemStyle}>
            <Header q={f.q} open={open === f.id} onClick={() => setOpen(open === f.id ? null : f.id)}
              chevron={<span style={{ transform: open === f.id ? "rotate(180deg)" : "none" }}>▾</span>} />
            {/* Bản thuần: nội dung bật/tắt trong 1 frame, các mục bên dưới nhảy cóc */}
            {open === f.id && <p style={bodyStyle}>{f.a}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Animated() {
  const [open, setOpen] = useState<string | null>("fee");
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {faqs.map((f) => {
          const isOpen = open === f.id;
          return (
            <li key={f.id} style={itemStyle}>
              <Header q={f.q} open={isOpen} onClick={() => setOpen(isOpen ? null : f.id)}
                chevron={
                  // Mũi tên xoay cùng nhịp với nội dung: tín hiệu nhân quả nhỏ ngay tại điểm nhấn
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: dur.md, ease: ease.standard }}>▾</motion.span>
                } />
              {/* initial={false}: mục mở sẵn khi mount không chạy animation */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="body"
                    // overflow hidden ở wrapper animate; padding đặt ở con bên trong để height 0 thật sự là 0
                    style={{ overflow: "hidden" }}
                    // Chấp nhận animate height: chiều cao thật phải đổi thì các mục bên dưới mới dời theo mượt.
                    // `layout` sẽ scale cả chữ (méo) và buộc gắn layout lên mọi anh em. Nội dung ngắn → chi phí reflow nhỏ.
                    initial={{ height: 0, opacity: 0 }} // motion-lint-allow layout-prop
                    animate={{ height: "auto", opacity: 1, transition: { duration: dur.md, ease: ease.standard } }} // motion-lint-allow layout-prop
                    exit={{ height: 0, opacity: 0, transition: { duration: dur.sm, ease: ease.standard } }} // motion-lint-allow layout-prop
                  >
                    <p style={bodyStyle}>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
