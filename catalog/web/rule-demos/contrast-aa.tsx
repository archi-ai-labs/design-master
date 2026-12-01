import { k } from "../demos/_kit";

/**
 * Tỉ lệ đo trên nền trắng (#fff), công thức WCAG:
 * Sai:  chữ phụ #b4b8c2 = 1.99:1, placeholder + icon #c2c6ce = 1.71:1, viền ô #eceef2 = 1.16:1
 * Đúng: chữ phụ, placeholder, icon #6b7180 = 4.88:1, viền ô #868b97 = 3.41:1, chữ chính #16181d = 17.76:1
 */
const PALE = { meta: "#b4b8c2", hint: "#c2c6ce", border: "#eceef2" };
const SOLID = { meta: "#6b7180", hint: "#6b7180", border: "#868b97" };

const POSTS = [
  { title: "Bài ra mắt khoá học", meta: "Facebook · 9:00 thứ Hai" },
  { title: "Video hậu trường", meta: "TikTok · 19:30 thứ Tư" },
];

function Screen({ c, scope }: { c: typeof PALE; scope: string }) {
  return (
    <div className={scope} style={{ position: "absolute", inset: 0, background: "#fff", padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <style>{`.${scope} input::placeholder { color: ${c.hint}; opacity: 1; } .${scope} input:focus-visible, .${scope} button:focus-visible { outline: 2px solid var(--k-accent); outline-offset: 1px; }`}</style>
      <label style={{ display: "grid", gap: 4 }}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>Tìm bài</span>
        <input className={k.input} placeholder="VD: ra mắt" style={{ borderColor: c.border }} />
      </label>
      <ul className={k.list} style={{ gap: 8 }}>
        {POSTS.map((p) => (
          <li key={p.title} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--k-line)" /* đường kẻ trang trí: không cần 3:1 */ }}>
            <div style={{ flex: 1, display: "grid", gap: 2 }}>
              <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{p.title}</h2>
              <span style={{ fontSize: 12, color: c.meta }}>{p.meta}</span>
            </div>
            <button type="button" aria-label={`Sửa ${p.title}`} title={`Sửa ${p.title}`}
              style={{ width: 32, height: 32, border: 0, background: "none", color: c.hint, fontSize: 16, cursor: "pointer" }}>✎</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: chữ phụ, placeholder, icon và viền ô đều xám nhạt "cho thanh lịch": 1.2–2:1, không đạt. */
export function Wrong() {
  return <Screen c={PALE} scope="ca-wrong" />;
}

/** Đúng: cùng bố cục, chữ phụ / placeholder / icon ≥ 4.5:1, viền ô nhập ≥ 3:1. */
export function Right() {
  return <Screen c={SOLID} scope="ca-right" />;
}
