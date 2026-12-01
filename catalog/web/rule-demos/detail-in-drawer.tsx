import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demos/_kit";

type Post = { id: number; title: string; date: string; owner: string; state: "Chờ duyệt" | "Đã lên lịch" | "Nháp"; body: string };
const POSTS: Post[] = [
  { id: 1, title: "Ra mắt khoá IELTS", date: "05/12/2026 19:30", owner: "Lan", state: "Chờ duyệt", body: "Khai giảng 15/12, học thử miễn phí buổi đầu." },
  { id: 2, title: "Ưu đãi Black Friday", date: "28/11/2026 08:00", owner: "Minh", state: "Đã lên lịch", body: "Giảm học phí cho học viên đăng ký trong tuần." },
  { id: 3, title: "Học viên tiêu biểu", date: "02/12/2026 20:00", owner: "Lan", state: "Nháp", body: "Chân dung ba học viên đạt 7.5 IELTS." },
  { id: 4, title: "Lịch khai giảng tháng 1", date: "10/12/2026 09:00", owner: "Hà", state: "Nháp", body: "Bốn lớp mới, ca tối và cuối tuần." },
];

const stateStyle = (s: Post["state"]) =>
  s === "Chờ duyệt" ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" } : { background: "var(--k-soft)", color: "var(--k-fg)" };

function List({ current, narrow, onOpen }: { current?: number; narrow?: boolean; onOpen: (p: Post, el: HTMLButtonElement) => void }) {
  return (
    <ul className={k.list} style={{ padding: 12, width: narrow ? 164 : "100%", boxSizing: "border-box" }}>
      {POSTS.map((p) => {
        const on = p.id === current;
        return (
          <li key={p.id}>
            <button type="button" data-row={p.id} aria-current={on ? "true" : undefined} onClick={(e) => onOpen(p, e.currentTarget)}
              className={k.card}
              style={{ width: "100%", display: "flex", justifyContent: "space-between", gap: 8, padding: "9px 12px", cursor: "pointer", font: "inherit", fontSize: 13, color: "var(--k-fg)", textAlign: "left",
                background: on ? "var(--k-line)" : "var(--k-bg)", fontWeight: on ? 600 : 400 }}>
              <span>{p.title}</span>
              {!narrow && <span className={k.muted} style={{ margin: 0 }}>{p.date.slice(0, 5)}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Detail({ post, headingId }: { post: Post; headingId: string }) {
  return (
    <>
      <strong id={headingId} style={{ fontSize: 14, paddingRight: 24 }}>{post.title}</strong>
      <span style={{ ...stateStyle(post.state), justifySelf: "start", fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 999 }}>{post.state}</span>
      <dl style={{ margin: "4px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 8px", fontSize: 12 }}>
        <dt className={k.muted} style={{ margin: 0 }}>Ngày đăng</dt><dd style={{ margin: 0 }}>{post.date}</dd>
        <dt className={k.muted} style={{ margin: 0 }}>Phụ trách</dt><dd style={{ margin: 0 }}>{post.owner}</dd>
      </dl>
      <p style={{ margin: "4px 0 0", fontSize: 12 }}>{post.body}</p>
    </>
  );
}

const closeBtn = { position: "absolute", top: 8, right: 8, border: 0, background: "none", cursor: "pointer", fontSize: 16, padding: 4, color: "var(--k-fg)" } as const;

/** Sai: chi tiết mở trong dialog giữa màn hình, nền tối che danh sách; muốn xem mục khác phải đóng rồi mở lại. */
export function Wrong() {
  const id = useId();
  const [post, setPost] = useState<Post | null>(null);
  return (
    <>
      <List onOpen={(p) => { if (!post) setPost(p); /* nền tối chặn bấm danh sách */ }} />
      {post && (
        <>
          <div className={k.backdrop} onClick={() => setPost(null)} />
          <div className={k.surface} role="dialog" aria-modal="true" aria-labelledby={`${id}-h`} style={{ display: "grid", gap: 6 }}>
            <button type="button" aria-label="Đóng" title="Đóng" onClick={() => setPost(null)} style={closeBtn}>✕</button>
            <Detail post={post} headingId={`${id}-h`} />
          </div>
        </>
      )}
    </>
  );
}

/** Đúng: drawer bên phải, không nền tối; danh sách vẫn bấm được, bấm dòng khác thì drawer đổi theo. Esc/✕ đóng, focus về dòng. */
export function Right() {
  const id = useId();
  const [post, setPost] = useState<Post | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => { if (post) panel.current?.focus({ preventScroll: true }); }, [post]);
  const close = () => { setPost(null); opener.current?.focus({ preventScroll: true }); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  return (
    <>
      <List current={post?.id} narrow={!!post} onOpen={(p, el) => { opener.current = el; setPost(p); }} />
      {post && (
        <aside ref={panel} tabIndex={-1} role="dialog" aria-labelledby={`${id}-h`} onKeyDown={onKey}
          style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 196, boxSizing: "border-box", background: "var(--k-bg)", borderLeft: "1px solid var(--k-line)",
            boxShadow: "-8px 0 24px rgb(16 24 40 / .10)", padding: 14, display: "grid", alignContent: "start", gap: 6, outline: "none" }}>
          <button type="button" aria-label="Đóng" title="Đóng" onClick={close} style={closeBtn}>✕</button>
          <Detail post={post} headingId={`${id}-h`} />
        </aside>
      )}
    </>
  );
}
