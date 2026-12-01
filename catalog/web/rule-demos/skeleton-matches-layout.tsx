import { useEffect, useId, useState } from "react";
import { k } from "../demos/_kit";

const LOAD_MS = 1800;
const POSTS = [
  { title: "Ra mắt khoá IELTS", when: "Thứ 2 · 19:30", mark: "f", color: "#1877f2" },
  { title: "Video hậu trường lớp học", when: "Thứ 4 · 20:00", mark: "▶", color: "#ff0033" },
  { title: "Mẹo luyện nghe mỗi ngày", when: "Thứ 6 · 12:00", mark: "♪", color: "#111" },
];
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const rowStyle = { padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, minHeight: 50, boxSizing: "border-box" } as const;

function useReload() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), LOAD_MS);
    return () => clearTimeout(t);
  }, [loading]);
  return { loading, reload: () => setLoading(true) };
}

function Header({ id, onReload }: { id: string; onReload: () => void }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Lịch đăng tuần này</h2>
      <button type="button" className={k.btnGhost} style={{ padding: "6px 12px", fontSize: 13 }} onClick={onReload}>↻ Tải lại</button>
    </div>
  );
}

function Post({ p }: { p: (typeof POSTS)[number] }) {
  return (
    <li className={k.card} style={rowStyle}>
      <span aria-hidden="true" style={{ width: 24, height: 24, borderRadius: 6, background: p.color, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flex: "none" }}>{p.mark}</span>
      <span style={{ display: "grid" }}><span>{p.title}</span><span style={{ fontSize: 12, color: "var(--k-muted)" }}>{p.when}</span></span>
    </li>
  );
}

/** Skeleton cùng hình một dòng bài: ô vuông logo + thanh tên bài + thanh giờ. Không có chữ hay số. */
function SkeletonRow({ w }: { w: number }) {
  const bar = { display: "block", borderRadius: 4, background: "#dcdfe5" } as const;
  return (
    <li className={k.card} style={rowStyle} aria-hidden="true">
      <span style={{ ...bar, width: 24, height: 24, borderRadius: 6, flex: "none" }} />
      <span style={{ display: "grid", gap: 6 }}><span style={{ ...bar, width: w, height: 11 }} /><span style={{ ...bar, width: 84, height: 9 }} /></span>
    </li>
  );
}

const wrap = { padding: 14, display: "grid", gap: 10, alignContent: "start", position: "relative", height: "100%", boxSizing: "border-box" } as const;

/** Sai: lớp phủ trắng + vòng "Đang tải…" che cả khung, tiêu đề và nút cũng mất. */
export function Wrong() {
  const id = useId();
  const { loading, reload } = useReload();
  return (
    <section aria-labelledby={id} style={wrap}>
      <Header id={id} onReload={reload} />
      <ul className={k.list}>{POSTS.map((p) => <Post key={p.title} p={p} />)}</ul>
      {loading && (
        <div role="status" style={{ position: "absolute", inset: 0, background: "var(--k-soft)", display: "grid", placeItems: "center", color: "var(--k-muted)", zIndex: 2 }}>
          ⟳ Đang tải…
        </div>
      )}
    </section>
  );
}

/** Đúng: tiêu đề + nút giữ nguyên; danh sách thay bằng skeleton cùng hình; aria-busy + status ẩn. */
export function Right() {
  const id = useId();
  const { loading, reload } = useReload();
  return (
    <section aria-labelledby={id} style={wrap}>
      <Header id={id} onReload={reload} />
      <ul className={k.list} aria-busy={loading}>
        {loading ? [150, 190, 170].map((w, i) => <SkeletonRow key={i} w={w} />) : POSTS.map((p) => <Post key={p.title} p={p} />)}
      </ul>
      <span role="status" style={hidden}>{loading ? "Đang tải lịch đăng" : ""}</span>
    </section>
  );
}
