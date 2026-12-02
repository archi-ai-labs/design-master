<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# drawer-slide — Drawer trượt từ cạnh (Drawer slide)
Vào/ra & lớp phủ · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Nav trên mobile, panel chi tiết từ phải trên desktop. Rút còn dur.md vào / dur.sm ra vì mở đóng liên tục khi duyệt bản ghi. |
| marketing | ● recommended | Menu mobile. Có thể dùng ease.expressive, nhưng không stagger từng link quá 300ms tổng: người dùng mở menu để đi, không để xem. |
| ecommerce | ● recommended | Menu danh mục, giỏ hàng trượt từ phải. Vuốt về để đóng trên mobile nên có. |
| fintech | ◐ restrained | Ưu tiên nav cố định (tab bar). Drawer chỉ cho mục phụ; không đặt thao tác chuyển tiền trong drawer dễ bị vuốt đóng. |

- **Thông số:** Modal: vào dur.lg (400ms), ra dur.md (240ms), backdrop cùng nhịp. Không modal (chi tiết): vào dur.md (240ms), ra dur.sm (150ms), không backdrop; easing Vào ease.enter; ra ease.exit; backdrop vào ease.standard; x '-100%' → 0 hoặc '100%' → 0 (trượt đúng bằng chiều rộng drawer, không bay từ ngoài xa); backdrop chỉ opacity, chỉ có ở bản modal
- **Reduced motion:** Thay trượt bằng fade opacity dur.sm (chuyển động ngang toàn chiều cao là dịch chuyển lớn).
- **Liên quan:** `bottom-sheet-drag`, `modal-scale-fade`, `sidebar-collapse`, `detail-in-drawer`, `unsaved-changes-guard`, `entry-form-in-dialog`

## Là gì
Panel cao bằng màn hình trượt vào từ một cạnh. Đóng thì trượt về đúng cạnh đó, nhanh hơn lúc vào. Có hai biến thể:
- **Modal** (nav mobile, giỏ hàng, sheet chặn trang): trượt từ trái hoặc phải, đè lên trang, làm tối nền, giữ focus trong drawer. Vào `dur.lg`.
- **Không modal** (xem chi tiết một mục, theo rule `detail-in-drawer`): trượt từ phải, không có nền tối, danh sách phía sau vẫn thấy và bấm được, focus không bị nhốt. Vào `dur.md`. Bấm mục khác chỉ đổi nội dung, drawer không trượt lại.

Khi nào dùng drawer, có modal hay không, focus đi đâu là việc của rule `detail-in-drawer`. Hiệu ứng này chỉ lo thời lượng, easing và bản giảm chuyển động.

## So với bản thuần
**Bản thuần:** Bấm ☰, nửa màn hình bị panel thay thế trong 1 frame. Không có tín hiệu panel đến từ đâu, nằm ở lớp nào, đóng thì đi về đâu.

**Có hiệu ứng:** Panel trượt ra từ mép trái, nơi có nút ☰, trong khi trang phía sau tối dần. Đóng thì panel bị kéo về mép trái.

**Tại sao khác:**
- *Bản đồ không gian:* hướng trượt cho người dùng biết menu "cất" ở ngoài cạnh trái. Lần sau họ đoán được có thể vuốt từ mép để mở và vuốt về để đóng.
- *Phân lớp:* nền tối dần cùng nhịp với panel nói rằng trang vẫn còn bên dưới. Đây là lớp tạm, không phải chuyển trang.
- *Ra nhanh hơn vào:* chọn xong mục menu, người dùng muốn thấy trang đích ngay.

**Khi bản thuần tốt hơn:** Panel chi tiết mở/đóng liên tục khi duyệt danh sách (master–detail trong SaaS): mỗi lần trượt 400ms cộng lại thành chậm. Lúc đó dùng bản không modal: chỉ trượt `dur.md` lúc mở, sau đó giữ panel mở và chỉ đổi nội dung, hoặc rút còn fade `dur.sm`.

## Khi dùng / khi tránh
- **Dùng:** bản modal cho nav trên mobile, giỏ hàng, bộ lọc nhiều tuỳ chọn. Bản không modal cho panel chi tiết bản ghi.
- **Tránh:** drawer cho nav chính trên desktop rộng (giấu nav làm giảm khám phá); trượt từ cạnh không liên quan tới trigger; drawer chồng drawer.

## Thông số
- `x: "-100%"` → 0 (trái) hoặc `"100%"` → 0 (phải). Đơn vị % theo chính chiều rộng panel.
- **Modal:** vào dur.lg + ease.enter; ra dur.md + ease.exit. Personality precise có thể dùng dur.md / dur.sm. Backdrop chỉ opacity, không blur động. Focus trap, Esc để đóng, trả focus về nút ☰.
- **Không modal:** vào dur.md + ease.enter; ra dur.sm + ease.exit. Không backdrop, không focus trap. Mở thì focus vào drawer, Esc hoặc ✕ đóng, trả focus về dòng đã mở nó (`detail-in-drawer`). `key` của drawer cố định để đổi mục không chạy lại animation.

## Lỗi thường gặp
- Animate `left`/`width` thay vì `x` → reflow mỗi frame, giật trên mobile.
- Đẩy cả trang sang (push) thay vì đè (overlay) trên mobile → hai vật lớn cùng chuyển động, dễ gây khó chịu tiền đình.
- Exit dài bằng enter; hoặc stagger từng mục menu làm người dùng chờ để bấm.
- Dùng bản modal (nền tối, focus trap) cho panel chi tiết: danh sách bị che, muốn xem mục kế tiếp phải đóng rồi mở lại.

## Ghi chú nền tảng
- **iOS:** ít dùng drawer; ưu tiên tab bar hoặc sheet. Nếu có, hỗ trợ vuốt từ mép.
- **Android:** Material navigation drawer (modal) trượt từ cạnh đầu dòng, có scrim.
- **Web:** dùng `x` (transform) và `position: fixed`; khoá cuộn body khi mở.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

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
```

Nguồn: [WAI-ARIA APG — Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [NN/g — Hamburger Menus and Hidden Navigation](https://www.nngroup.com/articles/hamburger-menus/) · [Motion — AnimatePresence](https://motion.dev/docs/react-animate-presence)
