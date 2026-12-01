import { useId } from "react";
import { k } from "../demos/_kit";

/** Thang lớp có tên. Code chỉ dùng Z.*, không viết số trực tiếp. */
export const Z = { base: 0, dropdown: 100, sticky: 200, overlay: 300, modal: 400, toast: 500 } as const;

const POSTS = [
  { title: "Ra mắt khoá IELTS", time: "09:00, 02/12" },
  { title: "Ưu đãi cuối năm", time: "19:30, 02/12" },
  { title: "Tuyển sinh hè", time: "08:00, 03/12" },
];

type Layers = { header: number; backdrop: number; dialog: number };

function Schedule({ z }: { z: Layers }) {
  const titleId = useId();
  const descId = useId();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <header style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, padding: "0 14px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", zIndex: z.header }}>
        <strong style={{ fontSize: 15 }}>Lịch đăng</strong>
        <button type="button" className={k.btn} style={{ padding: "7px 10px", fontSize: 13 }}>+ Tạo bài</button>
      </header>
      <ul className={k.list} style={{ position: "absolute", top: 54, left: 14, right: 14, width: "auto" }}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", fontSize: 13 }}>
            <span style={{ fontWeight: 500 }}>{p.title}</span>
            <span className={k.muted} style={{ margin: 0 }}>{p.time}</span>
          </li>
        ))}
      </ul>
      <div className={k.backdrop} aria-hidden="true" style={{ zIndex: z.backdrop }} />
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId} className={k.surface} style={{ zIndex: z.dialog, top: 44 }}>
        <h2 id={titleId} style={{ margin: 0, fontSize: 15 }}>Đổi giờ đăng</h2>
        <p id={descId} style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Ra mắt khoá IELTS: 09:00 → 10:30, 02/12</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13 }}>Huỷ</button>
          <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13 }}>Lưu giờ mới</button>
        </div>
      </div>
    </div>
  );
}

/** Sai: header 9999 "cho chắc", dialog 100. Nền tối không che được header, "+ Tạo bài" vẫn sáng như còn bấm được. */
export function Wrong() {
  return <Schedule z={{ header: 9999, backdrop: 50, dialog: 100 }} />;
}

/** Đúng: mọi z-index lấy từ thang Z. Lớp phủ và dialog cao hơn header dính. */
export function Right() {
  return <Schedule z={{ header: Z.sticky, backdrop: Z.overlay, dialog: Z.modal }} />;
}
