<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sticky-scrollytelling — Kể chuyện theo cuộn với hình dính (Sticky scrollytelling)
Theo cuộn (scroll-driven) · moderate · cost medium · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Báo cáo trong app cần xem toàn bộ cùng lúc, so sánh, lọc. Bắt người dùng cuộn qua từng bước mới thấy số liệu là cản trở. |
| marketing | ● recommended | Câu chuyện sản phẩm 3–5 bước, case study có số liệu. Đổi hình theo bước, không scrub từng px. |
| ecommerce | ◐ restrained | Trang giới thiệu sản phẩm cao cấp (chất liệu, quy trình). Không dùng cho trang danh mục hay chi tiết sản phẩm thường. |
| fintech | ◐ restrained | Báo cáo thường niên, trang giải thích sản phẩm đầu tư trên web marketing. Không dùng trong app giao dịch. |

- **Thông số:** Đổi hình theo bước: dur.lg (400ms); reduced motion dur.xs (100ms); easing ease.standard (đổi trạng thái tại chỗ); Cột hình position: sticky (CSS). Bước = floor(scrollYProgress × số bước). Cột lệch nhau staggerStep.normal (50ms). scaleY thay height
- **Reduced motion:** Hình vẫn đổi theo bước (là nội dung) nhưng chuyển trong dur.xs, không stagger.
- **Liên quan:** `scroll-reveal`, `chart-draw-in`, `bar-morph-update`, `horizontal-scroll-section`

## Là gì
Một hình (biểu đồ, ảnh sản phẩm) dính cố định một bên màn hình, trong khi các khối chữ cuộn qua bên cạnh. Mỗi khi một khối chữ mới vào giữa khung, hình chuyển sang trạng thái minh hoạ cho khối đó.

## So với bản thuần
**Bản thuần:** Hình vẫn dính (sticky là CSS), nhưng khi qua bước mới, các cột của biểu đồ nhảy sang chiều cao mới trong 1 frame. Người đọc thấy hình "đã khác" mà không thấy cái gì thay đổi, tăng hay giảm bao nhiêu.

**Có hiệu ứng:** Qua bước mới, từng cột co giãn tới giá trị mới trong 400ms, lệch nhau 50ms. Mắt thấy cột 1 giảm, cột 3 tăng, đúng điều đoạn văn đang nói.

**Tại sao khác:**
- *Hiểu thay đổi dữ liệu:* chuyển động biểu diễn chính phép so sánh trước–sau. Đổi tức thì buộc người đọc ghi nhớ hình cũ rồi so trong đầu (tốn trí nhớ làm việc); animate cho họ *thấy* sự chênh lệch.
- *Change blindness:* thay đổi trong một vùng hình lớn mà không có chuyển động thường bị bỏ sót khi mắt đang đọc chữ ở cột bên.
- *Neo chú ý:* hình đứng yên tại chỗ làm mốc, chữ là thứ duy nhất trôi. Người đọc không phải tìm lại biểu đồ ở mỗi đoạn.
- *Trigger theo bước, không scrub theo px:* hình chỉ đổi ở ranh giới bước. Dừng cuộn giữa chừng thì hình đứng yên ở trạng thái đọc được, không kẹt ở nửa đường.

**Khi bản thuần tốt hơn:** Khi người dùng cần xem và so sánh mọi trạng thái cùng lúc (dashboard, báo cáo tài chính): một biểu đồ tĩnh nhiều series hoặc small multiples tốt hơn nhiều so với bắt cuộn tuần tự. Trên mobile hẹp, xếp dọc (hình rồi chữ cho từng bước) thường dễ đọc hơn sticky chiếm nửa màn.

## Khi dùng / khi tránh
- **Dùng:** storytelling dữ liệu, giải thích quy trình 3–5 bước, case study, báo cáo thường niên trên web.
- **Tránh:** hơn 6 bước (người đọc mất mạch); chặn/đổi tốc độ cuộn (scrolljacking); hình đổi khác hẳn ở mỗi bước (khi đó không có gì để "thấy thay đổi", fade đơn giản đủ).

## Thông số
- Cột hình: `position: sticky; top: 0` với chiều cao bằng khung. Phần tử cuộn cha không được có `overflow: hidden` ở giữa (sticky sẽ chết).
- Bước hiện tại: `useMotionValueEvent(scrollYProgress, "change")` rồi `setState` chỉ khi đổi bước. Ở trang thật dùng `useInView` cho từng khối chữ với `amount: 0.5` cho chính xác hơn.
- Đổi hình: dur.lg, ease.standard, stagger staggerStep.normal giữa các cột.
- Khối chữ ngoài bước hiện tại giảm opacity ~0.4 để dẫn mắt.

