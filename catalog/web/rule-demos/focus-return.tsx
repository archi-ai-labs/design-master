import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  { id: "p1", title: "Ra mắt khoá IELTS cấp tốc" },
  { id: "p2", title: "Ưu đãi Black Friday" },
  { id: "p3", title: "Lịch khai giảng tháng 12" },
];
type Post = (typeof POSTS)[number];

/**
 * Vòng focus trong demo vẽ theo state `focus` (data-demo-focus) để thấy được cả khi khung không có focus thật
 * và để hai khung Sai/Đúng không giành focus của trang. Bản Đúng vẫn gọi focus() thật như code dùng thật.
 */
function List({ manage }: { manage: boolean }) {
  const titleId = useId();
  const [posts, setPosts] = useState(POSTS);
  const [target, setTarget] = useState<Post | null>(null);
  const [focus, setFocus] = useState<string>("none");
  const refs = useRef(new Map<string, HTMLElement | null>());
  const reg = (key: string) => (el: HTMLElement | null) => { refs.current.set(key, el); };
  const ring = (key: string) => (focus === key ? { "data-demo-focus": "" } : {});

  useEffect(() => {
    if (manage) refs.current.get(focus)?.focus({ preventScroll: true });
  }, [focus, manage]);

  const open = (p: Post) => { setTarget(p); setFocus(manage ? "cancel" : `del-${p.id}`); };
  const cancel = () => {
    if (!target) return;
    setTarget(null);
    setFocus(manage ? `del-${target.id}` : "lost");
  };
  const confirm = () => {
    if (!target) return;
    const i = posts.findIndex((p) => p.id === target.id);
    const next = posts[i + 1] ?? posts[i - 1];
    setPosts(posts.filter((p) => p.id !== target.id));
    setTarget(null);
    setFocus(manage ? (next ? `del-${next.id}` : "heading") : "lost");
  };
  // Dialog modal: Tab / Shift+Tab quay vòng giữa Huỷ và Xoá; Esc = Huỷ.
  const onDialogKey = (e: KeyboardEvent) => {
    if (!manage) return;
    if (e.key === "Escape") { e.preventDefault(); cancel(); }
    if (e.key === "Tab") { e.preventDefault(); setFocus(focus === "cancel" ? "confirm" : "cancel"); }
  };

  const where = (() => {
    if (focus === "lost") return { text: "không còn ở đâu, rơi về đầu trang", bad: true };
    if (focus === "cancel") return { text: "nút Huỷ trong hộp thoại", bad: false };
    if (focus === "heading") return { text: "tiêu đề danh sách", bad: false };
    const p = POSTS.find((x) => `del-${x.id}` === focus);
    if (p) return { text: `nút ✕ của "${p.title}"${target ? " (sau lớp phủ)" : ""}`, bad: !!target };
    return { text: "—", bad: false };
  })();

  return (
    <div className="focus-demo" style={{ position: "relative", height: "100%", display: "grid", gridTemplateRows: "1fr auto" }}>
      <style>{`.focus-demo [data-demo-focus] { outline: 2px solid var(--k-accent); outline-offset: 2px; }`}</style>
      <div inert={!!target} style={{ padding: 12 }}>
        <h2 ref={reg("heading")} tabIndex={-1} {...ring("heading")} style={{ margin: "0 0 6px", fontSize: 14 }}>Bài chờ duyệt</h2>
        <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "0 10px" }}>
          {posts.map((p, n) => (
            <li key={p.id} style={{ display: "flex", alignItems: "center", gap: 6, height: 38, fontSize: 13, borderTop: n ? "1px solid var(--k-line)" : 0 }}>
              <span style={{ flex: 1, minWidth: 0 }}>{p.title}</span>
              <button type="button" className={k.btnGhost} aria-label={`Sửa bài ${p.title}`} title={`Sửa bài ${p.title}`} style={{ padding: "4px 8px", fontSize: 13 }}>
                <span aria-hidden="true">✎</span>
              </button>
              <button type="button" ref={reg(`del-${p.id}`)} {...ring(`del-${p.id}`)} className={k.btnGhost} onClick={() => open(p)}
                aria-label={`Xoá bài ${p.title}`} title={`Xoá bài ${p.title}`} style={{ padding: "4px 8px", fontSize: 13, color: "var(--k-danger)" }}>
                <span aria-hidden="true">✕</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p aria-hidden="true" style={{ margin: 0, padding: "8px 12px", fontSize: 12, borderTop: "1px solid var(--k-line)", background: "var(--k-bg)" }}>
        Focus: <b style={{ color: where.bad ? "var(--k-warn)" : "var(--k-fg)" }}>{where.text}</b>
      </p>
      {target && (
        <>
          <div className={k.backdrop} />
          <div className={k.surface} role="alertdialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onDialogKey}>
            <strong id={titleId} style={{ fontSize: 14 }}>Xoá bài "{target.title}"?</strong>
            <p className={k.muted} style={{ margin: "0 0 8px" }}>Bài sẽ bị gỡ khỏi lịch đăng. Không hoàn tác được.</p>
            <div className={k.row}>
              <button type="button" ref={reg("cancel")} {...ring("cancel")} className={k.btnGhost} onClick={cancel} style={{ padding: "7px 12px", fontSize: 13 }}>Huỷ</button>
              <button type="button" ref={reg("confirm")} {...ring("confirm")} data-confirm="" className={k.btn} onClick={confirm} style={{ padding: "7px 12px", fontSize: 13, background: "var(--k-danger)" }}>Xoá</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Sai: mở dialog không chuyển focus vào; đóng hay xoá xong thì focus rơi về đầu trang. */
export function Wrong() {
  return <List manage={false} />;
}

/** Đúng: mở → focus ở Huỷ, Tab quay vòng trong dialog, trang sau inert; Huỷ → về nút ✕ đã mở; xoá → nút ✕ của dòng kế tiếp. */
export function Right() {
  return <List manage />;
}
