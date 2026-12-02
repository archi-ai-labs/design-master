import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "./_kit";

/**
 * Hai biến thể trong một demo:
 *  - "☰ Menu": drawer MODAL (nav mobile, sheet chặn trang): có nền tối, focus trap trong drawer, vào dur.lg.
 *  - Bấm một dòng: drawer chi tiết KHÔNG modal (rule detail-in-drawer): không nền tối, danh sách vẫn bấm được,
 *    focus không bị nhốt, vào dur.md. Bấm dòng khác chỉ đổi nội dung, không trượt lại.
 */
const nav = [["overview", "Tổng quan"], ["invoices", "Hoá đơn"], ["customers", "Khách hàng"], ["reports", "Báo cáo"], ["settings", "Cài đặt"]];
const rows = [
  { id: 1, title: "Hoá đơn #1042", meta: "2.450.000 ₫ · An Phát" },
  { id: 2, title: "Hoá đơn #1043", meta: "980.000 ₫ · Minh Long" },
  { id: 3, title: "Hoá đơn #1044", meta: "12.300.000 ₫ · Hải Hà" },
];

const navDrawer: CSSProperties = {
  position: "absolute", top: 0, bottom: 0, left: 0, width: 200, zIndex: 2,
  borderRadius: "0 12px 12px 0", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 2,
};
const detailDrawer: CSSProperties = {
  position: "absolute", top: 0, bottom: 0, right: 0, width: 170, zIndex: 2,
  borderRadius: "12px 0 0 12px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 6,
};
const navItem: CSSProperties = { padding: "7px 8px", borderRadius: 6, fontSize: 13, color: "inherit", textDecoration: "none" };
// Dòng đang mở: nhấn trung tính (rule selected-is-neutral), không dùng accent
const rowStyle = (on: boolean): CSSProperties => ({
  appearance: "none", border: 0, font: "inherit", color: "inherit", textAlign: "left",
  boxSizing: "border-box", width: "100%", cursor: "pointer", padding: "6px 8px", borderRadius: 6, fontSize: 13,
  background: on ? "var(--k-line)" : "transparent", fontWeight: on ? 600 : 400,
});
const closeBtn: CSSProperties = { padding: "2px 8px", fontSize: 12 };

/** Trạng thái chung cho Plain và Animated: chỉ khác cách hiện */
function useDrawers() {
  const [menu, setMenu] = useState(false);
  const [detail, setDetail] = useState<number | null>(null);
  const rowRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const opener = useRef<number | null>(null);
  // Mở drawer chi tiết: focus vào tiêu đề drawer. Đóng: focus về đúng dòng đã mở nó
  useEffect(() => { if (detail !== null) titleRef.current?.focus(); }, [detail]);
  const openDetail = (id: number) => { opener.current = id; setDetail(id); };
  const closeDetail = () => { const id = opener.current; setDetail(null); if (id !== null) rowRefs.current[id]?.focus(); };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (menu) setMenu(false);
    else if (detail !== null) closeDetail();
  };
  return { menu, setMenu, detail, openDetail, closeDetail, rowRefs, titleRef, onKeyDown };
}

type D = ReturnType<typeof useDrawers>;

