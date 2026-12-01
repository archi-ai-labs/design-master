import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  { title: "Bài ra mắt khoá học", when: "Thứ 2 · 09:00", state: "Chờ duyệt" },
  { title: "Video hậu trường", when: "Thứ 3 · 19:30", state: "Đã lên lịch" },
  { title: "Ảnh lễ khai giảng", when: "Thứ 5 · 12:00", state: "Đã lên lịch" },
];

function List({ tone }: { tone: (state: string) => CSSProperties }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Lịch đăng tuần này</strong>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px" }}>
            <span style={{ display: "grid" }}>
              <span>{p.title}</span>
              <span className={k.muted} style={{ margin: 0 }}>{p.when}</span>
            </span>
            <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", ...tone(p.state) }}>{p.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: "Chờ duyệt" cùng màu xanh accent với "Đã lên lịch" — nhìn lướt không biết bài nào chờ mình. */
export function Wrong() {
  return <List tone={() => ({ background: "var(--k-accent)", color: "#fff" })} />;
}

/** Đúng: chỉ "Chờ duyệt" màu cam ấm; các trạng thái bình thường trung tính. */
export function Right() {
  return <List tone={(s) => (s === "Chờ duyệt" ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" } : { background: "var(--k-soft)", color: "var(--k-muted)" })} />;
}
