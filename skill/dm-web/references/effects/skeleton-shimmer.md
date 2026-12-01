<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# skeleton-shimmer — Khung xương có dải sáng quét (Skeleton shimmer)
Trạng thái & chờ tải · subtle · cost medium · a11y high

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Bảng, danh sách, card dashboard khi tải 1–10s. Shimmer nhạt, chu kỳ ≥1.2s. Bảng 50 dòng: chỉ vẽ khung cho số dòng vừa màn hình. |
| marketing | ◐ restrained | Trang marketing nên render sẵn (SSR), hiếm khi cần. Chỉ cho khối tải động (feed blog, testimonial từ API). |
| ecommerce | ● recommended | Lưới sản phẩm, trang chi tiết, ảnh. Khung xương đúng tỉ lệ ảnh giữ layout không nhảy khi ảnh về (CLS). |
| fintech | ● recommended | Số dư, lịch sử giao dịch. Khung phải che hẳn chỗ số; không hiện số cũ/0 ₫ trong lúc tải (người dùng tưởng mất tiền). |

- **Thông số:** Chu kỳ shimmer dur.xl × 2 (1400ms) lặp vô hạn; easing ease.linear (chỉ hợp lệ vì lặp đều); Một dải gradient cho cả vùng, x -100% → 100%; độ sáng dải ≤65% trắng trên khối xám nhạt; khung cùng kích thước nội dung thật
- **Reduced motion:** Tắt dải sáng, giữ khung xương tĩnh (useReducedMotion). Khung tĩnh + aria-busy vẫn đủ báo đang tải.
- **Liên quan:** `content-fade-in`, `progress-indicator`, `optimistic-update`, `skeleton-matches-layout`, `response-time-feedback`, `no-fake-numbers`, `motion-has-purpose-and-respects-reduced`

## Là gì
Trong lúc tải, vùng nội dung hiện các khối xám có đúng hình dạng của nội dung sắp tới (dòng chữ, ảnh, số). Một dải sáng mờ quét chéo qua các khối theo chu kỳ ~1.4s. Nội dung về thì thay khung xương.

Khi nào hiện skeleton, hình khung và ngưỡng thời gian là việc của rule `skeleton-matches-layout` và `response-time-feedback`. Hiệu ứng này chỉ lo dải sáng: chu kỳ, easing và bản giảm chuyển động.

## So với bản thuần
**Bản thuần:** Có hai bản thuần để so:
1. *Spinner giữa vùng trống:* báo "đang chạy" nhưng không nói *cái gì* sắp tới. Khi nội dung về, cả vùng nhảy từ trống sang đầy, layout xô lệch.
2. *Khung xương tĩnh (demo Plain):* đã giải quyết bố cục: người dùng thấy trước cấu trúc, layout không nhảy. Nhưng sau 2–3s, khung tĩnh trông giống trang **bị treo** hoặc nội dung rỗng bị lỗi style.

**Có hiệu ứng:** Khung xương + dải sáng quét. Vừa có bố cục trước (như khung tĩnh), vừa có tín hiệu "hệ thống vẫn đang chạy" (như spinner) mà không thêm phần tử ở giữa màn hình.

**Tại sao khác:**
- *Cảm nhận thời gian chờ:* khung xương cho não bắt đầu xử lý bố cục trước khi có dữ liệu (đọc tiến bộ từng phần), nên chờ cảm giác ngắn hơn so với nhìn spinner trên nền trống.
- *Tín hiệu sống:* chuyển động liên tục phân biệt "đang tải" với "đã treo". Spinner làm việc này bằng xoay; shimmer làm bằng dải sáng, phân tán trên cả vùng thay vì tập trung một điểm.
- *Liên tục bố cục:* khung có cùng kích thước nội dung thật, mắt đã neo vào vị trí dòng/cột trước khi chữ hiện ra, không có layout shift.
- *Một làn sóng cho cả vùng:* nhiều khối nhấp nháy lệch pha gây nhiễu; một dải chung đọc như một trạng thái duy nhất.

**Khi bản thuần tốt hơn:** Tải dưới ~1s: không hiện skeleton nào (`skeleton-matches-layout`), vì khung xương chớp lên rồi tắt còn tệ hơn không hiện gì. Hẹn giờ ~1s rồi mới hiện; dữ liệu về trước đó thì huỷ. Tải từ ~10s hoặc có tiến độ đo được: dùng progress-indicator có % (`response-time-feedback`). Thao tác không đổi bố cục (bấm nút gửi): spinner trên nút (button-state-morph). Người dùng bật reduced motion: khung tĩnh.

