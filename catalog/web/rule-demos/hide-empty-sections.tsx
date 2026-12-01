import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  { title: "Bài ra mắt khoá học", state: "Đã đăng" },
  { title: "Video hậu trường lớp thử", state: "Chờ duyệt" },
];
const wrap = { padding: 12, display: "grid", gap: 6, alignContent: "start" } as const;

function Section({ title, icon, children }: { title: string; icon: string; children: ReactNode }) {
  return (
    <section className={k.card} aria-label={title} style={{ padding: "8px 12px", display: "grid", gap: 5 }}>
      <h3 style={{ margin: 0, fontSize: 13, display: "flex", gap: 6, alignItems: "center" }}><span aria-hidden="true">{icon}</span>{title}</h3>
      {children}
    </section>
  );
}

function Posts() {
  return (
    <Section title="Bài đăng tuần này" icon="▦">
      <ul className={k.list} style={{ gap: 4 }}>
        {POSTS.map((p) => (
          <li key={p.title} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span>{p.title}</span>
            <span style={{ fontSize: 12, padding: "1px 8px", borderRadius: 999, background: p.state === "Chờ duyệt" ? "var(--k-warn-soft)" : "var(--k-soft)", color: p.state === "Chờ duyệt" ? "var(--k-warn)" : "var(--k-muted)" }}>{p.state}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function EmptyBox() {
  return (
    <div style={{ border: "1px dashed var(--k-line)", borderRadius: 8, height: 26, display: "grid", placeItems: "center", color: "var(--k-muted)", fontSize: 12 }}>
      Chưa có dữ liệu
    </div>
  );
}

/** Sai: mỗi section rỗng vẫn giữ nguyên hộp lớn "Chưa có dữ liệu", chiếm nhiều chỗ hơn section có dữ liệu. */
export function Wrong() {
  return (
    <div style={wrap}>
      <Posts />
      <Section title="Bình luận chờ trả lời" icon="✉"><EmptyBox /></Section>
      <Section title="Quảng cáo đang chạy" icon="◎"><EmptyBox /></Section>
    </div>
  );
}

/** Đúng: chỉ section có dữ liệu được hiện; hai section rỗng gộp thành một dòng gọn. */
export function Right() {
  return (
    <div style={wrap}>
      <Posts />
      <p className={k.muted} style={{ margin: "0 2px" }}>Chưa có bình luận chờ trả lời hay quảng cáo đang chạy.</p>
    </div>
  );
}
