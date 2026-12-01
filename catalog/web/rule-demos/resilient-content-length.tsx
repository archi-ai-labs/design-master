import { useState, type ReactElement } from "react";
import { k } from "../demos/_kit";

type Size = "short" | "medium" | "long";
const SIZE_LABEL: Record<Size, string> = { short: "Ngắn", medium: "Vừa", long: "Dài" };
const money = new Intl.NumberFormat("vi-VN");
const DATA: Record<Size, { name: string; course: string; paid: number }> = {
  short: { name: "An", course: "IELTS", paid: 980000 },
  medium: { name: "Trần Minh Châu", course: "IELTS 6.5 cấp tốc", paid: 4500000 },
  long: { name: "Nguyễn Hoàng Phương Thảo Vy", course: "Luyện thi IELTS Academic nâng cao kèm 1-1 cuối tuần", paid: 125400000 },
};

function Switcher({ size, onChange }: { size: Size; onChange: (s: Size) => void }) {
  return (
    <div role="group" aria-label="Thử với nội dung" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-muted)" }}>
      Thử với:
      {(Object.keys(SIZE_LABEL) as Size[]).map((s) => (
        <button key={s} type="button" className={k.chip} aria-pressed={size === s} onClick={() => onChange(s)}
          style={{ background: size === s ? "var(--k-line)" : "var(--k-bg)", fontWeight: size === s ? 600 : 400 }}>{SIZE_LABEL[s]}</button>
      ))}
    </div>
  );
}

const avatar = { flex: "none", width: 32, height: 32, borderRadius: "50%", background: "var(--k-soft)", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 } as const;
const badge = { fontSize: 12, fontWeight: 600, color: "var(--k-ok)", whiteSpace: "nowrap" } as const;

function Shell({ render }: { render: (d: (typeof DATA)[Size]) => ReactElement }) {
  const [size, setSize] = useState<Size>("long");
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <Switcher size={size} onChange={setSize} />
      {render(DATA[size])}
    </div>
  );
}

/** Sai: dựng theo dữ liệu vừa vặn — chiều cao cố định, chữ không xuống dòng, số tiền trong ô bề rộng cố định. */
export function Wrong() {
  return (
    <Shell render={(d) => (
      <article className={k.card} style={{ height: 92, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "32px 130px 1fr", alignItems: "center", gap: 10 }}>
          <span aria-hidden="true" style={avatar}>{d.name[0]}</span>
          <strong style={{ whiteSpace: "nowrap", fontSize: 14 }}>{d.name}</strong>
          <span style={{ ...badge, justifySelf: "end" }}><span aria-hidden="true">✓ </span>Đã đóng</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "220px 80px", gap: 10, marginTop: 8, fontSize: 13 }}>
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", color: "var(--k-muted)" }}>{d.course}</span>
          <span style={{ whiteSpace: "nowrap", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{money.format(d.paid)} ₫</span>
        </div>
      </article>
    )} />
  );
}

/** Đúng: chữ xuống dòng trong cột co được (min-width: 0), số và nhãn giữ nguyên, thẻ cao theo nội dung. */
export function Right() {
  return (
    <Shell render={(d) => (
      <article className={k.card}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <span aria-hidden="true" style={avatar}>{d.name[0]}</span>
          <strong style={{ flex: 1, minWidth: 0, fontSize: 14, alignSelf: "center" }}>{d.name}</strong>
          <span style={{ ...badge, flex: "none", alignSelf: "center" }}><span aria-hidden="true">✓ </span>Đã đóng</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 8, fontSize: 13 }}>
          <span style={{ flex: 1, minWidth: 0, color: "var(--k-muted)" }}>{d.course}</span>
          <span style={{ flex: "none", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{money.format(d.paid)} ₫</span>
        </div>
      </article>
    )} />
  );
}
