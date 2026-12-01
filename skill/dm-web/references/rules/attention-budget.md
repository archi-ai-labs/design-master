<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# attention-budget — Mỗi lúc chỉ một thứ chuyển động để gây chú ý
Phản hồi & trạng thái · Hướng dẫn sử dụng (usage guideline) · nên

> Trên một màn hình, tại một lúc, chỉ có tối đa một chuyển động gây chú ý (nhịp lan, lắc, nhấp nháy). Hiệu ứng ăn mừng chỉ cho mốc thật và hiếm, không cho thao tác hằng ngày.

- **Liên quan:** `attention-is-warm`, `key-control-prominent`, `motion-has-purpose-and-respects-reduced`, `badge-pulse`, `nudge-wiggle`, `celebration-confetti`, `like-burst`, `validation-shake`, `row-highlight-flash`

## Quy tắc
- Chuyển động gây chú ý gồm: nhịp lan quanh badge, lắc gợi ý, lắc báo lỗi, nhấp nháy dòng, confetti, hạt bắn quanh nút. Trên một màn hình, tại một lúc, chỉ một cái chạy.
- Nhiều thứ cùng cần chú ý thì chọn cái quan trọng nhất cho chuyển động. Những cái còn lại dùng màu ấm (`attention-is-warm`), số trên badge, hoặc thứ tự trong danh sách.
- Chuyển động gây chú ý chạy vài nhịp rồi dừng (khoảng 3 nhịp hoặc 3 giây). Người dùng đã nhìn thấy hay đã xử lý thì không chạy lại.
- Ăn mừng (confetti, hạt bắn) chỉ cho mốc thật và hiếm: xong onboarding, xuất bản bài đầu tiên, đạt mục tiêu. Không cho thao tác hằng ngày (lưu, gửi, đánh dấu xong) hay thao tác lặp trong danh sách.
- Phản hồi nhỏ ngay chỗ bấm (nhấn, đổi nhãn nút) và chỉ báo đang chờ không tính vào giới hạn này.

## Vì sao
Mắt ngoại vi bắt chuyển động trước mọi thứ khác, nên hai thứ cùng chuyển động sẽ tranh nhau và cả hai mất tác dụng. NN/g ghi chuyển động là cách gây chú ý rất mạnh, vì thế dễ thành xao nhãng khi dùng nhiều. Ăn mừng lặp lại hằng ngày cũng thành nhiễu: lần thứ mười không còn là phần thưởng, chỉ còn là thứ phải chờ.

## Sai và đúng
**Sai:** Thẻ "Tổng quan tuần này": chuông thông báo nhịp lan, huy hiệu "Chờ duyệt · 3" nhấp nháy, nút "Nâng cấp" lắc mỗi vài giây. Cả ba chạy cùng lúc và không bao giờ dừng.
**Đúng:** Cùng thẻ, chỉ chuông nhịp lan 3 nhịp rồi dừng. "Chờ duyệt · 3" là huy hiệu cam đứng yên, nút "Nâng cấp" đứng yên. Sau khoảng 3 giây cả thẻ yên lặng.
**Tại sao khác:** Mắt biết ngay chỗ cần nhìn vì chỉ một thứ chuyển động, rồi đọc được phần còn lại. Bài chờ duyệt vẫn nổi bật nhờ màu ấm và con số, không cần nhấp nháy.

## Ngoại lệ
- Lỗi chặn việc đang làm (gửi form bị từ chối) được kèm cú lắc của nó ngay cả khi nơi khác đang có chuyển động; lúc đó dừng chuyển động gây chú ý kia.
- Trang marketing có một chuyển động chủ đạo ở hero: vẫn tính là một, phần còn lại của trang đứng yên.

## Cách kiểm
- Mở từng màn hình ở trạng thái nhiều việc nhất (nhiều thông báo, nhiều việc chờ). Đếm số thứ đang tự chuyển động cùng lúc: nhiều hơn một là sai.
- Đợi 5 giây: mọi chuyển động gây chú ý đã dừng.
- Liệt kê chỗ dùng confetti, hạt bắn: mỗi chỗ là mốc hiếm, không phải thao tác hằng ngày.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

