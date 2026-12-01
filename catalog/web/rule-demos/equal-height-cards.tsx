import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const CHANNELS = [
  { name: "Facebook", mark: "f", color: "#1877f2", note: "Bài ảnh kèm chữ dài", count: "12 bài" },
  { name: "TikTok", mark: "♪", color: "#111", note: "Video dọc dưới 60 giây, nhạc thịnh hành, phụ đề tiếng Việt", count: "8 video" },
  { name: "YouTube", mark: "▶", color: "#ff0033", note: "Video dài", count: "5 video" },
];

function Mark({ c }: { c: (typeof CHANNELS)[number] }) {
  return <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: c.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 700, flex: "none" }}>{c.mark}</span>;
}

function Grid({ equal }: { equal: boolean }) {
  // Đúng: lưới kéo giãn mọi card bằng card cao nhất, số liệu đẩy xuống đáy bằng margin-top: auto
  const grid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, alignItems: equal ? "stretch" : "start", padding: 14 };
  return (
    <div style={{ height: "100%", display: "grid", alignContent: "center" }}>
      <ul style={{ ...grid, listStyle: "none", margin: 0 }} aria-label="Kênh đăng">
        {CHANNELS.map((c) => (
          <li key={c.name} className={k.card} style={{ padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            <strong style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><Mark c={c} />{c.name}</strong>
            <span className={k.muted} style={{ margin: 0 }}>{c.note}</span>
            <span style={{ marginTop: equal ? "auto" : 4, paddingTop: 6, borderTop: "1px solid var(--k-line)", fontWeight: 600, fontSize: 13 }}>{c.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: card cao theo nội dung, số liệu mỗi card một độ cao. */
export function Wrong() {
  return <Grid equal={false} />;
}

/** Đúng: card cùng hàng cao bằng nhau, số liệu canh đáy. */
export function Right() {
  return <Grid equal />;
}
