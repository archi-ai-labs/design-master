<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# chart-draw-in — Vẽ đường biểu đồ khi tải (Chart draw-in)
Dữ liệu & biểu đồ · moderate · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ lần tải đầu của biểu đồ chính. Đổi bộ lọc/khoảng thời gian thì chuyển trực tiếp hoặc morph, không vẽ lại từ đầu. |
| marketing | ● recommended | Biểu đồ minh hoạ tăng trưởng khi cuộn tới: vẽ từ trái sang phải kể câu chuyện theo thời gian. |
| ecommerce | ◐ restrained | Biểu đồ lịch sử giá, nếu có. Vẽ nhanh (dur.lg), không bắt người mua chờ. |
| fintech | ◐ restrained | Biểu đồ danh mục lần đầu mở, ≤dur.lg. Không vẽ lại khi giá realtime cập nhật; đường đang vẽ dở dễ bị đọc nhầm là dữ liệu bị cắt. |

- **Thông số:** Đường: dur.xl (700ms) lần tải đầu, dur.lg (400ms) cho app làm việc. Vùng tô: dur.md, trễ dur.lg; easing ease.standard (vẽ tại chỗ, đều); pathLength 0 → 1 trên motion.path; điểm cuối hiện khi đường chạm tới; lưới và trục tĩnh
- **Reduced motion:** Không vẽ nét: cả đường fade opacity trong dur.md.
- **Liên quan:** `svg-path-draw`, `bar-morph-update`, `number-ticker`, `bar-axis-from-zero`, `chart-direct-labels`

## Là gì
Đường của line chart được "vẽ" từ trái sang phải khi biểu đồ xuất hiện lần đầu. Vùng tô và chấm giá trị hiện tại xuất hiện sau khi đường tới nơi.

## So với bản thuần
**Bản thuần:** Biểu đồ hiện nguyên vẹn ngay. Người xem phải tự quét toàn bộ hình dạng và tự tìm điểm bắt đầu, điểm kết thúc.

**Có hiệu ứng:** Đường chạy theo trục thời gian. Mắt bị dẫn đi từ tuần 1 tới tuần 10, kết thúc ở chấm giá trị hiện tại.

**Tại sao khác:**
- *Dẫn thứ tự đọc:* line chart đọc theo trục x. Vẽ theo đúng chiều đó biến hình dạng tĩnh thành một câu chuyện có đầu, có cuối, và kết thúc đúng chỗ quan trọng nhất (giá trị hiện tại).
- *Khung tham chiếu đứng yên:* lưới và trục có sẵn, chỉ dữ liệu chuyển động. Người xem biết cái gì là dữ liệu, cái gì là khung.
- *Chi phí:* trong 700ms, biểu đồ chưa đầy đủ. Người cần đọc số ngay phải chờ; người quay lại biểu đồ lần thứ 20 trong ngày không được lợi gì.

**Khi bản thuần tốt hơn:** Dashboard người dùng mở nhiều lần mỗi ngày; đổi filter/khoảng thời gian (vẽ lại từ 0 làm mất so sánh với trạng thái trước, dùng morph); dữ liệu realtime; biểu đồ nhỏ (sparkline) trong bảng; khi có nhiều biểu đồ trên cùng màn hình cùng vẽ.

## Khi dùng / khi tránh
- **Dùng:** biểu đồ chính của trang khi tải lần đầu, biểu đồ kể chuyện trên landing/báo cáo.
- **Tránh:** mỗi lần đổi filter; nhiều biểu đồ vẽ đồng thời; sparkline; biểu đồ cột (dùng bar-morph-update); dữ liệu stream.

## Thông số
- `motion.path` với `initial={{ pathLength: 0 }}` → `animate={{ pathLength: 1 }}`. Motion tự xử lý stroke-dasharray.
- 400-700ms. Dài hơn biến biểu đồ thành màn trình diễn.
- ease.standard: đường đi đều, không tăng tốc giữa chừng (tăng tốc làm phần giữa trông "dốc hơn").
- Vùng tô (area) xuất hiện sau, bằng opacity: nếu tô cùng lúc, hình dạng bị lộ trước khi đường tới.
- Nhãn `aria-label` mô tả xu hướng trên `svg`: animation không mang thông tin cho screen reader.

