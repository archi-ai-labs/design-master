<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# content-fade-in — Nội dung hiện dần khi tải xong (Content fade-in)
Trạng thái & chờ tải · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Bảng/danh sách sau khi tải. Chỉ opacity, dur.md, stagger ≤30ms. Không fade khi dữ liệu lấy từ cache (đã có ngay thì hiện ngay). |
| marketing | ● recommended | Ảnh lớn, khối nội dung tải động. Có thể dài hơn (dur.lg) cho ảnh hero, nhưng nội dung chữ trên màn đầu nên có sẵn từ SSR. |
| ecommerce | ● recommended | Ảnh sản phẩm: fade khi ảnh decode xong thay vì hiện từng dải từ trên xuống. Lưới sản phẩm: fade cả lưới, không stagger từng ô. |
| fintech | ◐ restrained | Số dư và giao dịch: fade ngắn (dur.sm), không stagger. Không để con số quan trọng hiện chậm hơn phần trang trí xung quanh. |

- **Thông số:** Nội dung vào dur.md (240ms); chỗ giữ Đang tải ra dur.xs (100ms); easing Vào ease.enter; ra ease.exit; Chỉ opacity, không dịch chuyển; stagger staggerStep.tight (30ms), tổng ≤ ~100ms; hai lớp chồng nhau để crossfade không đẩy layout
- **Reduced motion:** Giữ fade opacity (không gây khó chịu tiền đình) hoặc hiện ngay. Bỏ stagger.
- **Liên quan:** `skeleton-shimmer`, `list-stagger-reveal`, `page-crossfade`, `skeleton-matches-layout`, `error-state-retry`

## Là gì
Khi dữ liệu tải xong, chỗ giữ (chữ Đang tải, spinner hoặc skeleton) mờ đi nhanh, nội dung thật hiện dần từ trong suốt lên rõ trong 240ms. Các dòng lệch nhau 30ms. Không có dịch chuyển: nội dung đã ở đúng vị trí cuối.

## So với bản thuần
**Bản thuần:** Sau 1.2s, cả khối nội dung bật ra trong 1 frame thay chỗ chữ Đang tải. Màn hình đổi từ gần trống sang đầy chữ đột ngột như "chớp".

**Có hiệu ứng:** Chữ Đang tải tan đi, danh sách hiện lên như được rọi sáng dần, dòng trên trước dòng dưới một chút. Mắt có 240ms để chuyển từ "chờ" sang "đọc".

**Tại sao khác:**
- *Chống giật thị giác:* thay đổi lớn về độ phủ pixel trong 1 frame kéo toàn bộ chú ý và làm mắt mất điểm neo. Fade cho mắt thời gian thích nghi.
- *Liên tục trạng thái:* crossfade từ chỗ giữ sang nội dung nói "đây là thứ bạn đang chờ, ở đúng chỗ đó", không phải một màn khác thay thế.
- *Thứ tự đọc:* stagger rất chặt dẫn mắt từ trên xuống, nhưng tổng 90ms nên không ai phải chờ dòng cuối.
- *Không dịch chuyển:* nội dung đã đúng vị trí. Thêm trượt lên (fade-up) là kể chuyện, phù hợp scroll-reveal ở marketing, không phải ở dữ liệu vừa tải.

**Khi bản thuần tốt hơn:** Dữ liệu từ cache hoặc tải <100ms: fade lúc này là trễ nhân tạo, hiện ngay tốt hơn. Cập nhật lại dữ liệu đã hiển thị (refresh, polling): fade cả bảng làm nhấp nháy, dùng row-highlight-flash cho dòng đổi. Chuyển qua lại giữa các tab đã tải: hiện ngay.

## Khi dùng / khi tránh
- **Dùng:** lần tải đầu của danh sách/card/ảnh sau skeleton hoặc spinner; ảnh lớn khi decode xong.
- **Tránh:** nội dung SSR có sẵn trên màn đầu (fade làm chậm LCP cảm nhận); dữ liệu cache; mỗi lần re-render; stagger từng ô trong lưới 40 sản phẩm.

