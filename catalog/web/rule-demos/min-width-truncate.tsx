import { k } from "../demos/_kit";

const LINKS = [
  { mark: "f", color: "#1877f2", channel: "Facebook", url: "https://www.facebook.com/events/1873465029384756?ref=newsfeed" },
  { mark: "Z", color: "#0068ff", channel: "Zalo", url: "https://zalo.me/g/qkxbvw482910" },
];

/** Cùng markup, cùng CSS ngắt chữ (overflow-wrap: break-word); chỉ khác min-width của cột chữ. */
function Card({ textColumnMinWidth }: { textColumnMinWidth?: 0 }) {
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card}>
        <h2 style={{ margin: "0 0 10px", fontSize: 14 }}>Link sự kiện Black Friday</h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          {LINKS.map((l) => (
            <li key={l.channel} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span aria-hidden="true" style={{ flex: "none", width: 24, height: 24, borderRadius: 6, background: l.color, color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 }}>{l.mark}</span>
              <div style={{ flex: 1, minWidth: textColumnMinWidth }}>
                <div style={{ fontSize: 12, color: "var(--k-muted)" }}>{l.channel}</div>
                <div style={{ fontSize: 13, overflowWrap: "break-word" }}>{l.url}</div>
              </div>
              <button type="button" className={k.btnGhost} aria-label={`Sao chép đường dẫn ${l.channel}`} title={`Sao chép đường dẫn ${l.channel}`}
                style={{ flex: "none", padding: "6px 9px", fontSize: 14 }}>
                <span aria-hidden="true">⧉</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/** Sai: cột chữ flex: 1 nhưng min-width mặc định (auto = min-content) → đường dẫn dài đẩy nút ra ngoài thẻ. */
export function Wrong() {
  return <Card />;
}

/** Đúng: thêm min-width: 0 cho cột chữ → đường dẫn xuống dòng trong cột, nút đứng yên. */
export function Right() {
  return <Card textColumnMinWidth={0} />;
}
