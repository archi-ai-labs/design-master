<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# bar-axis-from-zero — Trục biểu đồ cột bắt đầu từ 0
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · nên

> Trục giá trị của biểu đồ cột (ngang hay dọc) luôn bắt đầu từ 0. Cần phóng to khác biệt nhỏ thì đổi sang biểu đồ điểm hoặc đường, không cắt trục cột.

- **Liên quan:** `chart-direct-labels`, `numbers-right-aligned`, `analytics-order`, `no-fake-numbers`, `chart-draw-in`, `bar-morph-update`


- **Nằm trong quy tắc gộp:** `honest-charts`

## Quy tắc
- Biểu đồ cột và thanh: trục giá trị **bắt đầu từ 0**, không cắt, không gãy trục.
- Khác biệt giữa các cột quá nhỏ để nhìn thấy khi bắt đầu từ 0: đổi sang biểu đồ điểm (dot plot) hoặc đường, hoặc hiện mức chênh lệch thành một biểu đồ riêng. Không cắt trục cột.
- Biểu đồ đường và biểu đồ phân tán được phép bắt đầu trên 0 khi cần để thấy xu hướng; khi đó trục phải đánh số rõ để người đọc thấy không phải từ 0.
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

## Vì sao
Mắt so cột bằng chiều dài, nên cột không bắt đầu từ 0 thì tỉ lệ chiều dài nói sai tỉ lệ giá trị. Ba cột 100, 110, 120 trên trục bắt đầu từ 90 trông như cột sau gấp ba cột đầu, dù chỉ hơn 20%. Hướng dẫn biểu đồ của ONS ghi rõ trục cột luôn bắt đầu từ 0, và đổi loại biểu đồ khi cần bắt đầu trên 0. Biểu đồ đường mã hoá bằng vị trí chứ không bằng chiều dài, nên cắt trục ít làm sai hơn.

## Sai và đúng
**Sai:** Biểu đồ "Bài đăng theo kênh" với ba cột 100, 110, 120 trên trục bắt đầu từ 90. Cột Facebook cao gấp ba cột Zalo.
**Đúng:** Cùng ba số, trục bắt đầu từ 0. Ba cột gần bằng nhau, đúng như số liệu: chênh nhau khoảng một phần mười.
**Tại sao khác:** Chiều dài cột tỉ lệ đúng với giá trị, nên ấn tượng đầu tiên của người xem khớp với con số, không phải với cách vẽ trục.

## Ngoại lệ
- Giá trị có thể âm (lãi, lỗ, chênh lệch): trục vẫn đi qua 0, cột âm vẽ xuống dưới đường 0.
- Thang không có điểm 0 tự nhiên (nhiệt độ °C, năm): không vẽ bằng cột; dùng đường hoặc điểm.

## Cách kiểm
- Mở mọi biểu đồ cột, thanh: giá trị nhỏ nhất trên trục là 0.
- Đo bằng mắt: cột có giá trị gấp đôi thì dài gấp đôi.
- Tìm cấu hình thư viện biểu đồ: không có `min`, `domain` hay `beginAtZero: false` đặt trục cột trên 0.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [ONS Service Manual — Simple comparisons: Bar chart](https://service-manual.ons.gov.uk/data-visualisation/chart-types/bar-charts) · [ONS Service Manual — Chart details: Axes and gridlines](https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines)
