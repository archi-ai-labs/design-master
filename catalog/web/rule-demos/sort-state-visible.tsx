import { useState, type CSSProperties, type ReactNode } from "react";
import { k } from "../demos/_kit";

type Col = "date" | "title";
type Dir = "ascending" | "descending";
const ROWS = [
  { date: "01/12", key: 1, title: "Ra mắt khoá IELTS" },
  { date: "05/12", key: 5, title: "Lịch khai giảng" },
  { date: "09/12", key: 9, title: "Thử thách 7 ngày" },
  { date: "12/12", key: 12, title: "Ưu đãi cuối năm" },
  { date: "16/12", key: 16, title: "Hỏi đáp giáo viên" },
];
const COLS: { id: Col; label: string }[] = [{ id: "date", label: "Ngày" }, { id: "title", label: "Bài đăng" }];

function useSort() {
  const [sort, setSort] = useState<{ col: Col; dir: Dir }>({ col: "date", dir: "ascending" });
  const toggle = (col: Col) => setSort((s) => (s.col === col ? { col, dir: s.dir === "ascending" ? "descending" : "ascending" } : { col, dir: "ascending" }));
  const rows = [...ROWS].sort((a, b) => {
    const r = sort.col === "date" ? a.key - b.key : a.title.localeCompare(b.title, "vi");
    return sort.dir === "ascending" ? r : -r;
  });
  return { sort, toggle, rows };
}

const cell: CSSProperties = { padding: "7px 10px", borderBottom: "1px solid var(--k-line)", textAlign: "left" };
const headBtn: CSSProperties = { border: 0, background: "none", font: "inherit", color: "inherit", fontSize: 12, boxSizing: "border-box", width: "100%", padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 };

function Shell({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 14 }}>
      <div className={k.card} style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>{children}</table>
      </div>
    </div>
  );
}

function Body({ rows }: { rows: typeof ROWS }) {
  return (
    <tbody>
      {rows.map((r) => (
        <tr key={r.key}><td style={{ ...cell, width: 70 }}>{r.date}</td><td style={cell}>{r.title}</td></tr>
      ))}
    </tbody>
  );
}

/** Sai: bấm được, bảng có đổi thứ tự, nhưng tiêu đề không cho biết cột nào đang xếp và theo chiều nào. */
export function Wrong() {
  const { toggle, rows } = useSort();
  return (
    <Shell>
      <thead>
        <tr>
          {COLS.map((c) => (
            <th key={c.id} scope="col" style={{ padding: 0, borderBottom: "1px solid var(--k-line)", color: "var(--k-muted)", fontWeight: 600 }}>
              <button type="button" style={headBtn} onClick={() => toggle(c.id)}>{c.label}</button>
            </th>
          ))}
        </tr>
      </thead>
      <Body rows={rows} />
    </Shell>
  );
}

/** Đúng: aria-sort trên đúng một th, mũi tên ▲/▼ (aria-hidden), cột chưa chọn có ↕ mờ, nhấn trung tính. */
export function Right() {
  const { sort, toggle, rows } = useSort();
  return (
    <Shell>
      <thead>
        <tr>
          {COLS.map((c) => {
            const on = sort.col === c.id;
            return (
              <th key={c.id} scope="col" aria-sort={on ? sort.dir : undefined}
                style={{ padding: 0, borderBottom: "1px solid var(--k-line)", background: on ? "var(--k-soft)" : undefined, color: on ? "var(--k-fg)" : "var(--k-muted)", fontWeight: on ? 700 : 600 }}>
                <button type="button" style={headBtn} onClick={() => toggle(c.id)}>
                  {c.label}
                  <span aria-hidden="true" style={{ fontSize: 12, color: on ? "var(--k-fg)" : "var(--k-muted)" }}>{on ? (sort.dir === "ascending" ? "▲" : "▼") : "↕"}</span>
                </button>
              </th>
            );
          })}
        </tr>
      </thead>
      <Body rows={rows} />
    </Shell>
  );
}
