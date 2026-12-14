import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 16, display: "grid", gap: 14, alignContent: "start" } as const;
const btn = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: 13, color: "var(--k-fg)" } as const;
const footer = { borderTop: "1px solid var(--k-line)", paddingTop: 10, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12, color: "var(--k-muted)" } as const;
const keycap = {
  display: "inline-grid", placeItems: "center", minWidth: 20, height: 20, padding: "0 5px", boxSizing: "border-box",
  border: "1px solid var(--k-field)", borderBottomWidth: 2, borderRadius: 5, background: "var(--k-bg)",
  font: "600 11px/1 ui-monospace, Menlo, monospace", color: "var(--k-fg)",
} as const;

function Key({ children }: { children: ReactNode }) {
  return <kbd style={keycap}>{children}</kbd>;
}

function Globe() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function Panel({ buttons, hints }: { buttons: ReactNode; hints: ReactNode }) {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giải mã giao dịch</span>
      <div style={{ display: "flex", gap: 8 }}>{buttons}</div>
      <div style={footer}>{hints}</div>
    </div>
  );
}

/** Sai: phím viết trơn "O: …" ở chân panel, và chữ O/N gắn lên chính nút. */
export function Wrong() {
  return (
    <Panel
      buttons={<>
        <a href="https://tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn}>O · <Globe /> Tronscan <span aria-hidden="true">↗</span></a>
        <a href="https://nile.tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn}>N · <Globe /> Nile <span aria-hidden="true">↗</span></a>
      </>}
      hints={<><span>O: Tronscan</span><span>N: Nile</span><span>Esc: đóng</span></>}
    />
  );
}

/** Đúng: nút chỉ có tên; phím vẽ thành keycap, chỉ ở dòng gợi ý. */
export function Right() {
  return (
    <Panel
      buttons={<>
        <a href="https://tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn} aria-keyshortcuts="O"><Globe /> Tronscan <span aria-hidden="true">↗</span></a>
        <a href="https://nile.tronscan.org" target="_blank" rel="noopener" className={k.chip} style={btn} aria-keyshortcuts="N"><Globe /> Nile <span aria-hidden="true">↗</span></a>
      </>}
      hints={<>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>O</Key> Tronscan</span>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>N</Key> Nile</span>
        <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}><Key>Esc</Key> đóng</span>
      </>}
    />
  );
}
