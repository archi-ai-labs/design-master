<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# motion-has-purpose-and-respects-reduced — Chuyển động có mục đích và tắt được
Phản hồi & trạng thái · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Chuyển động chỉ để giải thích thay đổi hoặc phản hồi thao tác. Bật giảm chuyển động thì giữ đổi độ mờ, màu; bỏ trượt, phóng to, parallax. Ra nhanh hơn vào. Lặp vô hạn chỉ cho chỉ báo đang chờ, idle rất nhẹ của minh hoạ, hoặc khi có nút tạm dừng.

- **Liên quan:** `illustration-plays-once`, `attention-budget`, `gesture-has-alternative`, `marquee-loop`, `gradient-ambient-bg`, `badge-pulse`, `skeleton-shimmer`, `parallax-layers`

## Quy tắc
- Mỗi chuyển động phải nói được nó làm gì: giải thích một thay đổi (vật đến từ đâu, đi đâu, cái gì vừa đổi) hoặc phản hồi một thao tác. Không nói được thì bỏ.
- Phần tử rời đi nhanh hơn lúc vào (ví dụ vào `dur.md`, ra `dur.sm`): thông tin cũ đã hết hạn, không cần giữ mắt.
- Khi người dùng bật giảm chuyển động (`prefers-reduced-motion`):
  - giữ: đổi độ mờ, đổi màu, phản hồi nhỏ tại chỗ (nhấn, focus);
  - bỏ: trượt quãng dài, phóng to thu nhỏ, xoay, parallax, chuyển động gắn cuộn;
  - trạng thái mới vẫn hiện ra đủ, chỉ không có đường đi.
- Lặp vô hạn chỉ được dùng cho chỉ báo đang chờ (spinner, skeleton shimmer), và dừng ngay khi xong. Riêng minh hoạ được giữ một chuyển động nghỉ rất nhẹ sau khi dừng, theo `illustration-plays-once`.
- Chuyển động khác tự chạy quá 5 giây (dải chữ chạy, nền động) phải có nút tạm dừng thấy được (WCAG 2.2.2).
- Minh hoạ chạy một lần rồi dừng theo `illustration-plays-once`. Số chuyển động gây chú ý trên một màn theo `attention-budget`.
- Thời lượng, easing lấy từ token (`dur.*`, `ease.*`).

## Vì sao
Chuyển động không có mục đích kéo mắt khỏi nội dung mà không cho người dùng biết thêm điều gì. NN/g phân biệt chuyển động giúp hiểu (vật đi đâu, cái gì đổi) với chuyển động chỉ để trang trí, loại sau làm chậm và gây xao nhãng. Người có rối loạn tiền đình có thể chóng mặt khi thấy vật trượt, phóng to hay parallax, nên WCAG 2.3.3 khuyên cho tắt chuyển động do thao tác gây ra. Chuyển động tự chạy liên tục làm người khó tập trung không đọc được trang, nên WCAG 2.2.2 (mức A) yêu cầu dừng được.

## Sai và đúng
**Sai:** Dải tin "📣 Ưu đãi tháng 12…" chạy ngang mãi, không có cách dừng, bật giảm chuyển động cũng vẫn chạy. Bấm "Xem chi tiết" thì bảng chi tiết bay từ ngoài khung vào trong 700ms, bấm "Đóng" thì bay ra chậm như lúc vào.
**Đúng:** Dải tin có nút "Tạm dừng", bấm là đứng yên. Bảng chi tiết mờ dần vào tại chỗ, nhích 8px trong 240ms, đóng thì mờ đi trong 150ms. Bật giảm chuyển động: dải tin đứng yên, bảng chỉ đổi độ mờ.
**Tại sao khác:** Bản Đúng chỉ dùng chuyển động để nói bảng vừa mở hay đóng, và cho người dùng dừng thứ trang trí. Người nhạy cảm với chuyển động tắt được nó mà không mất thông tin nào.

## Ngoại lệ
- Chuyển động đi theo tay người dùng (kéo, vuốt) vẫn giữ khi bật giảm chuyển động, vì nó không tự chạy. Bỏ phần quán tính và nảy sau khi thả tay.
- Trang marketing, onboarding được dùng chuyển động biểu cảm hơn (`dur.xl`), nhưng vẫn chạy một lần và tắt được.

## Cách kiểm
- Với mỗi animation trên màn hình, viết một câu: nó giải thích thay đổi gì hoặc phản hồi thao tác nào. Không viết được thì bỏ.
- Bật giảm chuyển động trong hệ điều hành rồi tải lại: không còn trượt, phóng, xoay, parallax; trạng thái vẫn đổi đúng.
- Tìm `repeat: Infinity`, `infinite` trong code: mỗi chỗ là chỉ báo đang chờ, idle rất nhẹ của minh hoạ, hoặc có nút tạm dừng thấy được.
- So thời lượng vào và ra của cùng một phần tử: ra ngắn hơn.
- Chạy `npm run lint:motion`: không có lỗi `infinite-no-reduce`.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

/**
 * Cùng một trang: dải tin chạy ngang (trang trí) và nút mở bảng chi tiết.
 * Sai: dải tin chạy mãi không dừng được; bảng bay từ ngoài khung vào/ra trong dur.xl.
 * Đúng: dải tin có nút "Tạm dừng"; bảng chỉ mờ dần + nhích distance.sm, ra nhanh hơn vào; reduced motion chỉ còn độ mờ.
 */
type Mode = "wrong" | "right";

const NEWS = ["Ưu đãi tháng 12: giảm 30% gói Pro", "Webinar viết content thứ Sáu", "Mẫu bài Tết đã có"];
/** Một vòng dải tin mất 12s: đây là TỐC ĐỘ vòng lặp (~40px/s để còn đọc được), không phải thời lượng transition UI nên không lấy từ dur.* */
const LOOP_S = 12;
/** Bảng ở bản Sai bay từ hẳn ngoài khung vào */
const OFFSTAGE = 360;

