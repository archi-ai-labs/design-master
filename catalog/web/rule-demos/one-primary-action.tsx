import { useId } from "react";
import { k } from "../demos/_kit";

const ACTIONS = ["Gửi hoá đơn", "Tải PDF", "Nhân bản"];

function Invoice({ isPrimary }: { isPrimary: (i: number) => boolean }) {
  const id = useId();
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 12, padding: 16 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Hoá đơn #1042</h2>
          <span className={k.muted}>Công ty Minh An · Hạn thanh toán 15/12</span>
        </div>
        <span style={{ justifySelf: "start", padding: "3px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-fg)", fontSize: 12, fontWeight: 600 }}>
          <span aria-hidden="true" style={{ color: "var(--k-warn)" }}>◷ </span>Chờ gửi
        </span>
        <div role="group" aria-label="Thao tác hoá đơn" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ACTIONS.map((a, i) => (
            <button key={a} type="button" className={isPrimary(i) ? k.btn : k.btnGhost} style={{ padding: "9px 12px", fontSize: 13 }}>{a}</button>
          ))}
        </div>
      </section>
    </div>
  );
}

/** Sai: ba nút cùng kiểu nút chính. Mắt không biết bấm cái nào trước. */
export function Wrong() {
  return <Invoice isPrimary={() => true} />;
}

/** Đúng: chỉ "Gửi hoá đơn" là nút chính, hai nút còn lại là nút phụ (viền). */
export function Right() {
  return <Invoice isPrimary={(i) => i === 0} />;
}