/**
 * Cùng một thẻ tổng quan, ba thứ cùng cần chú ý: thông báo mới, bài chờ duyệt, gói sắp hết.
 * Sai: cả ba cùng tự chuyển động mãi. Đúng: chỉ chuông nhịp lan 3 nhịp rồi dừng; hai thứ kia dùng màu ấm và số.
 */
type Mode = "all" | "one";

/** Chuông: 3 nhịp lan (~3,3s) ở bản Đúng. */
const PULSES = 3;

const warmBadge = { background: "var(--k-warn)" } as const;
const ring = { position: "absolute", inset: 0, borderRadius: 999, ...warmBadge } as const;
const pending = { display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)", fontSize: 12, fontWeight: 600 } as const;
const line = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, fontSize: 13 } as const;

function Bell({ mode, reduce }: { mode: Mode; reduce: boolean }) {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <button type="button" className={k.btnGhost} aria-label="Thông báo, 2 chưa đọc" style={{ padding: "6px 9px" }}>🔔</button>
      <span style={{ position: "absolute", top: -6, right: -8, display: "inline-flex" }}>
        {!reduce && (
          <motion.span aria-hidden="true" style={ring}
            initial={{ scale: 1, opacity: 0.5 }} animate={{ scale: 2.2, opacity: 0 }}
            // Sai: lan mãi. Đúng: 3 nhịp rồi thôi, nghỉ dur.lg giữa các nhịp.
            transition={{ duration: dur.xl, ease: ease.enter, repeat: mode === "all" ? Infinity : PULSES - 1, repeatDelay: dur.lg }} />
        )}
        <span className={k.badge} style={{ position: "relative", ...warmBadge }}>2</span>
      </span>
    </span>
  );
}

function Dashboard({ mode }: { mode: Mode }) {
  const id = useId();
  const reduce = !!useReduced();
  const loud = mode === "all" && !reduce;
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 12 }}>
        <div style={line}>
          <strong id={id} style={{ fontSize: 14 }}>Tổng quan tuần này</strong>
          <Bell mode={mode} reduce={reduce} />
        </div>
        <div style={line}>
          <span>Bài đã đăng</span>
          <strong>12</strong>
        </div>
        <div style={line}>
          <span>Bài cần duyệt</span>
          {/* Sai: nhấp nháy chậm mãi (~1 nhịp/1,4s). Đúng: huy hiệu cam đứng yên, số nói đủ. */}
          <motion.span style={pending}
            animate={loud ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
            transition={loud ? { duration: dur.xl * 2, ease: ease.standard, repeat: Infinity } : { duration: dur.xs }}>
            Chờ duyệt · 3
          </motion.span>
        </div>
        <div style={{ ...line, borderTop: "1px solid var(--k-line)", paddingTop: 12 }}>
          <span className={k.muted} style={{ margin: 0 }}>Gói Miễn phí: còn 2/10 bài</span>
          {/* Sai: lắc mỗi ~2s, không bao giờ thôi. Đúng: đứng yên. */}
          <motion.button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}
            animate={loud ? { rotate: [0, -6, 6, -4, 4, 0] } : { rotate: 0 }}
            transition={loud ? { duration: dur.lg, ease: ease.standard, repeat: Infinity, repeatDelay: dur.xl * 2 } : { duration: dur.sm }}>
            Nâng cấp
          </motion.button>
        </div>
      </section>
    </div>
  );
}

/** Sai: chuông lan, "Chờ duyệt" nhấp nháy, "Nâng cấp" lắc — cả ba cùng lúc và không bao giờ dừng. */
export function Wrong() {
  return <Dashboard mode="all" />;
}

/** Đúng: chỉ chuông lan 3 nhịp rồi dừng; "Chờ duyệt" là huy hiệu cam đứng yên; "Nâng cấp" đứng yên. Reduced motion: không có vòng lan. */
export function Right() {
  return <Dashboard mode="one" />;
}
```

Nguồn: [NN/g: Animation for Attention and Comprehension](https://www.nngroup.com/articles/animation-usability/) · [NN/g: The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/) · [WCAG 2.2 Understanding 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
