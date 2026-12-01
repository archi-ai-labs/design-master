<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# gradient-ambient-bg — Nền gradient trôi chậm (Ambient gradient background)
Thương hiệu & biểu cảm · subtle · cost high · a11y high

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Nền động sau bảng và form làm giảm tương phản không đều và tốn pin cả ngày làm việc. Không có lý do. |
| marketing | ◐ restrained | Hero của landing khi thương hiệu cần cảm giác mềm, sống. Chậm, mờ nhạt, có nút tạm dừng. Không trải khắp trang. |
| ecommerce | ○ avoid | Ảnh sản phẩm cần nền ổn định để màu sắc trung thực. Nền đổi màu làm lệch cảm nhận màu sản phẩm. |
| fintech | ○ avoid | Trong app thì không. Trên trang marketing, nền mờ tĩnh truyền đạt cùng thẩm mỹ mà không có rủi ro tiền đình và pin. |

- **Thông số:** Chu kỳ mỗi đốm 9-15s, khác nhau giữa các đốm. Đây là tốc độ vòng lặp nền, không phải transition UI; easing ease.standard với repeatType mirror (đi rồi về, không nhảy đầu vòng); 2-3 đốm radial-gradient, chỉ animate x/y/scale; KHÔNG animate filter blur; opacity 0.3-0.4; nút tạm dừng
- **Reduced motion:** Nền tĩnh (giữ màu, bỏ chuyển động). Bắt buộc useReducedMotion.
- **Liên quan:** `marquee-loop`, `parallax-layers`, `scroll-reveal`, `motion-has-purpose-and-respects-reduced`

## Là gì
Vài đốm màu lớn, mềm mép trôi và phình rất chậm phía sau nội dung hero, tạo nền gradient "thở" liên tục.

## So với bản thuần
**Bản thuần:** Cùng các đốm màu, đứng yên. Nền vẫn có chiều sâu màu, trang tĩnh.

**Có hiệu ứng:** Các đốm trôi chậm theo chu kỳ 9-15s. Hero có cảm giác sống, ấm, như ánh sáng thay đổi.

**Tại sao khác:**
- *Không khí, không thông tin:* chuyển động nền không mang ý nghĩa nào; nó chỉ tạo tâm trạng. Toàn bộ giá trị là cảm xúc thương hiệu.
- *Chậm để không bị chú ý:* ở 9-15s/chu kỳ, mắt khó nhận ra chuyển động trực tiếp, chỉ cảm thấy nền "khác" mỗi lần nhìn lại. Nhanh hơn, nó thành vật tranh chú ý với headline.
- *Chi phí ẩn:* chạy liên tục nghĩa là GPU làm việc liên tục, tốn pin trên laptop/điện thoại suốt thời gian tab mở. Với người nhạy cảm tiền đình, mảng màu lớn di chuyển chậm vẫn có thể gây khó chịu.
- *Dấu hiệu "AI slop":* nền blob gradient tím-xanh trôi là hình ảnh đặc trưng của landing AI/SaaS sinh tự động năm 2023-2026. Dùng mặc định, trang lập tức lẫn vào đám đông.

**Khi bản thuần tốt hơn:** Gần như luôn luôn. Gradient tĩnh cho 90% thẩm mỹ với 0% chi phí. Đặc biệt: sau chữ dài (tương phản đổi theo thời gian), trên mobile (pin), và trong mọi app.

## Khi dùng / khi tránh
- **Dùng:** 1 hero của landing có thương hiệu mềm mại (wellness, sáng tạo), khi đội thiết kế chọn chủ đích.
- **Tránh:** nền sau chữ dài; trải khắp trang; animate `filter: blur()` hoặc đổi màu gradient; tốc độ nhanh; nhiều đốm (>3).

## Thông số
- **Bắt buộc:** `useReducedMotion()` → nền tĩnh. Có nút tạm dừng (WCAG 2.2.2: chuyển động tự chạy >5s song song với nội dung). Dừng khi tab ẩn hoặc hero ra khỏi viewport.
- Đốm = `radial-gradient(circle, màu 0%, transparent 65%)`: mép tự mềm, **không cần `filter: blur`** (blur trên vùng 260px+ là một trong những thứ đắt nhất để render).
- Chỉ animate `x`, `y`, `scale`. Chu kỳ khác nhau giữa các đốm (9s, 12s, 15s) để không lộ nhịp lặp.
- `repeatType: "mirror"`: đi rồi về, không có cú nhảy về điểm đầu.
- Kiểm tương phản chữ ở trạng thái xấu nhất (đốm đậm nhất nằm sau chữ).