function Page({ d }: { d: D }) {
  return (
    <div style={{ padding: 16 }}>
      <button className={k.btnGhost} onClick={() => d.setMenu(true)} aria-label="Mở menu">☰ Menu</button>
      {/* Danh sách hẹp cố định: drawer bên phải mở ra không che, không đẩy danh sách */}
      <ul className={k.list} style={{ marginTop: 10, gap: 2, maxWidth: 160 }}>
        {rows.map((r) => (
          <li key={r.id}>
            <button ref={(el) => { d.rowRefs.current[r.id] = el; }} style={rowStyle(d.detail === r.id)} aria-current={d.detail === r.id ? "true" : undefined} onClick={() => d.openDetail(r.id)}>
              {r.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Nav({ onClose }: { onClose: () => void }) {
  return (
    <>
      <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Menu</p>
      {nav.map(([path, n]) => <a key={path} href={`/${path}`} style={navItem} onClick={(e) => { e.preventDefault(); onClose(); }}>{n}</a>)}
    </>
  );
}

function Detail({ d }: { d: D }) {
  const r = rows.find((x) => x.id === d.detail);
  if (!r) return null;
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <h3 ref={d.titleRef} tabIndex={-1} style={{ flex: 1, margin: 0, fontSize: 13 }}>{r.title}</h3>
        <button className={k.btnGhost} style={closeBtn} aria-label="Đóng" onClick={d.closeDetail}>✕</button>
      </div>
      <p className={k.muted}>{r.meta}</p>
    </>
  );
}

export function Plain() {
  const d = useDrawers();
  return (
    <div style={{ position: "absolute", inset: 0 }} onKeyDown={d.onKeyDown}>
      <Page d={d} />
      {d.detail !== null && (
        <aside className={k.panel} style={detailDrawer} aria-label="Chi tiết hoá đơn"><Detail d={d} /></aside>
      )}
      {d.menu && (
        <>
          <div className={k.backdrop} onClick={() => d.setMenu(false)} />
          <nav className={k.panel} style={navDrawer} aria-label="Menu chính" aria-modal="true" role="dialog"><Nav onClose={() => d.setMenu(false)} /></nav>
        </>
      )}
    </div>
  );
}

export function Animated() {
  const d = useDrawers();
  const reduce = useReduced();
  // Reduced motion: thay trượt toàn chiều cao bằng fade opacity dur.sm
  const fadeOnly = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: dur.sm, ease: ease.standard } }, exit: { opacity: 0, transition: { duration: dur.sm, ease: ease.exit } } };
  return (
    <div style={{ position: "absolute", inset: 0 }} onKeyDown={d.onKeyDown}>
      <Page d={d} />
      <AnimatePresence>
        {/* KHÔNG MODAL (detail-in-drawer): không nền tối, danh sách vẫn bấm được, focus không bị nhốt.
            Mở đóng liên tục khi duyệt bản ghi → vào dur.md, ra dur.sm. key cố định: đổi dòng chỉ đổi nội dung, không trượt lại */}
        {d.detail !== null && (
          <motion.aside
            key="detail"
            className={k.panel}
            style={detailDrawer}
            aria-label="Chi tiết hoá đơn"
            {...(reduce ? fadeOnly : {
              initial: { x: "100%" },
              animate: { x: 0, transition: { duration: dur.md, ease: ease.enter } },
              exit: { x: "100%", transition: { duration: dur.sm, ease: ease.exit } },
            })}
          >
            <Detail d={d} />
          </motion.aside>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {/* MODAL (nav mobile, sheet chặn trang): nền tối cùng nhịp. App thật: focus trap trong drawer, đóng thì trả focus về nút ☰ */}
        {d.menu && (
          <motion.div
            key="backdrop"
            className={k.backdrop}
            onClick={() => d.setMenu(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.lg, ease: ease.standard } }}
            exit={{ opacity: 0, transition: { duration: dur.md, ease: ease.exit } }}
          />
        )}
        {d.menu && (
          <motion.nav
            key="drawer"
            className={k.panel}
            style={navDrawer}
            aria-label="Menu chính"
            aria-modal="true"
            role="dialog"
            // Trượt ra từ đúng mép chứa nút ☰: người dùng biết drawer "nằm" ở bên trái, đóng sẽ về bên trái.
            // Ra nhanh hơn vào, accelerate: "bị kéo" về mép
            {...(reduce ? fadeOnly : {
              initial: { x: "-100%" },
              animate: { x: 0, transition: { duration: dur.lg, ease: ease.enter } },
              exit: { x: "-100%", transition: { duration: dur.md, ease: ease.exit } },
            })}
          >
            <Nav onClose={() => d.setMenu(false)} />
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