const track = { display: "flex", width: "max-content" } as const;
const group = { display: "flex", gap: 20, paddingRight: 20, fontSize: 12, whiteSpace: "nowrap" } as const;

function Ticker({ mode, reduce }: { mode: Mode; reduce: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<ReturnType<typeof animate> | null>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    // Đúng: reduced motion thì dải tin đứng yên. Sai: bỏ qua cài đặt, vẫn chạy (đúng cái lỗi quy tắc này chặn).
    if ((mode === "right" && reduce) || !trackRef.current) return;
    // Hai bản sao giống hệt: dịch -50% rồi lặp là liền mạch
    const c = animate(trackRef.current, { x: ["0%", "-50%"] }, { duration: LOOP_S, ease: ease.linear, repeat: Infinity });
    ctrl.current = c;
    return () => c.stop();
  }, [mode, reduce]);
  useEffect(() => { if (paused) ctrl.current?.pause(); else ctrl.current?.play(); }, [paused]);
  return (
    <div className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px 6px 12px" }}>
      <div style={{ flex: 1, minWidth: 0, overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}>
        <div ref={trackRef} style={track}>
          {[false, true].map((copy) => (
            <div key={String(copy)} style={group} aria-hidden={copy || undefined}>
              {NEWS.map((n) => <span key={n}>📣 {n}</span>)}
            </div>
          ))}
        </div>
      </div>
      {mode === "right" && !reduce && (
        // WCAG 2.2.2: chuyển động tự chạy quá 5 giây phải dừng được
        <button type="button" className={k.btnGhost} aria-pressed={paused} onClick={() => setPaused((p) => !p)} style={{ padding: "5px 9px", fontSize: 12, flex: "none" }}>
          {paused ? "▶ Chạy tiếp" : "⏸ Tạm dừng"}
        </button>
      )}
    </div>
  );
}

function Panel({ mode, reduce, onClose }: { mode: Mode; reduce: boolean; onClose: () => void }) {
  const id = useId();
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => { close.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
  const motionProps = mode === "wrong"
    // Sai: bay từ ngoài khung vào, ra cũng chậm như vào; không nói thêm điều gì
    ? { initial: { x: OFFSTAGE }, animate: { x: 0, transition: { duration: dur.xl, ease: ease.expressive } }, exit: { x: OFFSTAGE, transition: { duration: dur.xl, ease: ease.expressive } } }
    // Đúng: hiện tại chỗ, nhích nhẹ; ra (dur.sm) nhanh hơn vào (dur.md). Reduced motion: chỉ độ mờ.
    : { initial: { opacity: 0, y: reduce ? 0 : distance.sm }, animate: { opacity: 1, y: 0, transition: { duration: dur.md, ease: ease.enter } }, exit: { opacity: 0, transition: { duration: dur.sm, ease: ease.exit } } };
  return (
    <motion.div {...motionProps} className={k.panel} role="dialog" aria-labelledby={id} onKeyDown={onKey}
      style={{ position: "absolute", top: 12, right: 12, bottom: 12, width: 196, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 6, zIndex: 2 }}>
      <strong id={id} style={{ fontSize: 14 }}>Webinar viết content</strong>
      <p className={k.muted} style={{ margin: 0 }}>Thứ Sáu 05/12 · 20:00</p>
      <p className={k.muted} style={{ margin: 0 }}>Cách viết bài bán khoá học trong 15 phút. 86 người đã đăng ký.</p>
      <button ref={close} type="button" className={k.btnGhost} onClick={onClose} style={{ marginTop: "auto", alignSelf: "flex-end", padding: "6px 12px", fontSize: 13 }}>Đóng</button>
    </motion.div>
  );
}

function Page({ mode }: { mode: Mode }) {
  const reduce = !!useReduced();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closePanel = () => { setOpen(false); trigger.current?.focus({ preventScroll: true }); };
  return (
    <div style={{ padding: 16, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 10 }}>
      <Ticker mode={mode} reduce={reduce} />
      <section className={k.card} style={{ display: "grid", gap: 6 }}>
        <strong style={{ fontSize: 14 }}>Sự kiện sắp tới</strong>
        <span style={{ fontSize: 13 }}>Webinar viết content</span>
        <span className={k.muted} style={{ margin: 0 }}>Thứ Sáu 05/12 · 20:00</span>
        <button ref={trigger} type="button" className={k.btn} aria-expanded={open} onClick={() => setOpen(true)}
          style={{ justifySelf: "start", marginTop: 4, padding: "7px 12px", fontSize: 13 }}>
          Xem chi tiết
        </button>
      </section>
      <AnimatePresence>{open && <Panel key="panel" mode={mode} reduce={reduce} onClose={closePanel} />}</AnimatePresence>
    </div>
  );
}

/** Sai: dải tin chạy mãi, không có cách dừng; bảng chi tiết bay từ ngoài khung vào và bay ra cùng tốc độ chậm. */
export function Wrong() {
  return <Page mode="wrong" />;
}

/** Đúng: dải tin có nút "Tạm dừng"; bảng mờ dần vào tại chỗ, ra nhanh hơn vào; reduced motion: dải tin đứng yên, bảng chỉ đổi độ mờ. */
export function Right() {
  return <Page mode="right" />;
}
```

Nguồn: [WCAG 2.2 Understanding 2.2.2: Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [WCAG 2.2 Understanding 2.3.3: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [NN/g: Animation for Attention and Comprehension](https://www.nngroup.com/articles/animation-usability/) · [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
