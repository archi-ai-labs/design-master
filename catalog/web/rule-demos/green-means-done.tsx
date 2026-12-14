import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const LESSONS = [
  { title: "Bài 1: Âm a", done: true },
  { title: "Bài 2: Âm b", done: true },
  { title: "Bài 3: Ghép vần ba", done: false },
];

const brand: CSSProperties = { background: "#f5c518", color: "#111" };
const neutral: CSSProperties = { background: "var(--k-soft)", color: "var(--k-muted)" };

function Lessons({ right }: { right: boolean }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Lộ trình tuần này</strong>
      <ul className={k.list}>
        {LESSONS.map((l) => (
          <li key={l.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px" }}>
            <span>{l.title}</span>
            {right && l.done
              ? <span style={{ color: "var(--k-ok)", fontSize: 12, fontWeight: 700 }}><span aria-hidden="true">✓ </span>Đã học</span>
              : <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", ...(right ? neutral : brand) }}>{l.done ? "Đã học" : "Đang học"}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: bài đã học và bài đang học cùng một nhãn vàng thương hiệu. */
export function Wrong() {
  return <Lessons right={false} />;
}

/** Đúng: bài đã học là "✓ Đã học" xanh lá; bài đang học trung tính. */
export function Right() {
  return <Lessons right />;
}
