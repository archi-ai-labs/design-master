import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 14, display: "grid", alignContent: "start" } as const;
const row = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;
const small = { padding: "5px 10px", fontSize: 12 } as const;

function Status({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span style={{ color: "var(--k-warn)", background: "var(--k-warn-soft)", borderRadius: 999, padding: "2px 8px", fontSize: 12, fontWeight: 600, display: "inline-flex", gap: 4, whiteSpace: "nowrap" }}>
      <span aria-hidden="true">{icon}</span>{children}
    </span>
  );
}

/** Sai: chỉ có nhãn trạng thái, không có gì để bấm hay làm theo. */
export function Wrong() {
  return (
    <ul className={k.list} style={wrap}>
      <li style={row}><span>Giới hạn sạc</span><Status icon="◷">Chưa đặt</Status></li>
      <li style={row}><span>Swap</span><Status icon="!">Cao · 6,2 GB</Status></li>
    </ul>
  );
}

/** Đúng: làm thay được thì có nút làm luôn; không được thì có các bước đánh số. */
export function Right() {
  return (
    <ul className={k.list} style={wrap}>
      <li style={row}>
        <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>Giới hạn sạc <Status icon="◷">Chưa đặt</Status></span>
        <button type="button" className={k.btn} style={small}>Đặt 80%</button>
      </li>
      <li style={{ ...row, display: "grid", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>Swap <Status icon="!">Cao · 6,2 GB</Status></span>
          <button type="button" className={k.btnGhost} style={small}>Xem app tốn RAM</button>
        </div>
        <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "var(--k-muted)", display: "grid", gap: 2 }}>
          <li>Đóng app tốn RAM nhất.</li>
          <li>Vẫn cao thì khởi động lại máy.</li>
        </ol>
      </li>
    </ul>
  );
}
