import { k } from "../demos/_kit";

type Copy = { title: string; create: string; tabs: [string, string]; group: string; upper: boolean };

const posts = [
  { title: "Ra mắt khoá IELTS", meta: "TikTok · 19:30" },
  { title: "Video hậu trường lớp học", meta: "YouTube · 20:00" },
];

function Page({ c }: { c: Copy }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>{c.title}</h2>
        <button type="button" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 12px", fontSize: 13 }}>{c.create}</button>
      </div>
      <div role="tablist" aria-label="Lọc bài" style={{ display: "flex", gap: 6 }}>
        {c.tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={i === 0} className={k.chip}
            style={i === 0 ? { background: "var(--k-fg)", color: "#fff", borderColor: "var(--k-fg)" } : undefined}>{t}</button>
        ))}
      </div>
      <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "var(--k-muted)", textTransform: c.upper ? "uppercase" : undefined, letterSpacing: c.upper ? ".04em" : undefined }}>{c.group}</h3>
      <ul className={k.list}>
        {posts.map((p) => (
          <li key={p.title} className={k.card} style={{ padding: "8px 12px", display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span>{p.title}</span><span style={{ fontSize: 12, color: "var(--k-muted)" }}>{p.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: tiêu đề và nút IN HOA, tab Hoa Mọi Chữ, nhãn nhóm in hoa bằng text-transform. */
export function Wrong() {
  return <Page c={{ title: "LỊCH ĐĂNG BÀI", create: "+ TẠO BÀI MỚI", tabs: ["Đã Lên Lịch", "Bản Nháp"], group: "Bài sắp đăng", upper: true }} />;
}

/** Đúng: hoa kiểu câu ở mọi chỗ; tên riêng (TikTok, IELTS) giữ nguyên; nhãn nhóm nhấn bằng đậm + xám. */
export function Right() {
  return <Page c={{ title: "Lịch đăng bài", create: "+ Tạo bài mới", tabs: ["Đã lên lịch", "Bản nháp"], group: "Bài sắp đăng", upper: false }} />;
}
