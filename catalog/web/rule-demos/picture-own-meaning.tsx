import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 18, display: "grid", placeItems: "center", height: "100%", boxSizing: "border-box" } as const;

function Card({ picture }: { picture: ReactNode }) {
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 16, display: "grid", gap: 10, justifyItems: "center", width: 220 }} aria-label="Độ bền pin 81%">
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>Độ bền pin</span>
        {picture}
        <strong style={{ fontSize: 26, lineHeight: 1 }}>81%</strong>
      </section>
    </div>
  );
}

/** Sai: cục pin đổ đầy 81%, trông như mức sạc hiện tại. */
export function Wrong() {
  return (
    <Card
      picture={
        <svg width={120} height={52} viewBox="0 0 120 52" aria-hidden="true">
          <rect x={2} y={4} width={104} height={44} rx={8} fill="none" stroke="var(--k-fg)" strokeWidth={3} />
          <rect x={108} y={17} width={8} height={18} rx={2} fill="var(--k-fg)" />
          <rect x={8} y={10} width={75} height={32} rx={4} fill="var(--k-ok)" />
        </svg>
      }
    />
  );
}

/** Đúng: viền nét đứt là pin lúc mới, cục pin thật co nhỏ lại còn 81%. */
export function Right() {
  return (
    <Card
      picture={
        <svg width={120} height={52} viewBox="0 0 120 52" aria-hidden="true">
          <rect x={2} y={4} width={104} height={44} rx={8} fill="none" stroke="var(--k-field)" strokeWidth={1.5} strokeDasharray="5 4" />
          <rect x={2} y={8} width={84} height={36} rx={7} fill="none" stroke="var(--k-fg)" strokeWidth={3} />
          <rect x={88} y={19} width={7} height={14} rx={2} fill="var(--k-fg)" />
        </svg>
      }
    />
  );
}