## Khi dùng / khi tránh
- **Dùng:** tải lần đầu danh sách/lưới/trang chi tiết có bố cục biết trước, khoảng 1–10s. Dưới ~1s không hiện gì.
- **Tránh:** bố cục không đoán được (khung sai hình còn tệ hơn spinner); vẽ khung cho cả 100 dòng ngoài màn hình; shimmer tương phản cao hoặc nhanh (<1s/chu kỳ), đọc như nhấp nháy cảnh báo; tải lại dữ liệu đã có (giữ dữ liệu cũ + chỉ báo nhỏ).

## Thông số
- Chu kỳ 1.2–1.6s (`dur.xl × 2` = 1.4s), `ease.linear`, `repeat: Infinity`. Đây là ngoại lệ có chủ đích của luật thời lượng.
- Chỉ animate `x` của một lớp gradient (transform), không animate `background-position` (repaint mỗi frame).
- Dải sáng ≤65% trắng; khối xám dùng màu viền (`--k-line`). Chế độ tối: dải sáng ~8–10% trắng.
- `aria-busy="true"` trên vùng đang tải; khung xương `aria-hidden`.

## Lỗi thường gặp
- Mỗi khối một dải shimmer với `%` theo bề rộng khối: khối hẹp quét nhanh, khối rộng quét chậm, nhìn lộn xộn.
- Không tắt khi reduced motion: chuyển động lặp vô hạn là loại khó chịu nhất cho người nhạy tiền đình.
- Khung xương khác chiều cao dòng thật: nội dung về vẫn nhảy layout, mất lợi ích chính.
- Shimmer chạy mãi khi request lỗi: phải chuyển sang trạng thái lỗi có thông báo.

## Ghi chú nền tảng
- **iOS:** SwiftUI có `.redacted(reason: .placeholder)` cho khung xương; shimmer phải tự làm. Tôn trọng `accessibilityReduceMotion`.
- **Android:** Compose có thư viện placeholder; nhiều app Google dùng khung tĩnh hoặc pulse opacity chậm thay vì dải quét.
- **Web:** có thể làm bằng CSS `@keyframes` trên `transform` + `@media (prefers-reduced-motion: reduce)` để tắt, không cần JS.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, sampleItems, useReduced } from "../demo-kit";

// Giả lập tải 3s để kịp quan sát shimmer; Replay = tải lại
const LOAD_MS = 3000;

function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, []);
  return loaded;
}

const bar = (w: number, h = 10) => ({ width: w, height: h, borderRadius: 4, background: "var(--k-line)" });
// Dòng khung và dòng thật dùng CHUNG style (cùng padding, cùng chiều cao) → khi nội dung về, layout không nhảy
const rowStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 14px", minHeight: 20 } as const;

function SkeletonRows() {
  return (
    <ul className={k.list} aria-hidden>
      {sampleItems.map((it) => (
        <li key={it.id} className={k.card} style={rowStyle}>
          <div style={bar(110, 12)} />
          <div style={bar(70)} />
        </li>
      ))}
    </ul>
  );
}

function RealRows() {
  return (
    <ul className={k.list}>
      {sampleItems.map((it) => (
        <li key={it.id} className={k.card} style={rowStyle}>
          <span>{it.title}</span>
          <span className={k.muted}>{it.meta}</span>
        </li>
      ))}
    </ul>
  );
}

const box = { position: "absolute", inset: 0, padding: 16, overflow: "hidden" } as const;

export function Plain() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      {/* Bản thuần: khung xương tĩnh, không chuyển động */}
      {loaded ? <RealRows /> : <SkeletonRows />}
    </div>
  );
}

export function Animated() {
  const loaded = useLoaded();
  const reduce = useReduced();
  return (
    <div style={box} aria-busy={!loaded}>
      {loaded ? <RealRows /> : <SkeletonRows />}
      {/* MỘT dải sáng quét qua cả vùng (không mỗi khối một dải) → mọi khối sáng theo cùng một làn sóng.
          Reduced motion: không render dải sáng, khung xương tĩnh vẫn báo "đang tải" */}
      {!loaded && !reduce && (
        <motion.div
          aria-hidden
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .65) 50%, transparent 70%)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          // Lặp vô hạn đều → ease.linear. Chu kỳ 1.4s (dur.xl × 2): chậm hơn mọi UI transition để đọc như "nhịp thở", không như cảnh báo
          // motion-lint-allow duration-too-long — chu kỳ của vòng lặp nền, không phải thời lượng chuyển trạng thái
          transition={{ repeat: Infinity, duration: dur.xl * 2, ease: ease.linear }}
        />
      )}
    </div>
  );
}
```

Nguồn: [NN/g — Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) · [Carbon — Loading pattern (skeleton states)](https://carbondesignsystem.com/patterns/loading-pattern/) · [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