## Lỗi thường gặp
- Animate `filter: blur()` hoặc `background-position` của gradient lớn: repaint toàn vùng mỗi frame, quạt laptop chạy.
- Đổi màu gradient theo thời gian: tương phản chữ thay đổi, có lúc dưới chuẩn.
- Quên dọn animation khi unmount → vòng lặp chạy ngầm sau khi rời trang (SPA).
- Không có cách tắt: vi phạm WCAG 2.2.2.

## Ghi chú nền tảng
- **Web mobile:** cân nhắc tắt hẳn (pin, nhiệt), giữ nền tĩnh.
- **iOS / Android native:** hiếm khi hợp; nền động trong app làm app trông như màn hình chờ. Nếu cần, dùng Metal/AGSL shader và tôn trọng cài đặt giảm chuyển động của hệ thống.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

/**
 * Chu kỳ trôi của mỗi đốm: 9–15s, cố ý KHÁC NHAU để không lộ nhịp lặp.
 * Đây là tốc độ vòng lặp nền, không phải transition UI nên không lấy từ dur.*.
 */
const AMBIENT_S = 9;

const blobs = [
  { left: -60, top: -80, color: "var(--k-accent)", dx: 60, dy: 30 },
  { left: 170, top: -40, color: "var(--k-ok)", dx: -50, dy: 40 },
  { left: 60, top: 90, color: "var(--k-danger)", dx: 40, dy: -30 },
];

const hero = { position: "absolute", inset: 0, overflow: "hidden", background: "var(--k-bg)" } as const;
// radial-gradient tự mềm mép → KHÔNG cần filter: blur (blur trên vùng lớn rất đắt, nhất là mobile)
const blobStyle = (b: (typeof blobs)[number]) =>
  ({
    position: "absolute",
    left: b.left,
    top: b.top,
    width: 260,
    height: 260,
    borderRadius: "50%",
    opacity: 0.35,
    background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
    pointerEvents: "none",
  }) as const;
const content = { position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center" } as const;

function Content() {
  return (
    <div style={content}>
      <strong style={{ fontSize: 20 }}>Xây sản phẩm nhanh hơn</strong>
      <p className={k.muted}>Một nền tảng cho cả đội thiết kế và kỹ sư.</p>
      <button className={k.btn}>Dùng thử miễn phí</button>
    </div>
  );
}

export function Plain() {
  return (
    <div style={hero}>
      {blobs.map((b, i) => (
        <div key={i} aria-hidden style={blobStyle(b)} />
      ))}
      <Content />
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const ctrls = useRef<ReturnType<typeof animate>[]>([]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce) return; // Reduced motion: nền tĩnh như bản thuần
    const cs = blobs.flatMap((b, i) => {
      const el = refs.current[i];
      if (!el) return [];
      // Chỉ x/y/scale (transform). repeatType mirror: đi rồi về, không có cú "nhảy" về đầu vòng.
      // motion-lint-allow duration-too-long: vòng lặp nền 9–15s, chậm để gần như không nhận ra
      return [animate(el, { x: [0, b.dx], y: [0, b.dy], scale: [1, 1.15] }, { duration: AMBIENT_S + i * 3, ease: ease.standard, repeat: Infinity, repeatType: "mirror" })];
    });
    ctrls.current = cs;
    return () => cs.forEach((c) => c.stop()); // Replay remount → dọn vòng lặp cũ
  }, [reduce]);

  useEffect(() => {
    ctrls.current.forEach((c) => (paused ? c.pause() : c.play()));
  }, [paused]);

  return (
    <div style={hero}>
      {blobs.map((b, i) => (
        <div
          key={i}
          aria-hidden
          ref={(el) => {
            refs.current[i] = el;
          }}
          style={blobStyle(b)}
        />
      ))}
      <Content />
      {!reduce && (
        // WCAG 2.2.2: chuyển động tự chạy >5s, song song nội dung → phải có cách dừng
        <button
          className={k.btnGhost}
          style={{ position: "absolute", right: 10, bottom: 10, padding: "5px 9px", fontSize: 11 }}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Chạy nền động" : "Tạm dừng nền động"}
        >
          {paused ? "▶" : "⏸"}
        </button>
      )}
    </div>
  );
}
```

Nguồn: [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [web.dev — How to create high-performance CSS animations](https://web.dev/articles/animations-guide) · [MDN — radial-gradient()](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient)