## Lỗi thường gặp
- Vẽ lại từ 0 mỗi lần re-render (thiếu `initial` ổn định, hoặc `key` đổi theo filter).
- Đường có nhiều đoạn (gap dữ liệu) vẽ bằng nhiều path cùng lúc: các đoạn chạy song song, mất chiều thời gian.
- Animate `d` giữa 2 bộ dữ liệu khác số điểm: méo hình. Cần cùng số điểm hoặc thư viện nội suy.
- Tooltip hoạt động trong lúc đường chưa vẽ tới: hover vào vùng trống vẫn ra số.

## Ghi chú nền tảng
- **iOS:** Swift Charts có animation sẵn khi dữ liệu đổi; draw-in tuỳ chỉnh bằng `trim(from:to:)`.
- **Android:** Compose dùng `PathMeasure` + `getSegment` theo tiến độ.
- **Web:** thư viện chart (Recharts, ECharts) có animation riêng; tắt nó hoặc thống nhất token, đừng để 2 hệ thống easing.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const data = [40, 62, 55, 80, 72, 98, 92, 118, 112, 130];
const W = 300;
const H = 120;
const MAX = 140;
const pts = data.map((v, i) => [(i / (data.length - 1)) * W, H - (v / MAX) * H] as const);
const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const area = `${line} L${W} ${H} L0 ${H} Z`;
const [lastX, lastY] = pts[pts.length - 1];

const card = { position: "absolute", inset: 12, display: "flex", flexDirection: "column", gap: 6 } as const;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className={k.card} style={card}>
      <span className={k.muted}>Người dùng hoạt động · 10 tuần</span>
      <svg viewBox={`-4 -6 ${W + 8} ${H + 10}`} width="100%" height="100%" role="img" aria-label="Người dùng hoạt động tăng từ 40 lên 130 nghìn trong 10 tuần">
        {/* Lưới tĩnh: khung tham chiếu có sẵn ngay, chỉ dữ liệu mới chuyển động */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="var(--k-line)" />
        ))}
        {children}
      </svg>
    </div>
  );
}

export function Plain() {
  return (
    <Frame>
      <path d={area} fill="var(--k-accent)" opacity={0.12} />
      <path d={line} fill="none" stroke="var(--k-accent)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lastX} cy={lastY} r={4} fill="var(--k-accent)" />
    </Frame>
  );
}

export function Animated() {
  const reduce = useReduced();
  return (
    <Frame>
      {/* Vùng tô hiện SAU khi đường vẽ gần xong: tránh lộ hình dạng trước khi đường tới */}
      <motion.path
        d={area}
        fill="var(--k-accent)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : dur.lg }}
      />
      {/* pathLength 0→1: đường vẽ từ trái sang phải = đọc theo trục thời gian.
          Reduced motion: không vẽ, chỉ fade cả đường. */}
      <motion.path
        d={line}
        fill="none"
        stroke="var(--k-accent)"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={reduce ? { opacity: 0 } : { pathLength: 0 }}
        animate={reduce ? { opacity: 1 } : { pathLength: 1 }}
        // dur.xl (700ms) chỉ cho LẦN TẢI ĐẦU. Cập nhật dữ liệu sau đó: dùng bar-morph-update / chuyển trực tiếp.
        transition={{ duration: reduce ? dur.md : dur.xl, ease: ease.standard }}
      />
      {/* Điểm cuối (giá trị hiện tại) xuất hiện đúng lúc đường chạm tới */}
      <motion.circle
        cx={lastX}
        cy={lastY}
        r={4}
        fill="var(--k-accent)"
        initial={{ opacity: 0, scale: reduce ? 1 : 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: dur.sm, ease: ease.enter, delay: reduce ? 0 : dur.xl }}
      />
    </Frame>
  );
}
```

Nguồn: [Motion — SVG animation (pathLength)](https://motion.dev/docs/react-svg-animation) · [Apple HIG — Charts](https://developer.apple.com/design/human-interface-guidelines/charts) · [Carbon — Data visualization](https://carbondesignsystem.com/data-visualization/getting-started/)
