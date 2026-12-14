<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# chart-direct-labels — Ghi nhãn ngay trên đường, cột
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · nên

> Biểu đồ nhiều chuỗi ghi tên chuỗi ngay cạnh đường hoặc cột của nó, cùng màu, thay cho chú giải đặt xa. Chỉ dùng chú giải khi nhãn trực tiếp không đặt vừa.

- **Liên quan:** `not-color-alone`, `bar-axis-from-zero`, `analytics-order`, `alt-text-for-meaning`, `no-fake-numbers`, `chart-draw-in`, `bar-morph-update`


- **Nằm trong quy tắc gộp:** `honest-charts`

## Quy tắc
- Biểu đồ đường: tên chuỗi đặt ở **cuối mỗi đường**, cùng màu với đường, chữ đậm vừa.
- Biểu đồ cột nhóm hoặc cột chồng: tên nhóm ghi ngay trên hoặc trong đoạn cột, hoặc dưới trục nếu mỗi cột là một nhóm.
- Biểu đồ một chuỗi: không có chú giải; tên chuỗi nằm ở tiêu đề biểu đồ.
- Nhãn trực tiếp chồng lên nhau (đường sát nhau, quá nhiều chuỗi): dời nhãn theo chiều dọc cho khỏi chồng; không được thì dùng chú giải đặt **sát biểu đồ**, thứ tự khớp thứ tự đường từ trên xuống.
- Biểu đồ vẫn có văn bản thay thế nêu xu hướng chính (xem `alt-text-for-meaning`).
- Số trên biểu đồ trong minh hoạ vẫn theo `no-fake-numbers`; quy tắc này nói về biểu đồ dữ liệu thật.

## Vì sao
Chú giải bắt mắt nhảy qua lại giữa đường và ô chú giải để ghép màu với tên, còn nhãn đặt ngay trên đường thì đọc một lần là xong. NN/g chỉ ra người mù màu khó ghép màu đường với màu trong chú giải; nhãn trực tiếp bỏ hẳn bước ghép đó. Hướng dẫn biểu đồ của ONS cũng ưu tiên nhãn trực tiếp và chỉ dùng chú giải khi không đặt vừa.

## Sai và đúng
**Sai:** Biểu đồ "Lượt xem theo tuần" có ba đường TikTok, Facebook, YouTube. Tên kênh nằm ở chú giải chấm màu phía dưới; muốn biết đường nào là kênh nào phải ghép màu.
**Đúng:** Cùng biểu đồ, cùng số ví dụ. Tên kênh ghi ở cuối mỗi đường, cùng màu đường. Không còn chú giải.
**Tại sao khác:** Mắt đọc tên ngay tại chỗ có dữ liệu, không phải nhớ màu nào là kênh nào. Ai không phân biệt được tím với xanh vẫn đọc đúng.

## Ngoại lệ
- Biểu đồ tròn, vành khuyên trên màn hẹp: nhãn không đặt vừa thì dùng chú giải sát biểu đồ.
- Quá nhiều chuỗi để nhãn đặt vừa: cân nhắc tách thành nhiều biểu đồ nhỏ, hoặc làm nổi một chuỗi và để các chuỗi khác xám.

## Cách kiểm
- Mở mọi biểu đồ nhiều chuỗi: mỗi đường hoặc nhóm cột có tên ngay cạnh nó.
- Chuyển ảnh chụp màn hình sang đen trắng: vẫn biết đường nào là kênh nào.
- Có chú giải thì xem nó có thật cần không (nhãn trực tiếp có chồng nhau không), và nó nằm sát biểu đồ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [NN/g — Clutter-Free: One of the 3 Cs for Better Charts](https://www.nngroup.com/articles/clutter-charts/) · [ONS Service Manual — Chart elements: legends and direct labelling](https://service-manual.ons.gov.uk/data-visualisation/build-specifications/chart-elements)
