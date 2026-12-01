import { useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

type State = "ok" | "wait" | "fail";
const POSTS: { title: string; channel: string; state: State; why: string }[] = [
  { title: "Bài ra mắt khoá học", channel: "Facebook", state: "ok", why: "Đã đăng lúc 9:00 thứ Hai" },
  { title: "Video hậu trường", channel: "TikTok", state: "wait", why: "Chờ duyệt: chị Lan đang xem" },
  { title: "Livestream tư vấn", channel: "YouTube", state: "fail", why: "Lỗi đăng: kênh YouTube mất kết nối" },
];
const COLOR: Record<State, string> = { ok: "var(--k-ok)", wait: "var(--k-warn)", fail: "var(--k-danger)" };
const SIZE = 18; // Sai và Đúng cùng cỡ: icon gọn như chấm màu

/** Mỗi trạng thái một hình (✓, ◷, !), vẽ bằng SVG để không bị đổi thành emoji màu. */
const GLYPH: Record<State, ReactNode> = {
  ok: <path d="M3.2 6.3 5.2 8.3 8.9 4.2" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  wait: (
    <g fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="6" cy="6" r="3.6" /><path d="M6 4.1v2.1l1.4 1" />
    </g>
  ),
  fail: (
    <g fill="#fff">
      <rect x="5.2" y="2.6" width="1.6" height="4.6" rx=".8" /><circle cx="6" cy="9" r=".95" />
    </g>
  ),
};

function List({ mark }: { mark: (p: (typeof POSTS)[number]) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <h2 style={{ margin: 0, fontSize: 13 }}>Bài tuần này</h2>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
            <span style={{ flex: 1, display: "grid" }}>
              <span style={{ fontWeight: 600 }}>{p.title}</span>
              <span className={k.muted}>{p.channel}</span>
            </span>
            {mark(p)}
          </li>
        ))}
      </ul>
    </div>
  );
}

const dot = (s: State) => ({ width: SIZE, height: SIZE, borderRadius: 999, background: COLOR[s], flex: "none", display: "inline-grid", placeItems: "center" }) as const;

/** Icon trạng thái: rê chuột hoặc focus thì hiện giải thích (tooltip), Esc tắt. Rê sang tooltip vẫn giữ nó mở. */
function StatusIcon({ state, why }: { state: State; why: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span data-state={state} style={{ position: "relative", display: "inline-flex", flex: "none" }}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span role="img" aria-label={why} tabIndex={0} style={{ ...dot(state), outlineOffset: 2 }}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">{GLYPH[state]}</svg>
      </span>
      {open && (
        <span aria-hidden="true" style={{ position: "absolute", right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)", whiteSpace: "nowrap", background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "5px 9px", borderRadius: 6, boxShadow: "0 4px 12px rgb(0 0 0 / .18)", pointerEvents: "auto" }}>
          {why}
        </span>
      )}
    </span>
  );
}

/** Sai: trạng thái chỉ là chấm màu xanh / cam / đỏ, rê chuột cũng không có giải thích. Người mù màu đỏ–xanh thấy ba chấm gần giống nhau. */
export function Wrong() {
  return <List mark={(p) => <span data-state={p.state} style={dot(p.state)} />} />;
}

/** Đúng: cùng cỡ, cùng màu, mỗi trạng thái một hình icon; rê chuột hoặc Tab vào icon hiện lời giải thích. Không cần nhãn chữ dài. */
export function Right() {
  return <List mark={(p) => <StatusIcon state={p.state} why={p.why} />} />;
}
