import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demos/_kit";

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
