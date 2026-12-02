import { useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const FILTERS = [
  { key: "", label: "Tất cả" },
  { key: "pending-review", label: "Chờ duyệt" },
  { key: "published", label: "Đã đăng" },
];
const POSTS = [
  { title: "Bài ra mắt khoá học", state: "pending-review" },
  { title: "Video hậu trường", state: "published" },
  { title: "Livestream tư vấn", state: "pending-review" },
];
const urlOf = (f: string) => (f ? `/schedule?status=${f}` : "/schedule");

/**
 * Mô phỏng lịch sử trình duyệt bên trong khung (không đụng history thật của gallery).
 * Code thật: router.push(url) khi đổi tab trạng thái, đọc trạng thái từ URLSearchParams.
 */
function useFakeHistory() {
  const [stack, setStack] = useState(["/overview", "/schedule"]);
  return { url: stack[stack.length - 1], push: (u: string) => setStack((s) => [...s, u]), back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)) };
}

function Browser({ url, onBack, children }: { url: string; onBack: () => void; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", background: "var(--k-line)" }}>
        <button type="button" onClick={onBack} aria-label="Quay lại (nút Back của trình duyệt)" title="Quay lại"
          style={{ width: 28, height: 28, border: 0, borderRadius: 999, background: "var(--k-bg)", fontSize: 16, cursor: "pointer" }}>‹</button>
        <span style={{ flex: 1, padding: "4px 10px", borderRadius: 999, background: "var(--k-bg)", fontSize: 12, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{url}</span>
      </div>
      <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start", background: "var(--k-bg)" }}>{children}</div>
    </div>
  );
}

function Schedule({ filter, item }: { filter: string; item: (f: (typeof FILTERS)[number]) => ReactNode }) {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 15 }}>Lịch đăng</h1>
      <div role="group" aria-label="Trạng thái bài" style={{ display: "flex", gap: 2, padding: 2, borderRadius: 8, background: "var(--k-soft)", justifySelf: "start" }}>{FILTERS.map(item)}</div>
      <ul className={k.list} style={{ gap: 4 }}>
        {POSTS.filter((p) => !filter || p.state === filter).map((p) => (
          <li key={p.title} style={{ padding: "6px 0", borderBottom: "1px solid var(--k-line)", fontSize: 13 }}>{p.title}</li>
        ))}
      </ul>
    </>
  );
}

const seg = (on: boolean) => ({ padding: "5px 10px", borderRadius: 6, border: 0, fontSize: 12, fontWeight: on ? 600 : 400, textDecoration: "none", color: "var(--k-fg)", background: on ? "var(--k-bg)" : "transparent", cursor: "pointer", boxShadow: on ? "0 1px 2px rgb(16 24 40 / .12)" : "none" });

function Overview() {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 15 }}>Tổng quan</h1>
      <p className={k.muted} style={{ margin: 0 }}>Back đưa ra khỏi Lịch đăng. Tab trạng thái vừa chọn đã mất.</p>
    </>
  );
}

/** Sai: tab trạng thái chỉ nằm trong state. URL không đổi, nên Back thoát luôn khỏi trang thay vì về tab trước. */
export function Wrong() {
  const h = useFakeHistory();
  const [filter, setFilter] = useState("");
  return (
    <Browser url={h.url} onBack={h.back}>
      {h.url === "/overview" ? <Overview /> : (
        <Schedule filter={filter} item={(f) => (
          <button key={f.key} type="button" onClick={() => setFilter(f.key)} style={seg(filter === f.key)}>{f.label}</button>
        )} />
      )}
    </Browser>
  );
}

/** Đúng: tab trạng thái là một phần của URL (?status=…). Mỗi lần đổi tạo một mục lịch sử; Back trả về tab trước. */
export function Right() {
  const h = useFakeHistory();
  const filter = new URLSearchParams(h.url.split("?")[1] ?? "").get("status") ?? "";
  return (
    <Browser url={h.url} onBack={h.back}>
      {h.url === "/overview" ? <Overview /> : (
        <Schedule filter={filter} item={(f) => (
          <a key={f.key} href={urlOf(f.key)} aria-current={filter === f.key ? "page" : undefined}
            onClick={(e) => { e.preventDefault(); if (filter !== f.key) h.push(urlOf(f.key)); }} style={seg(filter === f.key)}>{f.label}</a>
        )} />
      )}
    </Browser>
  );
}
