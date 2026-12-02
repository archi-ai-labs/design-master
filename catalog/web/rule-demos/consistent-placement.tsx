import { useState } from "react";
import { k } from "../demos/_kit";

const PAGES = [
  { id: "lich", nav: "Lịch đăng", title: "Lịch đăng", action: "+ Tạo bài", items: ["Ra mắt khoá IELTS", "Video hậu trường", "Mẹo luyện nghe"] },
  { id: "channel", nav: "Kênh", title: "Kênh đã kết nối", action: "+ Thêm kênh", items: ["Facebook", "TikTok", "YouTube"] },
];

function App({ actionAt }: { actionAt: (pageIndex: number) => "header" | "bottom" }) {
  const [cur, setCur] = useState(0);
  const p = PAGES[cur];
  const where = actionAt(cur);
  const action = <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13, background: "var(--k-fg)" }}>{p.action}</button>;
  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateRows: "auto 1fr" }}>
      <nav aria-label="Chính" style={{ display: "flex", gap: 4, padding: "8px 12px", borderBottom: "1px solid var(--k-line)", background: "var(--k-bg)" }}>
        {PAGES.map((x, i) => (
          <button key={x.id} type="button" aria-current={i === cur ? "page" : undefined} onClick={() => setCur(i)}
            style={{ border: 0, borderRadius: 6, padding: "5px 10px", font: "inherit", fontSize: 13, cursor: "pointer", background: i === cur ? "var(--k-soft)" : "transparent", color: "var(--k-fg)", fontWeight: i === cur ? 700 : 400 }}>
            {x.nav}
          </button>
        ))}
      </nav>
      <main style={{ padding: "12px 14px", display: "grid", gap: 8, alignContent: "start" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 32 }}>
          <h3 style={{ margin: 0, fontSize: 16 }}>{p.title}</h3>
          {where === "header" && action}
        </div>
        <ul className={k.list}>
          {p.items.map((t) => <li key={t} className={k.card} style={{ padding: "8px 12px", fontSize: 13 }}>{t}</li>)}
        </ul>
        {where === "bottom" && <div>{action}</div>}
      </main>
    </div>
  );
}

/** Sai: trang Lịch đăng để nút tạo ở góc phải tiêu đề, trang Kênh lại để dưới danh sách bên trái. */
export function Wrong() {
  return <App actionAt={(i) => (i === 0 ? "header" : "bottom")} />;
}

/** Đúng: trang nào cũng để hành động tạo chính ở cùng chỗ: góc phải hàng tiêu đề. */
export function Right() {
  return <App actionAt={() => "header"} />;
}
