<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# marquee-loop — Dải chạy ngang vô hạn (Marquee loop)
Thương hiệu & biểu cảm · moderate · cost low · a11y high

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Trong app, nội dung tự chạy là thứ người dùng không thể đọc theo nhịp của mình. Không có trường hợp hợp lý. |
| marketing | ◐ restrained | Dải logo khách hàng, dải từ khoá thương hiệu. Chậm, có tạm dừng, và nội dung trong dải không được là thông tin bắt buộc phải đọc. |
| ecommerce | ○ avoid | Announcement bar chạy chữ (Freeship đơn từ 500k...) khó đọc, dễ bỏ lỡ điều kiện. Dùng thanh tĩnh hoặc xoay vòng có nút điều khiển. |
| fintech | ○ avoid | Dải giá chạy (ticker tape) đẹp mắt nhưng không đọc được giá nào chính xác. Dùng bảng/watchlist tĩnh có cập nhật. |

- **Thông số:** 1 vòng ~14s (~40px/s). Đây là tốc độ vòng lặp, không phải transition UI nên không lấy từ dur.*; easing ease.linear (vòng lặp đều; easing làm dải khựng mỗi vòng); 2 bản sao nội dung, x 0% → -50%, repeat Infinity; tạm dừng khi hover/focus + nút Tạm dừng; mép mờ bằng mask-image
- **Reduced motion:** Không chạy: hiển thị tĩnh (hoặc wrap thành lưới). Bắt buộc useReducedMotion.
- **Liên quan:** `horizontal-scroll-section`, `gradient-ambient-bg`, `carousel-snap-drag`, `motion-has-purpose-and-respects-reduced`

## Là gì
Một dải nội dung (thường là logo) chạy ngang liên tục, nối đuôi không có điểm đầu cuối. Kỹ thuật: nhân đôi nội dung, dịch -50% rồi lặp lại.

## So với bản thuần
**Bản thuần:** Hàng logo tĩnh. Thấy được 4-5 logo đầu, phần còn lại bị cắt hoặc phải xuống dòng thành lưới.

**Có hiệu ứng:** Dải logo trôi chậm, lần lượt cho thấy hết. Section có nhịp, trang trông "sống" mà không cần người dùng làm gì.

**Tại sao khác:**
- *Nhiều nội dung trong ít chỗ:* marquee cho thấy 10 logo trong khung chỉ chứa 5, đổi lại người dùng không chọn được thời điểm xem.
- *Cảm giác số lượng:* dòng chảy không dứt gợi "rất nhiều khách hàng". Đó là tác dụng cảm xúc, không phải thông tin.
- *Mất quyền kiểm soát:* người đọc không đọc theo nhịp của mình được. Chữ đang đọc trôi đi; muốn đọc lại phải chờ một vòng.
- *Chuyển động ngoại vi thường trực:* khi người dùng đọc nội dung cạnh đó, dải chạy liên tục kéo mắt đi. Đây là lý do WCAG 2.2.2 yêu cầu có cách dừng với mọi chuyển động tự chạy >5s, song song với nội dung khác.
- *Dấu hiệu "AI slop":* dải logo marquee nằm trong gần như mọi landing sinh tự động. Dùng vì "trông chuyên nghiệp" mà không nghĩ về nhịp trang, nó là dấu hiệu template rõ nhất.

**Khi bản thuần tốt hơn:** Khi có ít hơn ~8 mục (lưới tĩnh vừa đủ); khi nội dung là thông tin cần đọc (điều kiện khuyến mãi, giá); mọi app; và khi trang đã có chuyển động khác ở hero.

## Khi dùng / khi tránh
- **Dùng:** dải logo khách hàng/đối tác, dải từ khoá trang trí, chỉ khi bỏ lỡ một mục cũng không sao.
- **Tránh:** chữ thông tin (khuyến mãi, cảnh báo, giá); link bấm được bên trong dải (mục tiêu đang chạy); nhiều marquee chạy ngược chiều nhau; tốc độ nhanh.

## Thông số
- **Bắt buộc:** `useReducedMotion()` → không chạy. Có nút Tạm dừng nhìn thấy được (WCAG 2.2.2) và tạm dừng khi hover/focus.
- 30-50px/s. Nhanh hơn không đọc kịp tên logo.
- Track = 2 bản sao giống hệt, animate `x` 0% → -50%, `ease.linear`, `repeat: Infinity`. Bản sao thứ hai `aria-hidden`.
- Dùng `animate()` lấy controls để `pause()`/`play()`; dừng hẳn (`stop()`) khi unmount.
- Mép mờ bằng `mask-image` tĩnh, không animate mask.

