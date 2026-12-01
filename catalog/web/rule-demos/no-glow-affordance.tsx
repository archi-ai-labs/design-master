import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  { title: "Ra mắt khoá IELTS", meta: "Facebook · 09:00, 02/12" },
  { title: "Ưu đãi cuối năm", meta: "TikTok · 19:30, 02/12" },
];

type Look = { card: CSSProperties; primary: CSSProperties; badge: CSSProperties };

function Pending({ look }: { look: Look }) {
  const id = useId();
  return (
    <div style={{ padding: 20 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 10, padding: 14, ...look.card }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Bài chờ duyệt</h2>
          <span style={{ padding: "3px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)", fontSize: 12, fontWeight: 600, ...look.badge }}>2 bài</span>
        </div>
        <ul className={k.list} style={{ gap: 6 }}>
          {POSTS.map((p) => (
            <li key={p.title} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 }}>
              <span style={{ fontWeight: 500 }}>{p.title}</span>
              <span className={k.muted} style={{ margin: 0 }}>{p.meta}</span>
            </li>
          ))}
        </ul>
        <div role="group" aria-label="Thao tác duyệt" style={{ display: "flex", gap: 8 }}>
          <button type="button" className={k.btn} style={{ padding: "9px 12px", fontSize: 13, ...look.primary }}>Duyệt cả 2 bài</button>
          <button type="button" className={k.btnGhost} style={{ padding: "9px 12px", fontSize: 13 }}>Mở danh sách</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: quầng sáng màu quanh thẻ, nút chính và huy hiệu để "gây chú ý". Ba quầng tranh nhau. */
export function Wrong() {
  return (
    <Pending look={{
      card: { borderColor: "rgb(124 58 237 / .45)", boxShadow: "0 0 24px 2px rgb(124 58 237 / .35)" },
      primary: { boxShadow: "0 0 16px 3px rgb(47 91 234 / .6)" },
      badge: { boxShadow: "0 0 10px 2px rgb(245 158 11 / .7)" },
    }} />
  );
}

/** Đúng: không quầng nào. Nút chính nổi vì là khối đặc duy nhất; huy hiệu cam nhạt báo chờ. */
export function Right() {
  return <Pending look={{ card: {}, primary: {}, badge: {} }} />;
}
