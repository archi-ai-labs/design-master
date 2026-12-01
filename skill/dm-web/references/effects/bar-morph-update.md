<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# bar-morph-update — Cột co giãn khi đổi dữ liệu (Bar morph update)
Dữ liệu & biểu đồ · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Đổi khoảng thời gian, segment, so sánh kỳ: cột co giãn tới giá trị mới giúp thấy ngay cột nào tăng/giảm. |
| marketing | ◐ restrained | Ít biểu đồ tương tác trên landing. Dùng khi có toggle so sánh gói/năm. |
| ecommerce | ◐ restrained | Phân bố đánh giá sao, so sánh kích cỡ. Giữ nhanh, không nảy. |
| fintech | ● recommended | So sánh chi tiêu theo tháng/danh mục. Bounce 0 bắt buộc: cột vượt đích là hiện số tiền không có thật. |

- **Thông số:** spring.snappy (~200ms, bounce 0); easing spring.snappy (bị ngắt khi bấm liên tục, nối mượt từ vận tốc hiện tại); scaleY = value / max, transform-origin đáy (originY: 1); initial={false} để lần đầu không chạy
- **Reduced motion:** Giữ: co giãn tại chỗ, ngắn, không dịch chuyển vị trí. Có thể chuyển thẳng nếu muốn tuyệt đối.
- **Liên quan:** `chart-draw-in`, `number-ticker`, `tab-indicator-shared`, `filter-layout-shift`, `bar-axis-from-zero`, `chart-direct-labels`

## Là gì
Khi bộ dữ liệu của biểu đồ cột đổi (đổi tuần, đổi segment), mỗi cột co hoặc giãn từ chiều cao cũ tới chiều cao mới thay vì bị thay tức thì.

## So với bản thuần
**Bản thuần:** Bấm "Tuần trước" → 7 cột đổi chiều cao trong 1 frame. Người xem thấy một biểu đồ mới, phải đọc lại từ đầu và so sánh trong trí nhớ.

**Có hiệu ứng:** Cột T3 co xuống, T5 vọt lên. Hướng và biên độ chuyển động chính là phần chênh lệch giữa 2 kỳ.

**Tại sao khác:**
- *Liên tục vật thể:* cột được nhìn như cùng một vật đổi kích thước, không phải 7 vật mới. Mắt giữ được "cột thứ 3 là T3" qua lần đổi.
- *Change blindness:* đổi tức thì nhiều cột cùng lúc, não chỉ bắt được 1-2 thay đổi lớn nhất. Chuyển động cho thấy mọi thay đổi, kể cả cột chỉ nhích nhẹ.
- *Spring không bounce:* bấm liên tục giữa 2 kỳ, cột đổi hướng mượt từ vận tốc đang có. Có bounce thì cột vượt đích rồi tụt lại, trong khoảnh khắc đó biểu đồ nói sai.

**Khi bản thuần tốt hơn:** Khi 2 bộ dữ liệu không cùng cấu trúc (khác số cột, khác thứ tự danh mục): morph lúc đó tạo liên kết giả giữa các cột không liên quan, chuyển thẳng hoặc crossfade trung thực hơn. Cũng không cần khi dữ liệu stream liên tục.

## Khi dùng / khi tránh
- **Dùng:** toggle kỳ so sánh, đổi chỉ số trên cùng trục danh mục, sắp xếp lại (kết hợp layout).
- **Tránh:** đổi sang bộ danh mục khác hẳn; dùng bounce; chạy lại từ 0 mỗi lần đổi (đó là draw-in, xoá mất trạng thái trước).

## Thông số
- Animate `scaleY` với `originY: 1` (đáy). Cột luôn cao bằng max, chỉ scale. Không animate `height`.
- spring.snappy: ~200ms, bounce 0. Dataset lớn có thể stagger rất nhỏ (staggerStep.tight) theo thứ tự trục x.
- `initial={false}`: lần render đầu hiện đúng giá trị; draw-in lần đầu là việc của effect khác.
- Nhãn giá trị đặt ngoài phần tử bị scale (nếu không chữ cũng bị kéo dãn).

