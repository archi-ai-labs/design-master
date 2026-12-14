import { useId, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 14, position: "relative", height: "100%", boxSizing: "border-box" } as const;
const big = { fontSize: 30, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" } as const;
const more = { appearance: "none", border: "1px solid var(--k-line)", background: "var(--k-bg)", borderRadius: 6, padding: "3px 8px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--k-fg)" } as const;
const pop = { position: "absolute", left: 14, right: 14, top: 104, padding: 12, display: "grid", gap: 5, fontSize: 12, zIndex: 2 } as const;

function Card({ label, extra, detail }: { label: string; extra?: ReactNode; detail: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 12, display: "grid", gap: 6 }} aria-labelledby={`${id}-t`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 id={`${id}-t`} style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>{label}</h3>
          <button type="button" style={more} aria-expanded={open} aria-controls={`${id}-d`} onClick={() => setOpen((o) => !o)}>Chi tiết</button>
        </div>
        <div style={big}>81%</div>
        {extra}
      </section>
      {open && <div id={`${id}-d`} className={k.panel} style={pop}>{detail}</div>}
    </div>
  );
}

/** Sai: câu nói lại con số, bốn dòng trùng Chi tiết (có cả mức sạc không liên quan); Chi tiết chỉ lặp số. */
export function Wrong() {
  const rows = (
    <div style={{ display: "grid", gap: 2, fontSize: 12, color: "var(--k-muted)" }}>
      <span>Chu kỳ sạc: 412</span><span>Dung lượng: 4.512 mAh</span><span>Mức sạc: 64%</span><span>Nhiệt độ: 31°C</span>
    </div>
  );
  return (
    <Card
      label="Pin"
      extra={<>
        <span style={{ fontSize: 12 }}>Mất 19% so với lúc mới · ngưỡng 80%</span>
        {rows}
      </>}
      detail={rows}
    />
  );
}

/** Đúng: thẻ chỉ có nhãn, số, nút Chi tiết; Chi tiết nói đủ trạng thái, là gì, bình thường, cần làm gì. */
export function Right() {
  return (
    <Card
      label="Độ bền pin"
      detail={<>
        <strong style={{ color: "var(--k-warn)", display: "inline-flex", gap: 4 }}><span aria-hidden="true">◷</span> Hơi chai</strong>
        <span><b>Là gì:</b> pin giữ được 81% dung lượng so với lúc mới.</span>
        <span><b>Bình thường:</b> trên 80%.</span>
        <span><b>Nên làm:</b> đặt giới hạn sạc 80% để pin chai chậm hơn.</span>
      </>}
    />
  );
}
