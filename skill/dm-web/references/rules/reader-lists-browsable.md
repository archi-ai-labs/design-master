<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# reader-lists-browsable — Danh sách để đọc có phân loại, tìm và lọc
Bộ lọc · Mẫu giải pháp UX (pattern) · nên

> Danh sách người đọc lướt (blog, thư viện, khoá học) hiện phân loại của từng mục, có ô tìm, và lọc theo phân loại khi có hơn vài mục. Cuối bài, hoặc giữa bài dài, gợi ý vài mục liên quan. Danh sách ít mục không cần đủ thanh công cụ của danh sách quản lý.

Người dùng: “Sao nhìn giống nhau thế không có phân loại hay gì à”

- **Liên quan:** `managed-list-tools`, `compact-filter-bar`, `example-placeholder`, `selected-is-neutral`, `no-dead-ends`, `url-keeps-state`


- **Nằm trong quy tắc gộp:** `list-tools`

## Quy tắc
- Áp cho danh sách người ta mở ra để đọc và chọn xem: bài blog, tài liệu thư viện, khoá học, video hướng dẫn. Danh sách để quản lý (thành viên, đơn, đăng ký) theo `managed-list-tools`.
- Mỗi mục hiện **phân loại** của nó (nhãn chủ đề) cạnh tiêu đề. Các mục không được giống hệt nhau chỉ khác chữ tiêu đề.
- Danh sách dài hơn vài mục (cùng mốc với `managed-list-tools`: quá 5 mục) có **ô tìm** với nhãn nhìn thấy được (`<label>` thật, không chỉ `aria-label`) và placeholder ví dụ "VD: …" theo `example-placeholder`. Gõ không dấu vẫn ra, khớp từ đầu mỗi từ.
- Cùng mốc đó, có **lọc theo phân loại**: một hàng chip "Tất cả" + từng phân loại, kèm số mục, tối đa 4 chip để mọi phân loại nhìn là thấy. Chip đang chọn nhấn trung tính (`selected-is-neutral`), có `aria-pressed`.
- Hơn 3 phân loại, hoặc có thêm loại bộ lọc thứ hai: dùng thanh dropdown của `compact-filter-bar`, không thêm hàng chip.
- Hiện số mục đang thấy. Tìm hay lọc ra trống thì nói rõ và có nút xem tất cả (`no-dead-ends`).
- Trang một mục (một bài, một tài liệu) có **2–3 mục liên quan** cùng phân loại ở cuối, hoặc giữa bài khi bài dài.
- Không bắt buộc sắp xếp, bộ lọc tình trạng hay chip gỡ bộ lọc như danh sách quản lý; mặc định mục mới nhất lên trên.
- Phân loại và từ khoá đang tìm giữ trên URL (`url-keeps-state`).

## Vì sao
Thẻ giống hệt nhau buộc người đọc mở từng mục mới biết nó nói về gì, nên họ bỏ đi trước khi gặp mục mình cần. Nhãn phân loại trên từng mục cho biết blog có những chủ đề gì ngay lần nhìn đầu tiên, ô tìm và chip phân loại đưa người đọc tới đúng nhóm bằng một lần bấm. Đọc xong một bài mà không có gợi ý tiếp thì trang là ngõ cụt, người đọc rời đi.

## Sai và đúng
**Sai:** Trang "Blog" có 7 bài xếp lưới hai cột, thẻ nào cũng giống nhau: chữ "Bài viết" và tiêu đề. Không có ô tìm, không có phân loại, muốn biết bài nói về gì phải đọc từng tiêu đề.
**Đúng:** Cùng 7 bài. Trên đầu có ô "Tìm bài" với gợi ý "VD: luyện nghe" và hàng chip "Tất cả 7 · Luyện thi 3 · Kỹ năng 2 · Phụ huynh 2". Mỗi dòng có nhãn phân loại; bấm "Kỹ năng" còn 2 bài, gõ "luyen nghe" ra đúng bài luyện nghe.
**Tại sao khác:** Nhìn lướt là biết blog có ba chủ đề và mỗi bài thuộc chủ đề nào. Tìm bài cần chỉ mất một lần bấm hoặc vài chữ gõ, không phải đọc hết danh sách.

## Ngoại lệ
- Danh sách chỉ vài mục (5 trở xuống): vẫn hiện phân loại trên từng mục, chưa cần ô tìm và chip lọc.
- Danh sách chỉ có một phân loại: bỏ chip lọc, giữ ô tìm khi danh sách dài.
- Danh sách có thứ tự cố định mang ý nghĩa (các bài của một khoá học theo tuần): giữ thứ tự, có ô tìm khi dài, không cần lọc.

## Cách kiểm
- Mở từng trang danh sách để đọc (blog, thư viện, khoá học): mỗi mục có nhãn phân loại thấy được.
- Danh sách quá 5 mục: có ô tìm với nhãn thấy được và chip lọc theo phân loại kèm số mục.
- Gõ một từ không dấu: ra đúng mục có từ đó. Tìm tới khi trống: có câu nói rõ và nút xem tất cả.
- Mở một bài bất kỳ, đọc tới cuối: có 2–3 mục liên quan cùng phân loại.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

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
```