## Thông số
- Vào `dur.md` (240ms) `ease.enter`; chỗ giữ ra `dur.xs` (100ms) `ease.exit`. Ra nhanh hơn vào.
- Chỉ `opacity`. Nếu thật cần chuyển động, tối đa `distance.nudge` (4px).
- Stagger `staggerStep.tight` (30ms), tổng ≤ ~100ms. Danh sách >6 dòng: fade cả khối, không stagger.
- Chỗ giữ và nội dung chồng lên nhau (absolute) để crossfade, hoặc skeleton cùng kích thước để không có layout shift (CLS).

## Lỗi thường gặp
- `initial={{ opacity: 0 }}` trên nội dung render sẵn từ server: nội dung ẩn tới khi JS chạy, JS lỗi thì trang trống.
- `AnimatePresence mode="wait"`: nội dung phải chờ chỗ giữ fade xong mới bắt đầu vào, cộng thêm ~100ms chờ vô ích.
- Fade lại toàn bộ danh sách khi chỉ một dòng thay đổi.
- Fade ảnh khi đã có trong cache trình duyệt: ảnh nhấp nháy mỗi lần quay lại trang.

## Ghi chú nền tảng
- **iOS:** SwiftUI `.transition(.opacity)` khi chuyển từ trạng thái tải sang có dữ liệu; `AsyncImage` có thể fade ảnh khi tải xong.
- **Android:** Compose `Crossfade` hoặc `AnimatedContent` giữa trạng thái loading/content; Coil có `crossfade(true)` cho ảnh.
- **Web:** ảnh dùng sự kiện `onLoad`/`decode()` để bắt đầu fade, kèm khung có `aspect-ratio` để giữ chỗ.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useState } from "react";
import { AnimatePresence, motion, stagger } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, sampleItems } from "../demo-kit";

// Giả lập tải dữ liệu 1.2s; Replay = tải lại
const LOAD_MS = 1200;

function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, []);
  return loaded;
}

const box = { position: "absolute", inset: 0, padding: 16 } as const;
const rowStyle = { display: "flex", justifyContent: "space-between", padding: "8px 14px" } as const;
// Chỗ giữ "Đang tải" nằm chồng lên cùng vị trí → hai lớp crossfade, không đẩy layout
const loadingStyle = { position: "absolute", inset: 0, display: "grid", placeItems: "center" } as const;

export function Plain() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      {loaded ? (
        <ul className={k.list}>
          {sampleItems.map((it) => (
            <li key={it.id} className={k.card} style={rowStyle}>
              <span>{it.title}</span>
              <span className={k.muted}>{it.meta}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={k.muted} style={loadingStyle}>Đang tải hoá đơn…</p>
      )}
    </div>
  );
}

const listVariants = {
  hidden: {},
  // Stagger rất chặt (30ms × 4 = 90ms tổng): đọc như một khối hiện ra có nhịp, không bắt chờ từng dòng
  show: { transition: { delayChildren: stagger(staggerStep.tight) } },
};
const itemVariants = {
  hidden: { opacity: 0 },
  // Chỉ opacity, không dịch chuyển: nội dung đã ở đúng chỗ, chỉ là "hiện rõ"
  show: { opacity: 1, transition: { duration: dur.md, ease: ease.enter } },
};

export function Animated() {
  const loaded = useLoaded();
  return (
    <div style={box} aria-busy={!loaded}>
      <AnimatePresence initial={false}>
        {loaded ? (
          <motion.ul key="list" className={k.list} variants={listVariants} initial="hidden" animate="show">
            {sampleItems.map((it) => (
              <motion.li key={it.id} className={k.card} style={rowStyle} variants={itemVariants}>
                <span>{it.title}</span>
                <span className={k.muted}>{it.meta}</span>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          // Chữ "Đang tải" rời đi nhanh hơn nội dung vào (ra < vào)
          <motion.p key="loading" className={k.muted} style={loadingStyle} exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}>
            Đang tải hoá đơn…
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
```

Nguồn: [NN/g — Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/) · [web.dev — Cumulative Layout Shift (CLS)](https://web.dev/articles/cls) · [Motion — Animation (variants, stagger)](https://motion.dev/docs/react-animation)