## Lỗi thường gặp
- Animate `height`: layout reflow mỗi frame, và đẩy nhãn bên dưới nhảy theo.
- Bo góc lớn bị méo khi scaleY nhỏ (góc thành elip). Giữ bo ≤4px, hoặc tách đầu cột thành phần tử riêng.
- Trục y tự co giãn theo max mới trong cùng lúc với cột: mọi cột đổi dù dữ liệu không đổi. Cố định trục hoặc animate trục trước.
- Nhãn số đổi tức thì trong khi cột còn đang chạy: lệch nhau 200ms, chấp nhận được; nếu dùng number-ticker cho nhãn thì cùng thời lượng.

## Ghi chú nền tảng
- **iOS:** Swift Charts tự animate khi dữ liệu đổi trong `withAnimation`; dùng `.snappy` không bounce.
- **Android:** Compose `animateFloatAsState` cho từng cột với `spring(dampingRatio = 1f)`.
- **Web:** nếu dùng thư viện chart, map duration/easing về token, tắt "elastic" mặc định.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { spring } from "../tokens";
import { Center, k } from "../demo-kit";

const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const sets = {
  "Tuần này": [42, 68, 55, 90, 74, 30, 22],
  "Tuần trước": [60, 45, 70, 52, 88, 40, 35],
};
type Key = keyof typeof sets;
const MAX = 100;
const BAR_H = 110;

const chart = { display: "flex", gap: 10, alignItems: "flex-end", height: BAR_H + 18 } as const;
const col = { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 } as const;
// Cột luôn cao BAR_H, chỉ scaleY thay đổi (transform, không animate height).
// Bo góc nhỏ (3px): scaleY làm méo bo góc, bo càng lớn càng lộ.
const bar = { width: 22, height: BAR_H, background: "var(--k-accent)", borderRadius: "3px 3px 0 0" } as const;

function Toggle({ value, onChange }: { value: Key; onChange: (k: Key) => void }) {
  return (
    <div className={k.row}>
      {(Object.keys(sets) as Key[]).map((s) => (
        <button
          key={s}
          className={k.chip}
          aria-pressed={s === value}
          style={s === value ? { background: "var(--k-fg)", color: "var(--k-bg)" } : undefined}
          onClick={() => onChange(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export function Plain() {
  const [key, setKey] = useState<Key>("Tuần này");
  return (
    <Center>
      <Toggle value={key} onChange={setKey} />
      <div style={chart} role="img" aria-label={`Đơn hàng theo ngày, ${key}: ${sets[key].join(", ")}`}>
        {sets[key].map((v, i) => (
          <div key={days[i]} style={col}>
            <div style={{ ...bar, transformOrigin: "bottom", transform: `scaleY(${v / MAX})` }} />
            <span className={k.muted}>{days[i]}</span>
          </div>
        ))}
      </div>
    </Center>
  );
}

export function Animated() {
  const [key, setKey] = useState<Key>("Tuần này");
  return (
    <Center>
      <Toggle value={key} onChange={setKey} />
      <div style={chart} role="img" aria-label={`Đơn hàng theo ngày, ${key}: ${sets[key].join(", ")}`}>
        {sets[key].map((v, i) => (
          <div key={days[i]} style={col}>
            <motion.div
              style={{ ...bar, originY: 1 }}
              // initial={false}: lần đầu vẽ đúng giá trị, chỉ animate khi DỮ LIỆU ĐỔI
              initial={false}
              animate={{ scaleY: v / MAX }}
              // spring.snappy (bounce 0): bấm liên tục vẫn nối mượt từ vận tốc hiện tại.
              // KHÔNG nảy: cột vượt đích = hiển thị giá trị không có thật.
              transition={spring.snappy}
            />
            <span className={k.muted}>{days[i]}</span>
          </div>
        ))}
      </div>
    </Center>
  );
}
```

Nguồn: [Motion — Animation (transition, spring)](https://motion.dev/docs/react-animation) · [Carbon — Data visualization](https://carbondesignsystem.com/data-visualization/getting-started/) · [NN/g — Change Blindness in UX: Definition](https://www.nngroup.com/articles/change-blindness-definition/)