## Lỗi thường gặp
- Không nhân đôi nội dung → khoảng trống/giật ở cuối mỗi vòng.
- Bản sao không `aria-hidden` → screen reader đọc danh sách 2 lần.
- Animate `left`/`margin` thay vì `transform`: reflow mỗi frame.
- Tạm dừng bằng cách đổi `animate` prop → dải nhảy về đầu. Dùng controls pause/play.
- Đặt `gap` giữa 2 bản sao trên track: track rộng 2G + gap nên -50% lệch gap/2 mỗi vòng → giật nhẹ ở chỗ nối. Để gap track = 0, đưa khoảng cách vào `padding-right` của mỗi nhóm.

## Ghi chú nền tảng
- **Web mobile:** vẫn chạy được (không phụ thuộc hover), nhưng tạm dừng khi chạm phải xử lý bằng nút riêng; giảm tốc độ vì khung hẹp.
- **iOS / Android native:** hiếm gặp và lạc ngôn ngữ hệ thống. Dùng carousel người dùng tự vuốt (carousel-snap-drag).
- **Pin:** dừng khi tab ẩn (`document.hidden`) hoặc khi dải ra khỏi viewport.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { ease } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

const logos = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne"];
/**
 * Một vòng (dịch hết 1 bản sao của dãy) mất 14s. Đây là TỐC ĐỘ của vòng lặp, không phải
 * thời lượng transition UI nên không lấy từ dur.*. Chậm ~40px/s để vẫn đọc được tên.
 */
const LOOP_S = 14;

const viewport = {
  width: "100%",
  overflow: "hidden",
  // Mờ 2 mép: logo không bị "cắt cụt" đột ngột ở rìa
  maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
} as const;
// gap của track = 0, khoảng cách cuối mỗi nhóm nằm trong paddingRight: track rộng đúng 2× nhóm → -50% khớp đúng 1 chu kỳ, không giật ở chỗ nối
const track = { display: "flex", width: "max-content" } as const;
const group = { display: "flex", gap: 8, paddingRight: 8 } as const;

function Logos({ hidden }: { hidden?: boolean }) {
  // Bản sao thứ 2 aria-hidden: screen reader chỉ đọc danh sách 1 lần
  return (
    <div style={group} aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <span key={l} className={k.chip}>{l}</span>
      ))}
    </div>
  );
}

export function Plain() {
  return (
    <Center>
      <p className={k.muted}>Được tin dùng bởi</p>
      <div style={viewport}>
        <div style={track}>
          <Logos />
          <Logos hidden />
        </div>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  const trackRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<ReturnType<typeof animate> | null>(null);
  const [paused, setPaused] = useState(false); // nút Tạm dừng (WCAG 2.2.2)
  const [hovered, setHovered] = useState(false); // hover/focus cũng dừng

  useEffect(() => {
    // Reduced motion: KHÔNG chạy, hiển thị tĩnh như bản thuần
    if (reduce || !trackRef.current) return;
    // Track gồm 2 bản sao giống hệt → dịch -50% rồi lặp lại là liền mạch, không thấy chỗ nối.
    // ease.linear: vòng lặp đều; easing vào/ra sẽ làm dãy khựng lại mỗi vòng.
    const c = animate(trackRef.current, { x: ["0%", "-50%"] }, { duration: LOOP_S, ease: ease.linear, repeat: Infinity });
    ctrl.current = c;
    return () => c.stop(); // Replay remount → dọn animation cũ
  }, [reduce]);

  useEffect(() => {
    if (paused || hovered) ctrl.current?.pause();
    else ctrl.current?.play();
  }, [paused, hovered]);

  return (
    <Center>
      <p className={k.muted}>Được tin dùng bởi</p>
      <div
        style={viewport}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div ref={trackRef} style={track}>
          <Logos />
          <Logos hidden />
        </div>
      </div>
      {!reduce && (
        // Đặt tuyệt đối ở góc để bố cục phần còn lại giống hệt bản thuần
        <button
          className={k.btnGhost}
          style={{ position: "absolute", right: 12, bottom: 12, padding: "6px 10px", fontSize: 12 }}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? "▶ Chạy tiếp" : "⏸ Tạm dừng"}
        </button>
      )}
    </Center>
  );
}
```

Nguồn: [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [Motion — animate() (playback controls)](https://motion.dev/docs/animate) · [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
