import type { ReactNode } from "react";
import { k } from "../demos/_kit";

/** Số tròn, rõ là ví dụ (không phải dữ liệu thật) */
const BARS = [
  { name: "Zalo", value: 100 },
  { name: "TikTok", value: 110 },
  { name: "Facebook", value: 120 },
];
const X0 = 40, X1 = 300, Y0 = 130, Y1 = 14, MAX = 120;

function Chart({ min, ticks }: { min: number; ticks: number[] }) {
  const y = (v: number) => Y0 - ((Y0 - Y1) * (v - min)) / (MAX - min);
  const slot = (X1 - X0) / BARS.length;
  return (
    <svg viewBox="0 0 310 152" width="100%" role="img"
      aria-label="Bài đăng theo kênh, số ví dụ: Zalo 100, TikTok 110, Facebook 120." style={{ display: "block" }}>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={y(v)} y2={y(v)} stroke={v === min ? "var(--k-fg)" : "var(--k-line)"} />
          <text x={X0 - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--k-muted)">{v}</text>
        </g>
      ))}
      {BARS.map((b, i) => {
        const cx = X0 + slot * i + slot / 2;
        return (
          <g key={b.name}>
            <rect x={cx - 22} y={y(b.value)} width="44" height={Y0 - y(b.value)} rx="3" fill="var(--k-accent)" />
            <text x={cx} y={y(b.value) - 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--k-fg)">{b.value}</text>
            <text x={cx} y={Y0 + 17} textAnchor="middle" fontSize="12" fill="var(--k-muted)">{b.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 12 }}>
      <div className={k.card} style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <strong style={{ fontSize: 14 }}>Bài đăng theo kênh</strong>
          <span className={k.muted} style={{ margin: 0 }}>Số ví dụ</span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Sai: trục cắt ở 90 — cột Facebook trông gấp ba cột Zalo dù chỉ hơn 20%. */
export function Wrong() {
  return <Card><Chart min={90} ticks={[90, 105, 120]} /></Card>;
}

/** Đúng: trục bắt đầu từ 0 — chiều dài cột tỉ lệ đúng với giá trị. */
export function Right() {
  return <Card><Chart min={0} ticks={[0, 60, 120]} /></Card>;
}
