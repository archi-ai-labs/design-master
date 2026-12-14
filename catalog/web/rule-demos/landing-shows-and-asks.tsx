import { useId, type ReactNode } from "react";
import { k } from "../demos/_kit";

const stroke = { fill: "none", stroke: "var(--k-fg)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Hình vẽ đơn giản cho từng ý; tên ý nằm ngay dưới nên hình là aria-hidden. */
const STEPS: { name: string; picture: ReactNode }[] = [
  {
    name: "Nghe bài",
    picture: (
      <>
        <path d="M14 30 V26 a10 10 0 0 1 20 0 V30" {...stroke} />
        <rect x={11} y={28} width={6} height={10} rx={2} fill="var(--k-accent)" />
        <rect x={31} y={28} width={6} height={10} rx={2} fill="var(--k-accent)" />
      </>
    ),
  },
  {
    name: "Nói lại",
    picture: (
      <>
        <path d="M10 14 h28 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-16 l-7 6 v-6 h-5 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" {...stroke} />
        <rect x={15} y={21} width={18} height={3} rx={1.5} fill="var(--k-accent)" />
      </>
    ),
  },
  {
    name: "Được chữa",
    picture: (
      <>
        <rect x={12} y={8} width={24} height={32} rx={4} {...stroke} />
        <path d="M18 24 l5 5 l8 -10" {...stroke} stroke="var(--k-ok)" />
      </>
    ),
  },
];

/** Dòng chữ trừu tượng: đoạn văn dài, không cần đọc nội dung. */
function TextLines() {
  return (
    <span aria-hidden="true" style={{ display: "grid", gap: 4 }}>
      {[100, 92, 70].map((w) => <span key={w} style={{ display: "block", width: `${w}%`, height: 6, borderRadius: 3, background: "var(--k-line)" }} />)}
    </span>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} style={{ padding: 14, display: "grid", gap: 10, alignContent: "start", height: "100%", boxSizing: "border-box" }}>
      <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Mỗi ngày học thế nào</h2>
      {children}
    </section>
  );
}

/** Sai: ba ý viết thành ba đoạn văn dài; hết phần không có nút. */
export function Wrong() {
  const id = useId();
  return (
    <Section id={id}>
      {STEPS.map((s) => (
        <p key={s.name} style={{ margin: 0, display: "grid", gap: 4 }}>
          <strong style={{ fontSize: 13 }}>{s.name}</strong>
          <TextLines />
        </p>
      ))}
    </Section>
  );
}

/** Đúng: mỗi ý một hình + tên vài chữ; ngay dưới là lời mời và nút "Học thử". */
export function Right() {
  const id = useId();
  return (
    <Section id={id}>
      <ul className={k.list} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {STEPS.map((s) => (
          <li key={s.name} className={k.card} style={{ display: "grid", justifyItems: "center", gap: 6, padding: "10px 6px" }}>
            <svg viewBox="0 0 48 48" width={48} height={48} aria-hidden="true">{s.picture}</svg>
            <strong style={{ fontSize: 13 }}>{s.name}</strong>
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 13 }}>Thử một buổi xem sao</span>
        <button type="button" className={k.btn}>Học thử</button>
      </div>
    </Section>
  );
}
