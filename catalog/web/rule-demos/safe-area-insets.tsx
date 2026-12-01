import { k } from "../demos/_kit";

/** Inset của máy mô phỏng (px trong khung): tai thỏ ở trên, thanh home ở dưới. */
const INSET = { top: 26, bottom: 18 };
const POSTS = ["08:00 · Ra mắt IELTS", "11:30 · Hậu trường", "19:30 · Lịch thi thử"];

/** Viền chấm minh hoạ phần đệm safe-area được cộng thêm (chỉ để xem). */
const insetMark = { outline: "1.5px dashed var(--k-accent)", outlineOffset: -2 } as const;

function Device({ safe }: { safe: boolean }) {
  const top = safe ? INSET.top : 0;
  const bottom = safe ? INSET.bottom : 0;
  return (
    <div style={{ display: "grid", placeItems: "center", height: "100%" }}>
      <div style={{ position: "relative", width: 176, height: 240, borderRadius: 28, border: "6px solid var(--k-fg)", background: "var(--k-soft)", overflow: "hidden" }}>
        {/* Header dính trên: nền tràn tới mép, chữ lùi theo safe-area-inset-top */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", paddingTop: 6 + top, paddingBottom: 6, paddingLeft: 12 }}>
          {safe && <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: top, ...insetMark }} />}
          <h3 style={{ margin: 0, fontSize: 14 }}>Lịch đăng</h3>
        </div>

        <ul className={k.list} style={{ position: "absolute", top: 34 + INSET.top, left: 10, right: 10, gap: 4 }}>
          {POSTS.map((p) => <li key={p} className={k.card} style={{ padding: "5px 8px", fontSize: 12 }}>{p}</li>)}
        </ul>

        {/* Thanh dưới cố định: nền tràn tới mép, nút lùi theo safe-area-inset-bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "var(--k-bg)", borderTop: "1px solid var(--k-line)", padding: `6px 10px ${6 + bottom}px` }}>
          {safe && <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: bottom, ...insetMark }} />}
          <button type="button" className={k.btn} style={{ width: "100%", padding: "7px 10px", fontSize: 13, background: "var(--k-fg)" }}>＋ Tạo bài</button>
        </div>

        {/* Phần cứng của máy: tai thỏ và thanh home (vẽ trên cùng, như màn hình thật) */}
        <div aria-hidden="true" style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", width: 64, height: 18, borderRadius: 10, background: "#000" }} />
        <div aria-hidden="true" style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 70, height: 5, borderRadius: 3, background: "#9aa0ab" }} />
      </div>
    </div>
  );
}

/** Sai: viewport-fit=cover nhưng không cộng safe-area — tai thỏ che tiêu đề, nút đè thanh home. */
export function Wrong() {
  return <Device safe={false} />;
}

/** Đúng: header và thanh dưới cộng env(safe-area-inset-top/bottom). */
export function Right() {
  return <Device safe />;
}