## Lỗi thường gặp
- Scrub trực tiếp chiều cao cột theo px cuộn: hình luôn ở trạng thái trung gian, khó đọc số, và mọi cú cuộn nhỏ làm biểu đồ rung.
- Animate `height` của cột thay vì `scaleY` + `transformOrigin` đáy.
- Nội dung chỉ có trong hình: screen reader không đọc được. Mỗi bước phải có chữ/aria-label mô tả số liệu.
- `setState` mỗi sự kiện cuộn: re-render 60 lần/giây. Chỉ set khi chỉ số bước đổi (React tự bỏ qua khi giá trị bằng nhau).

## Ghi chú nền tảng
- **Web desktop:** bố cục hai cột là chuẩn. Kiểm tra màn thấp (laptop 13") để hình sticky không bị cắt.
- **Web mobile:** chuyển hình lên trên, sticky chiếm ≤40% chiều cao, hoặc bỏ sticky và xếp dọc.
- **Native app:** hiếm; onboarding native thường dùng trang lật (pager) thay vì cuộn.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useRef, useState, type RefObject } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demo-kit";

// Mỗi bước kể một ý, hình bên trái đổi theo. values = chiều cao tương đối 3 cột (0–1).
const steps = [
  { title: "Q1: chi phí cao", text: "Phí cổng thanh toán chiếm 3,1% doanh thu.", values: [0.9, 0.5, 0.3] },
  { title: "Q2: đổi đối tác", text: "Chuyển sang cổng mới, phí còn 1,8%.", values: [0.6, 0.7, 0.4] },
  { title: "Q3: tự động đối soát", text: "Bỏ 40 giờ đối soát tay mỗi tháng.", values: [0.35, 0.8, 0.9] },
];
const STEP_H = 200;

/** Bước đang đọc = vị trí cuộn chia đều cho số bước. Dùng chung cho Plain và Animated. */
function useActiveStep(ref: RefObject<HTMLDivElement | null>) {
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ container: ref });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  return active;
}

const layout = { display: "flex", gap: 12, padding: "0 16px" };
// Cột hình dính trên cùng trong suốt quãng cuộn của cột chữ (CSS sticky, không phải JS)
const stickyCol = { position: "sticky" as const, top: 0, height: 220, width: 140, flexShrink: 0, display: "flex", alignItems: "center" };
const chart = { width: "100%", height: 120, display: "flex", alignItems: "flex-end", gap: 8, padding: 10, boxSizing: "border-box" as const };
const barStyle = { flex: 1, height: "100%", borderRadius: 4, background: "var(--k-accent)", transformOrigin: "50% 100%" };

function Steps({ active }: { active: number }) {
  return (
    <div style={{ flex: 1 }}>
      {steps.map((s, i) => (
        <div key={s.title} style={{ height: STEP_H, display: "flex", alignItems: "center" }}>
          <div className={k.card} style={{ opacity: i === active ? 1 : 0.4 }}>
            <strong>{s.title}</strong>
            <p className={k.muted}>{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Plain() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActiveStep(ref);
  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <div style={layout}>
        <div style={stickyCol}>
          {/* Bản thuần: cột đổi chiều cao tức thì khi qua bước mới */}
          <div className={k.card} style={chart} aria-label={steps[active].title}>
            {steps[active].values.map((v, i) => (
              <div key={i} style={{ ...barStyle, transform: `scaleY(${v})` }} />
            ))}
          </div>
        </div>
        <Steps active={active} />
      </div>
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActiveStep(ref);
  const reduce = useReduced();
  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <div style={layout}>
        <div style={stickyCol}>
          <div className={k.card} style={chart} aria-label={steps[active].title}>
            {steps[active].values.map((v, i) => (
              <motion.div
                key={i}
                style={barStyle}
                initial={false}
                // Chuyển theo BƯỚC (trigger), không scrub theo từng px: người đọc dừng ở bước nào thì hình đứng yên ở đó.
                // scaleY thay cho height; mỗi cột trễ nhẹ để mắt so được cột trước–sau.
                animate={{ scaleY: v }}
                transition={reduce ? { duration: dur.xs, ease: ease.standard } : { duration: dur.lg, ease: ease.standard, delay: i * staggerStep.normal }}
              />
            ))}
          </div>
        </div>
        <Steps active={active} />
      </div>
    </div>
  );
}
```

Nguồn: [Motion — useScroll](https://motion.dev/docs/react-use-scroll) · [NN/g — Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/) · [MDN — position: sticky](https://developer.mozilla.org/en-US/docs/Web/CSS/position)
