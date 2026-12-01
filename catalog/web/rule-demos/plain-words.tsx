import { k } from "../demos/_kit";

type Copy = { state: string; channel: string; schedule: string; foot: string; mono: boolean };

function Mark() {
  return <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: "#1877f2", color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700, flex: "none" }}>f</span>;
}

function PostCard({ c }: { c: Copy }) {
  const code = c.mono ? { fontFamily: "ui-monospace, monospace", fontSize: 12 } : {};
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <article className={k.card} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 15 }}>Ra mắt khoá IELTS</strong>
          <span style={{ background: "var(--k-warn-soft)", color: "var(--k-warn)", borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 600, ...code }}>{c.state}</span>
        </div>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 12px", fontSize: 13 }}>
          <dt style={{ color: "var(--k-muted)" }}>Kênh</dt>
          <dd style={{ margin: 0, display: "flex", alignItems: "center", gap: 6 }}>{!c.mono && <Mark />}<span style={code}>{c.channel}</span></dd>
          <dt style={{ color: "var(--k-muted)" }}>Lịch đăng</dt>
          <dd style={{ margin: 0, ...code }}>{c.schedule}</dd>
        </dl>
        <p className={k.muted} style={{ margin: 0, borderTop: "1px solid var(--k-line)", paddingTop: 8 }}>{c.foot}</p>
      </article>
    </div>
  );
}

/** Sai: mã trạng thái, ID nội bộ, null và chuyện máy chủ lọt ra màn hình. */
export function Wrong() {
  return <PostCard c={{ state: "PENDING_REVIEW", channel: "Kênh #3 (ID 10293)", schedule: "null", foot: "Bản ghi đã đồng bộ với máy chủ (HTTP 200)", mono: true }} />;
}

/** Đúng: cùng thông tin, nói bằng từ của người dùng. */
export function Right() {
  return <PostCard c={{ state: "Chờ duyệt", channel: "Facebook · Bee Center", schedule: "Chưa hẹn giờ đăng", foot: "Đã lưu lúc 09:05", mono: false }} />;
}
