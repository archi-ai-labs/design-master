<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# svg-path-draw — Vẽ nét minh hoạ SVG (SVG path draw)
Thương hiệu & biểu cảm · expressive · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ minh hoạ empty state hoặc màn hình hoàn tất onboarding, 1 lần. Không cho icon trong UI làm việc. |
| marketing | ● recommended | Logo, minh hoạ hero, sơ đồ kể chuyện khi cuộn tới. Có giá trị khi nét vẽ là một phần ngôn ngữ thương hiệu (line-art). |
| ecommerce | ◐ restrained | Minh hoạ trang chiến dịch, hoặc dấu ✓ đặt hàng thành công. Không cho lưới sản phẩm. |
| fintech | ◐ restrained | Dấu ✓ thanh toán thành công tự vẽ trong ≤dur.md là hợp lý. Minh hoạ trang trí trong app thì tránh. |

- **Thông số:** Nét chính dur.xl (700ms), nét phụ dur.md-dur.lg; tổng chuỗi ~1.5s, chỉ cho hero chạy 1 lần. Dấu ✓ trong UI: dur.md; easing ease.standard (nét đi đều tốc độ, như tay vẽ); pathLength 0 → 1 lần lượt từng nét; phần tô (fill) fade sau khi nét khép; chữ không chờ hình
- **Reduced motion:** Không vẽ nét: cả hình fade opacity dur.md.
- **Liên quan:** `chart-draw-in`, `kinetic-text-split`, `celebration-confetti`, `copy-confirm`, `illustration-plays-once`

## Là gì
Các nét của một hình SVG (logo, minh hoạ, dấu ✓) lần lượt hiện ra như được vẽ bằng tay, rồi phần màu tô xuất hiện sau cùng.

## So với bản thuần
**Bản thuần:** Logo/minh hoạ hiện nguyên vẹn ngay. Rõ ràng, nhưng là một hình tĩnh như mọi hình khác.

**Có hiệu ứng:** Chân trời, rồi dãy núi, rồi mặt trời lần lượt được vẽ ra trong ~1.5s. Người xem thấy hình được "tạo ra", chú ý tới cấu trúc của nó.

**Tại sao khác:**
- *Thứ tự xây dựng:* vẽ từng nét dẫn mắt theo thứ tự tác giả chọn (nền → chủ thể → điểm nhấn), giống người vẽ phác trên giấy. Hình được đọc theo cấu trúc, không chỉ theo tổng thể.
- *Dấu vết bàn tay:* nét chạy đều tốc độ gợi cảm giác thủ công. Hợp với thương hiệu có ngôn ngữ line-art.
- *Dấu ✓ thành công:* một nét tự vẽ ngắn (≤240ms) xác nhận hoàn thành rõ hơn icon xuất hiện tức thì, vì người dùng thấy nó "xảy ra".
- *Chi phí:* minh hoạ chưa hoàn chỉnh trong 1-1.5s. Nếu hình mang thông tin (sơ đồ), người dùng phải chờ.

**Khi bản thuần tốt hơn:** Icon trong UI (mọi icon tự vẽ = cả giao diện chờ), minh hoạ xuất hiện lặp lại mỗi lần vào trang, logo trên header mỗi lần chuyển trang, và hình có nét tô (fill) là chủ đạo: vẽ viền một hình khối đặc trông lạ.

## Khi dùng / khi tránh
- **Dùng:** logo/minh hoạ hero 1 lần, sơ đồ khi cuộn tới, empty state, dấu ✓ thành công.
- **Tránh:** icon hệ thống; hình nhiều chục path vẽ cùng lúc; chạy lại mỗi lần re-render; bắt nội dung chữ chờ hình vẽ xong.

## Thông số
- `motion.path` / `motion.circle` với `pathLength` 0 → 1. Motion tự đặt `stroke-dasharray`, không cần đo `getTotalLength()`.
- Nét dài lâu hơn nét ngắn (cùng tốc độ vẽ). Nét sau bắt đầu khi nét trước gần xong (cộng dồn delay).
- Tổng chuỗi ≤1.5s cho hero; ≤dur.md cho dấu ✓ trong UI.
- Chữ đi kèm hiện ngay hoặc gần như ngay: thông tin không bị khoá sau trang trí.
- `role="img"` + `aria-label` trên `svg`.

