import type { ReactNode } from "react";
import { k } from "../demos/_kit";

/** Demo dùng ô màu + ký tự thay logo. Ở app thật dùng SVG logo thật (vd. Simple Icons). */
const CHANNELS = [
  { name: "Bee Center IELTS", platform: { label: "Facebook", mark: "f", color: "#1877f2" }, posts: "12 bài tháng này" },
  { name: "@beecenter.edu", platform: { label: "TikTok", mark: "♪", color: "#111" }, posts: "8 bài tháng này" },
  { name: "Bee Center Official", platform: { label: "YouTube", mark: "▶", color: "#ff0033" }, posts: "3 bài tháng này" },
  { name: "Bee Center Hà Nội", platform: { label: "Zalo", mark: "Z", color: "#0068ff" }, posts: "5 bài tháng này" },
];
type Platform = (typeof CHANNELS)[number]["platform"];

function Logo({ p }: { p: Platform }) {
  return <span role="img" aria-label={p.label} title={p.label} style={{ width: 24, height: 24, borderRadius: 6, background: p.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 800, flex: "none" }}>{p.mark}</span>;
}

function Chip({ p }: { p: Platform }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 999, background: "var(--k-soft)", color: "var(--k-muted)", fontSize: 12, flex: "none", width: 72 }}>
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: p.color, flex: "none" }} />
      {p.label}
    </span>
  );
}

function List({ mark }: { mark: (p: Platform) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Kênh đã kết nối</strong>
      <ul className={k.list}>
        {CHANNELS.map((c) => (
          <li key={c.name} className={k.card} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px" }}>
            {mark(c.platform)}
            <span style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 13 }}>{c.name}</span>
            <span className={k.muted} style={{ margin: 0 }}>{c.posts}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: nền tảng là chip chữ xám kèm chấm màu — phải đọc mới biết kênh nào. */
export function Wrong() {
  return <List mark={(p) => <Chip p={p} />} />;
}

/** Đúng: logo thật của nền tảng (role=img + aria-label), nhận ra trước khi đọc. */
export function Right() {
  return <List mark={(p) => <Logo p={p} />} />;
}
