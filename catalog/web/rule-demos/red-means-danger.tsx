import { k } from "../demos/_kit";

const RED = "var(--k-danger)";
const tabs = ["Tất cả", "Chờ duyệt", "Đã đăng"];
const rows = [
  { title: "Bài ra mắt khoá học", state: "Chờ duyệt" },
  { title: "Video hậu trường", state: "Đã đăng" },
];

/** Sai: đỏ ở khắp nơi — tab chọn, nút chính, trạng thái chờ, nút xoá. Không chỗ nào là lỗi. */
export function Wrong() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map((t, i) => (
            <span key={t} className={k.chip} style={i === 0 ? { background: RED, color: "#fff", borderColor: RED } : undefined}>{t}</span>
          ))}
        </div>
        <button className={k.btn} style={{ background: RED }}>+ Tạo</button>
      </div>
      {rows.map((r) => (
        <div key={r.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{r.title}</span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className={k.badge} style={{ background: r.state === "Chờ duyệt" ? RED : "var(--k-ok)", padding: "0 8px" }}>{r.state}</span>
            <button aria-label={`Xoá ${r.title}`} style={{ border: 0, background: "none", color: RED, cursor: "pointer", fontSize: 16 }}>✕</button>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Đúng: chọn = nhấn trung tính, nút chính = mực, chờ = cam. Đỏ chỉ còn ở nút xoá và lỗi. */
export function Right() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map((t, i) => (
            <span key={t} className={k.chip} style={i === 0 ? { background: "var(--k-fg)", color: "#fff", borderColor: "var(--k-fg)" } : undefined}>{t}</span>
          ))}
        </div>
        <button className={k.btn} style={{ background: "var(--k-fg)" }}>+ Tạo</button>
      </div>
      {rows.map((r) => (
        <div key={r.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{r.title}</span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className={k.badge} style={{ background: r.state === "Chờ duyệt" ? "var(--k-warn-soft)" : "var(--k-soft)", color: r.state === "Chờ duyệt" ? "var(--k-warn)" : "var(--k-muted)", padding: "0 8px" }}>{r.state}</span>
            <button aria-label={`Xoá ${r.title}`} style={{ border: 0, background: "none", color: RED, cursor: "pointer", fontSize: 16 }}>✕</button>
          </span>
        </div>
      ))}
      <p className={k.muted} role="alert" style={{ color: RED, margin: 0 }}>Không tải được bài "Video hậu trường". Thử lại.</p>
    </div>
  );
}
