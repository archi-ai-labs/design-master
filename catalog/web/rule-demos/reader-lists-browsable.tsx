import { useId, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

type Category = "exam" | "skills" | "parents";
const CATEGORY: Record<Category, string> = { exam: "Luyện thi", skills: "Kỹ năng", parents: "Phụ huynh" };

const POSTS: { slug: string; title: string; category: Category }[] = [
  { slug: "ielts-listening-tips", title: "5 mẹo luyện nghe IELTS mỗi ngày", category: "exam" },
  { slug: "confident-presenting", title: "Thuyết trình tự tin trước lớp", category: "skills" },
  { slug: "online-learning-at-home", title: "Đồng hành cùng con khi học online", category: "parents" },
  { slug: "ielts-study-plan", title: "Lộ trình ôn thi IELTS trong 3 tháng", category: "exam" },
  { slug: "mind-map-notes", title: "Ghi chép bằng sơ đồ tư duy", category: "skills" },
  { slug: "choosing-a-course", title: "Chọn khoá học hợp với tuổi của con", category: "parents" },
  { slug: "reading-on-time", title: "Làm bài đọc hiểu không bị hết giờ", category: "exam" },
];

/** Bỏ dấu, chữ thường: gõ "luyen nghe" vẫn ra "luyện nghe". */
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
/** Khớp từ đầu mỗi từ, như ô tìm của danh sách quản lý. */
const matches = (title: string, q: string) => !q || ` ${fold(title)}`.includes(` ${q}`);

const tag = { fontSize: 12, padding: "2px 8px", borderRadius: 999, background: "var(--k-soft)", color: "var(--k-muted)", whiteSpace: "nowrap" as const, flex: "none" };

function Shell({ count, children }: { count: number; children: ReactNode }) {
  return (
    <div style={{ height: "100%", boxSizing: "border-box", padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h3 style={{ margin: 0, fontSize: 15 }}>Blog</h3>
        <span className={k.muted} role="status" style={{ margin: 0 }}>{count} bài</span>
      </div>
      {children}
    </div>
  );
}

/** Sai: thẻ giống hệt nhau, mỗi thẻ chỉ ghi "Bài viết"; không tìm, không phân loại. */
export function Wrong() {
  return (
    <Shell count={POSTS.length}>
      <ul aria-label="Bài viết" style={{ flex: 1, minHeight: 0, overflowY: "auto", listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, alignContent: "start" }}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ padding: "8px 10px", display: "grid", gap: 4, alignContent: "start" }}>
            <span className={k.muted} style={{ margin: 0 }}>Bài viết</span>
            <a href={`/blog/${p.slug}`} onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} style={{ color: "inherit", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>{p.title}</a>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Đúng: ô tìm có nhãn, hàng chip phân loại kèm số bài, mỗi dòng có nhãn phân loại. */
export function Right() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const q = fold(query);
  const shown = POSTS.filter((p) => (category === "all" || p.category === category) && matches(p.title, q));
  const countOf = (c: Category | "all") => POSTS.filter((p) => (c === "all" || p.category === c) && matches(p.title, q)).length;
  const chips: (Category | "all")[] = ["all", "exam", "skills", "parents"];

  return (
    <Shell count={shown.length}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, flex: "none" }}>Tìm bài</label>
        <input id={inputId} name="q" type="search" className={k.input} placeholder="VD: luyện nghe"
          value={query} onChange={(e) => setQuery(e.target.value)} style={{ fontSize: 16, padding: "6px 10px" }} />
      </div>
      <div role="group" aria-label="Chủ đề" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {chips.map((c) => (
          <button key={c} type="button" className={k.chip} data-cat={c} aria-pressed={category === c} onClick={() => setCategory(c)}
            style={{ flex: "none", padding: "4px 8px", background: category === c ? "var(--k-line)" : "var(--k-bg)", fontWeight: category === c ? 600 : 400 }}>
            {c === "all" ? "Tất cả" : CATEGORY[c]} <span style={{ color: "var(--k-muted)" }}>{countOf(c)}</span>
          </button>
        ))}
      </div>
      {shown.length ? (
        <ul aria-label="Bài viết" className={k.card} style={{ flex: 1, minHeight: 0, overflowY: "auto", listStyle: "none", margin: 0, padding: "0 10px" }}>
          {shown.map((p, i) => (
            <li key={p.title} style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 36, borderTop: i ? "1px solid var(--k-line)" : 0 }}>
              <a href={`/blog/${p.slug}`} onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} style={{ flex: 1, minWidth: 0, color: "inherit", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>{p.title}</a>
              <span style={tag}>{CATEGORY[p.category]}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={k.card} style={{ display: "grid", gap: 8, justifyItems: "start" }}>
          <span style={{ fontSize: 13 }}>Không có bài nào khớp “{query.trim()}”.</span>
          <button type="button" className={k.btnGhost} onClick={() => { setQuery(""); setCategory("all"); }}>Xem tất cả bài</button>
        </div>
      )}
    </Shell>
  );
}
