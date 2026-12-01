import { k } from "../demos/_kit";

type Item = { icon: string; label: string };

/** Menu ⋯ của một bài, đang mở. Hai bản cùng 4 lệnh, chỉ khác dấu lửng. */
function PostMenu({ items }: { items: Item[] }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <div className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px" }}>
        <span style={{ fontWeight: 600 }}>Ra mắt khoá IELTS</span>
        <button type="button" aria-label="Thao tác với bài Ra mắt khoá IELTS" aria-haspopup="menu" aria-expanded="true"
          style={{ border: 0, background: "var(--k-soft)", borderRadius: 6, width: 30, height: 26, cursor: "pointer", fontSize: 16 }}>⋯</button>
      </div>
      <ul role="menu" aria-label="Thao tác với bài" className={k.panel}
        style={{ listStyle: "none", margin: 0, padding: 4, justifySelf: "end", width: 230 }}>
        {items.map((it) => (
          <li key={it.label} role="none">
            <button type="button" role="menuitem"
              style={{ all: "unset", boxSizing: "border-box", width: "100%", display: "flex", gap: 10, padding: "8px 10px", borderRadius: 6, cursor: "pointer", fontSize: 14 }}>
              <span aria-hidden="true" style={{ width: 18, textAlign: "center" }}>{it.icon}</span>
              {it.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: thiếu "…" ở lệnh còn hỏi thêm, gõ "..." ba dấu chấm, và thêm dấu lửng cho lệnh làm ngay. */
export function Wrong() {
  return (
    <PostMenu items={[
      { icon: "✎", label: "Đổi tên" },
      { icon: "⇄", label: "Chuyển sang chiến dịch..." },
      { icon: "🔗", label: "Sao chép liên kết..." },
      { icon: "◷", label: "Xem lịch sử..." },
    ]} />
  );
}

/** Đúng: "…" một ký tự, chỉ ở lệnh mở bước nhập/chọn thêm. */
export function Right() {
  return (
    <PostMenu items={[
      { icon: "✎", label: "Đổi tên…" },
      { icon: "⇄", label: "Chuyển sang chiến dịch…" },
      { icon: "🔗", label: "Sao chép liên kết" },
      { icon: "◷", label: "Xem lịch sử" },
    ]} />
  );
}
