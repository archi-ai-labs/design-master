import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const PROJECTS = [
  { name: "Chiến dịch Tết", posts: "12 bài · 3 kênh", state: "Đang chạy" },
  { name: "Khai giảng khoá IELTS", posts: "8 bài · 2 kênh", state: "Chờ duyệt" },
  { name: "Tuyển sinh hè", posts: "4 bài · 1 kênh", state: "Nháp" },
];

type Look = { card: CSSProperties; name: CSSProperties; badge: CSSProperties; dot?: string };

function Cards({ look }: { look: (state: string, i: number) => Look }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Dự án</strong>
      <ul className={k.list}>
        {PROJECTS.map((p, i) => {
          const l = look(p.state, i);
          return (
            <li key={p.name} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", ...l.card }}>
              <span style={{ display: "grid" }}>
                <span style={{ fontWeight: 600, ...l.name }}>{p.name}</span>
                <span className={k.muted} style={{ margin: 0 }}>{p.posts}</span>
              </span>
              <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", gap: 6, ...l.badge }}>
                {l.dot && <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: l.dot }} />}
                {p.state}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const RAINBOW = [
  { bg: "#e6eeff", fg: "#2f5bea" },
  { bg: "#f1e8ff", fg: "#7a3fd1" },
  { bg: "#e3f6ea", fg: "#1f9d57" },
];

/** Sai: mỗi card một màu nền, tên và huy hiệu cũng tô màu — màu trang trí, không mang nghĩa. */
export function Wrong() {
  return (
    <Cards look={(_, i) => ({
      card: { background: RAINBOW[i].bg, borderColor: RAINBOW[i].bg },
      name: { color: RAINBOW[i].fg },
      badge: { background: RAINBOW[i].fg, color: "#fff" },
    })} />
  );
}

/** Đúng: nền, chữ, viền trung tính. Màu chỉ còn ở trạng thái: xanh lá = đang chạy, cam = chờ duyệt. */
export function Right() {
  return (
    <Cards look={(state) => ({
      card: {},
      name: { color: "var(--k-fg)" },
      badge: state === "Chờ duyệt"
        ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" }
        : { background: "var(--k-soft)", color: state === "Nháp" ? "var(--k-muted)" : "var(--k-fg)" },
      dot: state === "Đang chạy" ? "var(--k-ok)" : undefined,
    })} />
  );
}
