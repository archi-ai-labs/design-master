<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# landing-entrance-once — Trang giới thiệu không đứng im
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Trang giới thiệu (marketing, landing) có chuyển động vào: minh hoạ và thẻ ở màn đầu hiện lần lượt một lần rồi đứng yên; tiêu đề chính hiện ngay, không fade. Mỗi chuyển động có mục đích; giảm chuyển động thì hiện khung cuối.

Người dùng: “Thiếu animation + motion quá nhỉ”

- **Liên quan:** `list-stagger-reveal`, `svg-path-draw`, `hover-lift`, `content-fade-in`, `illustration-plays-once`, `attention-budget`


## Quy tắc
- Trang giới thiệu (marketing, landing, trang chủ công khai) **không đứng im**: minh hoạ và các thẻ ở màn đầu có chuyển động vào khi trang mở.
- Các phần tử **hiện lần lượt** (stagger) theo `list-stagger-reveal`: trượt lên ngắn và rõ dần, nhịp `staggerStep`, tổng độ trễ của nhóm ≤ ~300ms.
- Chạy **đúng một lần** rồi đứng yên ở khung cuối, như `illustration-plays-once`. Nét vẽ trong minh hoạ dùng `svg-path-draw`; thẻ bấm được thêm `hover-lift`.
- **Tiêu đề chính và chữ LCP hiện ngay** từ HTML, không fade, không trượt: lời khuyên "không fade nội dung màn đầu" của `content-fade-in` áp cho chữ này, không áp cho minh hoạ.
- Mỗi chuyển động phải nói được mục đích (dẫn mắt theo thứ tự đọc, cho biết thẻ bấm được).
- Giảm chuyển động (`prefers-reduced-motion`): hiện thẳng khung cuối, không trượt, không vẽ nét.
- Thời lượng, easing lấy từ token (`dur.*`, `ease.enter`, `distance.*`, `staggerStep.*`).

## Vì sao
Trang giới thiệu phải gây ấn tượng trong vài giây đầu, và một màn hình hoàn toàn tĩnh trông như bản nháp chưa xong. Cho minh hoạ và thẻ hiện lần lượt dẫn mắt từ tiêu đề xuống từng ý theo đúng thứ tự đọc. Giữ tiêu đề hiện ngay thì người đọc không phải chờ chữ, và trang không bị chấm chậm ở chỉ số tải (LCP). Chạy một lần rồi dừng thì có cảm giác sống động mà không làm mệt khi người đọc ở lại lâu.

## Sai và đúng
**Sai:** Màn đầu trang giới thiệu khoá học: tiêu đề, dòng mô tả, một minh hoạ nhỏ và ba thẻ "Nghe", "Nói", "Đọc". Mọi thứ hiện cùng lúc và đứng im.
**Đúng:** Cùng màn đó. Tiêu đề và dòng mô tả có ngay; minh hoạ rồi ba thẻ lần lượt trượt lên và rõ dần, mỗi phần trễ hơn phần trước một nhịp ngắn, sau đó đứng yên. Giảm chuyển động thì mọi thứ hiện ngay ở vị trí cuối.
**Tại sao khác:** Mắt đi theo thứ tự các phần hiện ra, trang có nhịp sống mà chữ chính vẫn đọc được ngay từ đầu.

## Ngoại lệ
- App làm việc (SaaS, dashboard, quản trị) không áp dụng: người dùng mở cùng màn nhiều lần mỗi ngày, chuyển động vào mỗi lần chỉ làm chậm; ở đó `list-stagger-reveal` chỉ dùng tiết chế cho lần tải đầu.
- Chuyển động vào chạy một lần không tính vào giới hạn của `attention-budget`: nó không lặp, không nhấp nháy để kéo chú ý.
- Section dưới màn đầu dùng `scroll-reveal` khi cuộn tới, cũng một lần; không áp cho bảng giá hay điều khoản người đọc cần đọc kỹ.

## Cách kiểm
- Mở trang giới thiệu: minh hoạ và thẻ màn đầu có chuyển động vào; tiêu đề chính có ngay từ khung đầu tiên (xem HTML trả về hoặc quay chậm).
- Đợi vài giây: không phần tử nào còn chạy lại hay lặp.
- Tổng thời gian từ khi trang mở tới khi phần tử cuối đứng yên dưới khoảng 1 giây; thời lượng, easing đều lấy từ token.
- Bật giảm chuyển động: mọi thứ hiện ngay ở vị trí cuối.
- Mỗi chuyển động trả lời được câu "nó giúp người đọc hiểu hay làm gì".

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { distance, dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "../demo-kit";

type Mode = "static" | "enter" | "still";

const SKILLS = [
  { name: "Nghe", mark: "♪" },
  { name: "Nói", mark: "“”" },
  { name: "Đọc", mark: "≡" },
];

/** Phần tử thứ i hiện sau i nhịp. "static" và "still" (giảm chuyển động) hiện thẳng khung cuối. */
function Enter({ mode, index, children, style }: { mode: Mode; index: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <motion.div
      style={style}
      initial={mode === "enter" ? { opacity: 0, y: distance.md } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: dur.lg, ease: ease.enter, delay: index * staggerStep.loose }}
    >
      {children}
    </motion.div>
  );
}

function Illustration() {
  return (
    <svg viewBox="0 0 72 72" width={72} height={72} aria-hidden="true">
      <circle cx={36} cy={36} r={32} fill="var(--k-bg)" stroke="var(--k-line)" />
      <rect x={18} y={22} width={36} height={28} rx={6} fill="var(--k-soft)" stroke="var(--k-line)" />
      <rect x={24} y={30} width={20} height={4} rx={2} fill="var(--k-accent)" />
      <rect x={24} y={38} width={14} height={4} rx={2} fill="var(--k-line)" />
    </svg>
  );
}

function Hero({ mode }: { mode: Mode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} style={{ padding: 16, display: "grid", gap: 14, alignContent: "start", height: "100%", boxSizing: "border-box" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {/* Tiêu đề và mô tả là chữ chính: luôn hiện ngay, không bọc trong chuyển động */}
        <div style={{ display: "grid", gap: 6, flex: 1 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 18, lineHeight: 1.25 }}>Học tiếng Anh mỗi ngày, vui như chơi</h2>
          <p className={k.muted} style={{ margin: 0, fontSize: 13 }}>Bài ngắn, có người chữa, học ở đâu cũng được.</p>
        </div>
        <Enter mode={mode} index={0} style={{ flex: "none" }}><Illustration /></Enter>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {SKILLS.map((s, i) => (
          <Enter key={s.name} mode={mode} index={i + 1}>
            <div className={k.card} style={{ display: "grid", justifyItems: "center", gap: 6, padding: "14px 8px" }}>
              <span aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 8, background: "var(--k-soft)", display: "grid", placeItems: "center", fontWeight: 700 }}>{s.mark}</span>
              <strong style={{ fontSize: 14 }}>{s.name}</strong>
            </div>
          </Enter>
        ))}
      </div>
    </section>
  );
}

/** Sai: màn đầu trang giới thiệu đứng im, mọi thứ hiện cùng lúc. */
export function Wrong() {
  return <Hero mode="static" />;
}

/** Đúng: tiêu đề có ngay; minh hoạ rồi ba thẻ lần lượt trượt lên một lần rồi đứng yên. Giảm chuyển động: hiện khung cuối. */
export function Right() {
  const reduce = useReduced();
  return <Hero mode={reduce ? "still" : "enter"} />;
}
```
