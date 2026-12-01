<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# text-mask-reveal — Chữ trồi lên từ mặt nạ (Text mask reveal)
Theo cuộn (scroll-driven) · expressive · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Tiêu đề trong app phải đọc được ngay; chờ ~0.9s để chữ trồi lên là trễ vô ích, lặp lại mỗi lần vào màn. |
| marketing | ● recommended | Hero headline, tiêu đề case study, một lần mỗi trang. Đây là chỗ đáng dùng thời lượng dur.xl. |
| ecommerce | ◐ restrained | Chỉ banner chiến dịch/lookbook. Không dùng cho tên sản phẩm, giá, hay tiêu đề danh mục. |
| fintech | ○ avoid | Trong app không dùng. Trên landing của sản phẩm tài chính, một hero tĩnh rõ ràng truyền đạt tin cậy tốt hơn. |

- **Thông số:** Mỗi dòng dur.xl (700ms) — vượt ngưỡng 500ms của UI, có motion-lint-allow (hero, chạy một lần). Tổng 3 dòng ~0.86s; easing ease.enter (decelerate: chữ trồi nhanh rồi đáp nhẹ); Cha overflow hidden, con y '100%' → 0; stagger theo dòng staggerStep.loose (80ms, có thể tới ~100–120ms cho hero lớn); phụ đề fade sau dòng cuối
- **Reduced motion:** Bỏ dịch chuyển y; mỗi dòng chỉ fade opacity trong dur.md, không stagger.
- **Liên quan:** `kinetic-text-split`, `scroll-reveal`, `list-stagger-reveal`

## Là gì
Mỗi dòng của tiêu đề lớn nằm trong một "khe" có `overflow: hidden`. Dòng chữ bắt đầu ở ngay dưới mép khe (y 100%, bị che) rồi trồi lên vị trí. Các dòng lần lượt trồi, cách nhau ~80–100ms.

Khác `kinetic-text-split` ở chỗ: tách theo **dòng** thay vì theo từ, nên chữ trong mỗi dòng không bị cắt nhịp và đọc liền hơn. Một tiêu đề chỉ dùng một trong hai.

## So với bản thuần
**Bản thuần:** Tiêu đề có sẵn khi trang tải. Đọc được ngay, nhưng trên landing mà mọi đối thủ đều có một tiêu đề lớn tĩnh, nó không có khoảnh khắc nào để nhớ.

**Có hiệu ứng:** Các dòng mọc lên từ đường kẻ vô hình, theo nhịp đọc: dòng 1, rồi dòng 2, rồi dòng 3, cuối cùng phụ đề mờ vào. Tiêu đề được "trình bày" như một câu nói, không phải dán lên.

**Tại sao khác:**
- *Dẫn nhịp đọc:* stagger theo dòng áp thứ tự đọc từ trên xuống. Mắt theo từng dòng vừa xuất hiện, câu chữ được đọc trọn thay vì quét lướt.
- *Chuyển động có giới hạn:* chữ chỉ đi đúng một chiều cao dòng (~30px), không bay từ xa vào. Mặt nạ giấu điểm xuất phát nên trông như chữ có sẵn trong trang, chỉ "lộ ra", tinh tế hơn fade-up thông thường.
- *Thương hiệu, không phải tác vụ:* giá trị là cảm giác chăm chút và nhịp điệu. Trả bằng ~0.9s người dùng chưa đọc được tiêu đề.
- *Thời lượng dài có lý do:* dur.xl (700ms) vượt mức UI vì chạy đúng một lần, ở vị trí trung tâm, với quãng đi ngắn. Ngắn hơn (240ms) thì trông như giật, mất nhịp trình bày.

**Khi bản thuần tốt hơn:** Mọi nơi ngoài hero marketing: tiêu đề trang trong app, trang được vào lại nhiều lần (lần thứ ba thì hiệu ứng chỉ còn là chờ), trang mà LCP là tiêu đề (chữ ẩn ở frame đầu làm trải nghiệm tải cảm nhận chậm hơn), và mọi người dùng bật reduced motion.

## Khi dùng / khi tránh
- **Dùng:** headline hero landing, tiêu đề section kể chuyện, màn chào portfolio. Một lần mỗi trang.
- **Tránh:** body text, đoạn dài, danh sách; nhiều tiêu đề trên cùng trang đều reveal (thành nhiễu); tách theo từng ký tự cho câu dài (xem kinetic-text-split, còn chậm hơn).

