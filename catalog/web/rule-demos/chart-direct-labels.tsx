import type { ReactNode } from "react";
import { k } from "../demos/_kit";

/** Số tròn, rõ là ví dụ (không phải dữ liệu thật) */
const SERIES = [
  { name: "TikTok", color: "#7c3aed", values: [200, 250, 300, 400] },
  { name: "Facebook", color: "#2f5bea", values: [100, 150, 200, 250] },
  { name: "YouTube", color: "#0f766e", values: [50, 50, 100, 150] },
];
const WEEKS = ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"];
const X0 = 34, X1 = 226, Y0 = 128, Y1 = 12, MAX = 400;
const x = (i: number) => X0 + ((X1 - X0) * i) / (WEEKS.length - 1);
const y = (v: number) => Y0 - ((Y0 - Y1) * v) / MAX;
const SUMMARY = "Lượt xem 4 tuần, số ví dụ: TikTok tăng từ 200 lên 400, Facebook từ 100 lên 250, YouTube từ 50 lên 150.";

function Chart({ direct }: { direct: boolean }) {
  return (
    <svg viewBox="0 0 304 150" width="100%" role="img" aria-label={SUMMARY} style={{ display: "block", overflow: "visible" }}>
      {[0, 200, 400].map((v) => (
        <g key={v}>
          <line x1={X0} x2={X1} y1={y(v)} y2={y(v)} stroke="var(--k-line)" />
          <text x={X0 - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--k-muted)">{v}</text>
        </g>
      ))}
      {WEEKS.map((w, i) => <text key={w} x={x(i)} y={Y0 + 18} textAnchor="middle" fontSize="12" fill="var(--k-muted)">{w}</text>)}
      {SERIES.map((s) => {
        const last = s.values.length - 1;
        return (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" />
            {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={s.color} />)}
            {direct && <text x={x(last) + 8} y={y(s.values[last]) + 4} fontSize="13" fontWeight="600" fill={s.color}>{s.name}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 10 }}>
      <div className={k.card} style={{ display: "grid", gap: 6 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <strong style={{ fontSize: 14 }}>Lượt xem theo tuần</strong>
          <span className={k.muted} style={{ margin: 0 }}>Số ví dụ</span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Sai: ba đường chỉ phân biệt bằng màu, tên kênh nằm ở chú giải phía dưới. */
export function Wrong() {
  return (
    <Card>
      <Chart direct={false} />
      <div style={{ display: "flex", gap: 12, justifyContent: "center", fontSize: 12, color: "var(--k-muted)" }}>
        {SERIES.map((s) => (
          <span key={s.name} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 99, background: s.color }} />{s.name}
          </span>
        ))}
      </div>
    </Card>
  );
}

/** Đúng: tên kênh ghi ngay ở cuối mỗi đường, cùng màu đường; không cần chú giải. */
export function Right() {
  return (
    <Card>
      <Chart direct />
    </Card>
  );
}
