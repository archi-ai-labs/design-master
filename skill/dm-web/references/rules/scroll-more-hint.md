<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# scroll-more-hint — Còn nội dung bên dưới thì có dấu hiệu
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · bắt buộc

> Vùng cuộn có nội dung bị cắt ở đáy (popover, panel, trang dài) hiện một mũi tên xuống đơn giản trong vòng tròn có viền mảnh, dính đáy; bấm thì cuộn xuống. Mũi tên nhích nhẹ vài lần khi hiện rồi đứng yên, ẩn khi gần cuối; giảm chuyển động thì không nhích.

Người dùng: “Thêm dấu hiệu là còn kéo xuống được animation nhẹ để user biết là còn tiếp”

- **Liên quan:** `illustration-plays-once`, `attention-budget`, `overscroll-contain`


## Quy tắc
- Vùng cuộn mà phần dưới bị cắt (nhất là popover, panel cố định chiều cao, nơi không thấy thanh cuộn) có **một mũi tên xuống** dính đáy, giữa vùng: mũi tên đơn giản, không chữ, nằm trong **vòng tròn có viền mảnh** cùng màu nền, bóng rất nhẹ; vòng tròn 44×44 cũng là vùng bấm (`touch-target-size`), `aria-label="Cuộn xuống"`.
- Kèm một lớp mờ dần ở mép dưới để thấy nội dung đang tiếp tục.
- Bấm mũi tên thì cuộn xuống khoảng một màn của vùng đó, cuộn mượt.
- Khi hiện, mũi tên **nhích nhẹ 2–3 lần rồi đứng yên** (`illustration-plays-once`); không nhích mãi.
- **Ẩn** khi đã cuộn gần cuối; hiện lại khi cuộn lên.
- Giảm chuyển động (`prefers-reduced-motion`): mũi tên vẫn hiện, mũi tên không nhích, cuộn không mượt.

## Vì sao
Trong popover và panel, thanh cuộn thường ẩn, nên phần bị cắt ở đáy trông như là hết. Người dùng không biết còn phần dưới và bỏ lỡ nó. Một dấu hiệu nhỏ có chuyển động ngắn kéo mắt xuống đúng lúc, rồi đứng yên để không làm phiền.

## Sai và đúng
**Sai:** Danh sách chỉ số trong panel dừng ở mép dưới khung, không có dấu gì cho biết còn "Swap", "Thời gian bật" bên dưới.
**Đúng:** Cùng danh sách, đáy có lớp mờ và một mũi tên xuống trong vòng tròn viền mảnh; mũi tên nhích ba lần rồi đứng. Bấm thì cuộn xuống, tới gần cuối thì mũi tên ẩn.
**Tại sao khác:** Bản đúng cho biết còn nội dung và cho một cách tới đó bằng một cú bấm.

## Ngoại lệ
- Trang web cuộn cả trang có thanh cuộn hiện sẵn và nội dung rõ ràng tiếp tục (dòng bị cắt ngang) thì không cần mũi tên.
- Trên một màn hình chỉ một chuyển động gây chú ý chạy tại một lúc (`attention-budget`); có chuyển động khác quan trọng hơn thì mũi tên đứng yên ngay.

## Cách kiểm
- Mở từng popover, panel có chiều cao cố định với nội dung dài: đáy có mũi tên xuống trong vòng tròn.
- Đếm số lần mũi tên nhích: 2–3 lần rồi đứng.
- Cuộn tới gần cuối: mũi tên ẩn. Cuộn lên: mũi tên hiện lại.
- Bật giảm chuyển động: mũi tên vẫn có, không nhích.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { useReduced } from "../demo-kit";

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
```
