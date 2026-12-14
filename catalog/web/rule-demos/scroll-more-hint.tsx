import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { useReduced } from "../demos/_kit";

const ROWS = [
  ["CPU", "12%"], ["RAM", "71%"], ["Ổ đĩa", "48%"], ["Pin", "81%"],
  ["Nhiệt độ", "54°C"], ["Mạng", "Wi‑Fi tốt"], ["Swap", "1,2 GB"], ["Thời gian bật", "3 ngày"],
];
/** Còn cách đáy bao nhiêu px thì coi là "gần cuối" và ẩn nút */
const NEAR_END = distance.lg;

const frame = { position: "relative", height: "100%", overflow: "hidden" } as const;
const scroller = { position: "absolute", inset: 0, overflowY: "auto", padding: "8px 16px", overscrollBehavior: "contain" } as const;
const row = { display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;

function List({ children, onScroll, refEl }: { children?: ReactNode; onScroll?: () => void; refEl?: RefObject<HTMLDivElement | null> }) {
  return (
    <div style={frame}>
      <div ref={refEl} style={scroller} onScroll={onScroll} data-scroll tabIndex={0} aria-label="Chỉ số máy">
        {ROWS.map(([name, value]) => (
          <div key={name} style={row}><span>{name}</span><strong style={{ fontVariantNumeric: "tabular-nums" }}>{value}</strong></div>
        ))}
      </div>
      {children}
    </div>
  );
}

/** Sai: danh sách bị cắt ở đáy, không có dấu hiệu còn phần dưới. */
export function Wrong() {
  return <List />;
}

/** Đúng: lớp mờ + một mũi tên xuống trong vòng tròn viền mảnh, dính đáy; nhích 3 lần rồi đứng; ẩn khi gần cuối. */
export function Right() {
  const reduced = useReduced();
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(true);

  const check = () => {
    const el = ref.current;
    if (el) setMore(el.scrollTop + el.clientHeight < el.scrollHeight - NEAR_END);
  };
  useEffect(check, []);

  const down = () => {
    const el = ref.current;
    if (el) el.scrollBy({ top: el.clientHeight * 0.8, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <List refEl={ref} onScroll={check}>
      {more && (
        <>
          <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 56, background: "linear-gradient(transparent, var(--k-bg))", pointerEvents: "none" }} />
          <button
            type="button" onClick={down} aria-label="Cuộn xuống"
            style={{ position: "absolute", left: "50%", bottom: 8, transform: "translateX(-50%)", width: 44, height: 44, borderRadius: "50%", display: "grid", placeItems: "center", border: "1px solid rgb(16 18 24 / 0.18)", padding: 0, background: "var(--k-bg)", boxShadow: "0 2px 8px rgb(16 18 24 / 0.08)", color: "var(--k-fg)", cursor: "pointer" }}
          >
            <motion.svg
              width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              animate={reduced ? undefined : { y: [0, distance.nudge, 0] }}
              transition={reduced ? undefined : { duration: dur.xl, ease: ease.standard, repeat: 2, delay: dur.lg }}
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </motion.svg>
          </button>
        </>
      )}
    </List>
  );
}
