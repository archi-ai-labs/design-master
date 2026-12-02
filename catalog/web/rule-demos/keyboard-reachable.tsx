import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const POSTS = ["Bài ra mắt khoá học", "Video hậu trường"];

/** Huy hiệu chú thích: số = thứ tự khi nhấn Tab, ⊘ = Tab không tới. Chỉ để minh hoạ. */
function Order({ n }: { n: number | null }) {
  return (
    <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 999, flex: "none", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 700,
      background: n ? "var(--k-fg)" : "var(--k-bg)", color: n ? "#fff" : "var(--k-danger)", border: n ? 0 : "1px solid var(--k-danger)" }}>{n ?? "⊘"}</span>
  );
}

const btnLook = { padding: "7px 12px", fontSize: 13 } as const;
const editLook = { width: 32, height: 32, border: 0, background: "none", color: "var(--k-muted)", fontSize: 15, cursor: "pointer" } as const;

function Layout({ create, title, edit }: { create: ReactNode; title: (i: number) => ReactNode; edit: (i: number) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <h2 style={{ margin: 0, flex: 1, fontSize: 14 }}>Lịch đăng tuần này</h2>
        {create}
      </div>
      <ul className={k.list}>
        {POSTS.map((p, i) => (
          <li key={p} className={k.card} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px 6px 12px" }}>
            <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 6 }}>{title(i)}</span>
            {edit(i)}
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0, color: "#5b6170" }}>Số = thứ tự khi nhấn Tab · ⊘ = Tab không tới</p>
    </div>
  );
}

/** Sai: nút tạo và tiêu đề bài là <div>/<span> có onClick (Tab không tới); hai nút sửa có tabIndex dương nên thứ tự bị đảo. */
export function Wrong() {
  return (
    <Layout
      create={<><Order n={null} /><div className={k.btn} onClick={() => {}} style={btnLook}>+ Tạo bài</div></>}
      title={(i) => <><Order n={null} /><span onClick={() => {}} style={{ fontWeight: 600, cursor: "pointer" }}>{POSTS[i]}</span></>}
      edit={(i) => <><Order n={2 - i} /><button type="button" tabIndex={2 - i} aria-label={`Sửa ${POSTS[i]}`} title={`Sửa ${POSTS[i]}`} style={editLook}>✎</button></>}
    />
  );
}

/** Đúng: phần tử gốc (<button>, <a href>), không tabIndex dương. Tab đi đúng thứ tự đọc, từ trên xuống, trái sang phải. */
export function Right() {
  return (
    <Layout
      create={<><Order n={1} /><button type="button" className={k.btn} style={btnLook}>+ Tạo bài</button></>}
      title={(i) => <><Order n={2 + i * 2} /><a href={`/schedule/post-${i + 1}`} onClick={(e) => e.preventDefault()} style={{ fontWeight: 600, color: "inherit" }}>{POSTS[i]}</a></>}
      edit={(i) => <><Order n={3 + i * 2} /><button type="button" aria-label={`Sửa ${POSTS[i]}`} title={`Sửa ${POSTS[i]}`} style={editLook}>✎</button></>}
    />
  );
}
