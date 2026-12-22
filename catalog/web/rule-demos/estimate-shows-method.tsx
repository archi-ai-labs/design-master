import { useId, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 14, position: "relative", height: "100%", boxSizing: "border-box" } as const;
const big = { fontSize: 28, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" } as const;
const more = { appearance: "none", border: "1px solid var(--k-line)", background: "var(--k-bg)", borderRadius: 6, padding: "3px 8px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--k-fg)" } as const;
const pop = { position: "absolute", left: 14, right: 14, top: 102, padding: 12, display: "grid", gap: 5, fontSize: 12, zIndex: 2 } as const;
const steps = { margin: 0, paddingLeft: 18, display: "grid", gap: 4, fontVariantNumeric: "tabular-nums" } as const;

function Card({ action, detail }: { action: string; detail: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 12, display: "grid", gap: 6 }} aria-labelledby={`${id}-t`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 id={`${id}-t`} style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>SSD còn dùng được</h3>
          <button type="button" style={more} aria-expanded={open} aria-controls={`${id}-d`} onClick={() => setOpen((o) => !o)}>{action}</button>
        </div>
        <div style={big}>≈ 7,4 năm</div>
      </section>
      <div id={`${id}-d`} className={k.panel} style={{ ...pop, display: open ? "grid" : "none" }}>{detail}</div>
    </div>
  );
}

/** Sai: Chi tiết dùng giả định khác thẻ (5 năm so với 7,4 năm), làm tròn thô, không nói tính thế nào. */
export function Wrong() {
  return (
    <Card
      action="Chi tiết"
      detail={<>
        <span><b>Tốc độ mòn:</b> 1 tháng mòn 1%</span>
        <span><b>Còn dùng được:</b> khoảng 5 năm</span>
      </>}
    />
  );
}

/** Đúng: một cách tính; từng bước với số thật, bước cuối ra đúng con số trên thẻ. */
export function Right() {
  return (
    <Card
      action="Cách tính"
      detail={<>
        <ol style={steps}>
          <li>Đã dùng 236 ngày, mòn 8%</li>
          <li>236 ÷ 8 = 29,5 ngày mòn 1%</li>
          <li>Còn 92% × 29,5 = 2.714 ngày</li>
          <li>2.714 ÷ 365 <b>≈ 7,4 năm</b></li>
        </ol>
        <span className={k.muted}>Nếu vẫn dùng máy như hiện nay.</span>
      </>}
    />
  );
}