## Thông số
- Cấu trúc: dòng cha `display: block; overflow: hidden`, con `display: block` animate `y: "100%" → 0`.
- Mỗi dòng dur.xl, ease.enter; stagger staggerStep.loose (80ms). Hero rất lớn có thể 100–120ms, tổng không quá ~1.2s.
- Tách dòng thủ công theo cụm nghĩa. Tách tự động theo bề rộng phải đo lại khi resize (đổi font, đổi viewport).
- `aria-label` = cả câu trên thẻ heading, các span dòng `aria-hidden`, để screen reader đọc một lần, không ngắt quãng.
- Chừa `padding-bottom` 2–4px ở khe để không cắt chân chữ (g, y, dấu nặng tiếng Việt).

## Lỗi thường gặp
- Khe dùng `line-height` sát: dấu tiếng Việt (ặ, ỵ) và chân chữ bị cắt cả sau khi animation xong.
- Không có fallback khi JS lỗi/SSR: chữ kẹt ở y 100%, hero trống. Kiểm tra khi tắt JS.
- Stagger quá chậm (≥200ms) với 4–5 dòng: người dùng chờ hơn 1.5s để đọc headline.
- Chạy lại mỗi lần cuộn qua (`once: false`) khi gắn với whileInView.

## Ghi chú nền tảng
- **Web desktop:** nơi hiệu ứng có tác dụng nhất (tiêu đề lớn, nhiều khoảng trống).
- **Web mobile:** tiêu đề xuống nhiều dòng hơn; gộp lại còn 2–3 khe hoặc giảm stagger để tổng thời gian không tăng.
- **Native app:** hiếm dùng; màn chào native nên ngắn, và hệ điều hành đã có animation mở app riêng.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { motion } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demo-kit";

// Tách dòng THỦ CÔNG theo ý nghĩa. Tách tự động theo bề rộng sẽ đổi khi đổi cỡ màn hình
// (cần đo lại khi resize), và dễ cắt giữa cụm từ.
const lines = ["Thanh toán quốc tế", "nhanh như", "chuyển khoản nội địa."];
const full = lines.join(" ");

const h1 = { margin: 0, fontSize: 28, lineHeight: 1.15, letterSpacing: -0.5 };
// overflow hidden ở dòng cha = "mặt nạ". paddingBottom chừa chỗ cho chân chữ (g, y, dấu nặng) không bị cắt.
const mask = { display: "block", overflow: "hidden", paddingBottom: 3 };

export function Plain() {
  return (
    <div className={k.center} style={{ alignItems: "flex-start", padding: 24 }}>
      <h1 style={h1}>
        {lines.map((l) => (
          <span key={l} style={mask}><span style={{ display: "block" }}>{l}</span></span>
        ))}
      </h1>
      <p className={k.muted}>Phí 0,2%, tiền về trong 10 phút.</p>
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  // motion-lint-allow duration-too-long — dùng dur.xl (700ms > 500ms của UI): hero marketing chạy MỘT lần khi vào trang,
  // mỗi dòng đi quãng = 100% chiều cao chữ, cần đủ dài để mắt kịp đọc nhịp từng dòng. Không dùng cho UI lặp lại.
  const lineT = (i: number) => ({ duration: dur.xl, ease: ease.enter, delay: i * staggerStep.loose });
  return (
    <div className={k.center} style={{ alignItems: "flex-start", padding: 24 }}>
      {/* Screen reader đọc nguyên câu một lần; các span tách dòng bị ẩn khỏi cây a11y */}
      <h1 style={h1} aria-label={full}>
        {lines.map((l, i) => (
          <span key={l} style={mask} aria-hidden>
            <motion.span
              style={{ display: "block" }}
              // Dòng con nằm dưới mép mặt nạ (y 100%) rồi trồi lên: chữ "mọc" từ đường kẻ, không bay từ xa.
              // Stagger 80ms/dòng (staggerStep.loose): đủ tách nhịp, 3 dòng xong trong ~0.86s.
              // Reduced motion: không dịch chuyển, chỉ fade nhanh.
              initial={reduce ? { opacity: 0 } : { y: "100%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              transition={reduce ? { duration: dur.md, ease: ease.standard } : lineT(i)}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h1>
      {/* Phụ đề vào SAU dòng cuối, chỉ fade: một điểm nhấn là đủ, không reveal mọi thứ */}
      <motion.p
        className={k.muted}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.lg, ease: ease.enter, delay: reduce ? 0 : lines.length * staggerStep.loose + dur.md }}
      >
        Phí 0,2%, tiền về trong 10 phút.
      </motion.p>
    </div>
  );
}
```

Nguồn: [Motion — Animation (transition, delay)](https://motion.dev/docs/react-animation) · [NN/g — Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/) · [WCAG 2.3.3 — Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