## Lỗi thường gặp
- Path có `fill` đang hiện trong lúc vẽ viền: khối màu xuất hiện trước, nét vẽ vô nghĩa. Tách fill ra lớp riêng, fade sau.
- Path xuất từ Figma/Illustrator là outline (2 đường biên của 1 nét): vẽ ra 2 đường song song. Cần path dạng stroke.
- Hướng path ngược (vẽ từ phải sang trái) do thứ tự điểm khi xuất file.
- `strokeLinecap` mặc định butt: đầu nét cụt, trông máy móc. Dùng round.

## Ghi chú nền tảng
- **iOS:** SwiftUI `trim(from:to:)` trên Shape cho cùng hiệu ứng; dấu ✓ kết hợp haptic `.success`.
- **Android:** `AnimatedVectorDrawable` với `trimPathEnd`, hoặc Compose `PathMeasure`.
- **Web:** Lottie là lựa chọn khi minh hoạ phức tạp, nhưng thêm ~50KB runtime; vài path thì Motion là đủ.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { motion } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

// Minh hoạ đường nét: đường chân trời, dãy núi, mặt trời
const horizon = "M10 120 L230 120";
const ridge = "M20 120 L80 50 L110 85 L150 30 L210 120";
const stroke = { fill: "none", stroke: "var(--k-fg)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Thứ tự vẽ: chân trời → núi → mặt trời → tô màu. Cộng dồn để mỗi nét bắt đầu khi nét trước gần xong. */
const t = {
  horizon: 0,
  ridge: dur.md,
  sun: dur.md + dur.lg,
  fill: dur.md + dur.lg + dur.md,
};

export function Plain() {
  return (
    <Center>
      <svg viewBox="0 0 240 130" width={240} height={130} role="img" aria-label="Logo Archi Labs: núi và mặt trời">
        <circle cx={185} cy={45} r={16} fill="var(--k-accent)" opacity={0.25} />
        <circle cx={185} cy={45} r={16} {...stroke} stroke="var(--k-accent)" />
        <path d={horizon} {...stroke} />
        <path d={ridge} {...stroke} />
      </svg>
      <strong>Archi Labs</strong>
      <p className={k.muted}>Kiến trúc cho đội sản phẩm</p>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Reduced motion: không vẽ nét, cả hình chỉ fade vào
  const draw = (delay: number, d: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: dur.md, ease: ease.standard } }
      : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: d, ease: ease.standard, delay } };
  return (
    <Center>
      <svg viewBox="0 0 240 130" width={240} height={130} role="img" aria-label="Logo Archi Labs: núi và mặt trời">
        {/* Phần tô xuất hiện cuối cùng, sau khi nét viền đã khép */}
        <motion.circle
          cx={185}
          cy={45}
          r={16}
          fill="var(--k-accent)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : t.fill }}
        />
        <motion.circle cx={185} cy={45} r={16} {...stroke} stroke="var(--k-accent)" {...draw(t.sun, dur.lg)} />
        <motion.path d={horizon} {...stroke} {...draw(t.horizon, dur.md)} />
        {/* Nét chính dài nhất → lâu nhất. dur.xl: hiệu ứng thương hiệu, chạy 1 lần ở hero */}
        <motion.path d={ridge} {...stroke} {...draw(t.ridge, dur.xl)} />
      </svg>
      {/* Chữ hiện ngay, không đợi hình vẽ xong: thông tin không bị khoá sau trang trí */}
      <strong>Archi Labs</strong>
      <motion.p
        className={k.muted}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : staggerStep.loose }}
      >
        Kiến trúc cho đội sản phẩm
      </motion.p>
    </Center>
  );
}
```

Nguồn: [Motion — SVG animation (pathLength)](https://motion.dev/docs/react-svg-animation) · [MDN — stroke-dashoffset](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dashoffset) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-usability/)
