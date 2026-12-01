import { k } from "../demos/_kit";

const invoices = [
  { title: "Hoá đơn #1042", amount: 2450000, due: new Date(2026, 11, 5, 19, 30) },
  { title: "Hoá đơn #1043", amount: 980000, due: new Date(2026, 11, 12, 9, 0) },
  { title: "Hoá đơn #1044", amount: 12300000, due: new Date(2026, 11, 20, 17, 45) },
];
const total = invoices.reduce((s, x) => s + x.amount, 0);
const paid = 0.125;

type Fmt = { money: (n: number) => string; when: (d: Date) => string; pct: (n: number) => string };

/** Sai: định dạng kiểu Mỹ — phẩy ngăn nghìn, "VND" ghép tay, tháng/ngày/năm, AM/PM, chấm thập phân. */
const us: Fmt = {
  money: (n) => `${new Intl.NumberFormat("en-US").format(n)} VND`,
  when: (d) => new Intl.DateTimeFormat("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit" }).format(d).replace(",", ""),
  pct: (n) => new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 }).format(n),
};

/** Đúng: Intl với vi-VN — 2.450.000 ₫, 05/12/2026 19:30, 12,5%. */
const vnMoney = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const vnDate = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
const vnTime = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const vnPct = new Intl.NumberFormat("vi-VN", { style: "percent", maximumFractionDigits: 1 });
const vn: Fmt = {
  money: (n) => vnMoney.format(n),
  when: (d) => `${vnDate.format(d)} ${vnTime.format(d)}`,
  pct: (n) => vnPct.format(n),
};

function Invoices({ f }: { f: Fmt }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 14 }}>Hoá đơn tháng 12</strong>
      <ul className={k.list}>
        {invoices.map((x) => (
          <li key={x.title} className={k.card} style={{ padding: "7px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ display: "grid" }}>
              <span>{x.title}</span>
              <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Hạn {f.when(x.due)}</span>
            </span>
            <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{f.money(x.amount)}</span>
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
        <span>Đã thu {f.pct(paid)}</span><span>Tổng {f.money(total)}</span>
      </p>
    </div>
  );
}

export function Wrong() {
  return <Invoices f={us} />;
}

export function Right() {
  return <Invoices f={vn} />;
}
