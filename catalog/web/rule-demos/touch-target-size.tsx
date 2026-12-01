import { k } from "../demos/_kit";

const POSTS = [
  { title: "Bài ra mắt khoá học", meta: "Facebook · 9:00 thứ Hai" },
  { title: "Video hậu trường", meta: "TikTok · 19:30 thứ Tư" },
];
const ICON = 20; // cỡ NHÌN THẤY của nút: Sai và Đúng như nhau

/**
 * Vùng bấm vô hình: ::before phủ ra ngoài nút. Bấm vào ::before = bấm vào nút.
 * Nút 20 px + 12 px mỗi phía = 44×44. Hai nút cách nhau 24 px để hai vùng bấm chạm mép, không chồng lên nhau.
 * Viền chấm chỉ để người duyệt THẤY vùng bấm; code thật bỏ dòng outline.
 */
const CSS = `
.tt-hit { position: relative; }
.tt-hit::before { content: ""; position: absolute; inset: var(--hit-out); border-radius: 2px;
  outline: 1px dashed rgb(47 91 234 / .4); outline-offset: -1px; }
`;

function Rows({ out, gap }: { out: number; gap: number }) {
  const btn = { width: ICON, height: ICON, padding: 0, border: 0, borderRadius: 4, background: "transparent", fontSize: 15, lineHeight: 1, cursor: "pointer", display: "inline-grid", placeItems: "center", flex: "none", "--hit-out": `-${out}px` } as const;
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <style>{CSS}</style>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px" }}>
            <span style={{ flex: 1, display: "grid" }}>
              <span style={{ fontWeight: 600 }}>{p.title}</span>
              <span className={k.muted}>{p.meta}</span>
            </span>
            <span style={{ display: "flex", gap }}>
              <button type="button" className="tt-hit" aria-label={`Sửa ${p.title}`} title={`Sửa ${p.title}`} style={{ ...btn, color: "var(--k-muted)" }}>✎</button>
              <button type="button" className="tt-hit" aria-label={`Xoá ${p.title}`} title={`Xoá ${p.title}`} style={{ ...btn, color: "var(--k-danger)" }}>✕</button>
            </span>
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0 }}>Viền chấm = vùng bấm được (thật ra vô hình)</p>
    </div>
  );
}

/** Sai: vùng bấm chỉ bằng cái icon, 20×20 px, hai nút cách nhau 2 px. Ngón tay chạm trúng cả hai. */
export function Wrong() {
  return <Rows out={0} gap={2} />;
}

/** Đúng: nút nhìn vẫn 20×20 px, không phóng to; chỉ vùng bấm vô hình (::before) nới ra 44×44 px. */
export function Right() {
  return <Rows out={12} gap={24} />;
}
