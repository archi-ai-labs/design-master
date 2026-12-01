import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  { id: 1, title: "Ra mắt khoá IELTS", date: "05/12" },
  { id: 2, title: "Ưu đãi Black Friday", date: "28/11" },
];

const drawer = {
  position: "absolute", top: 0, right: 0, bottom: 0, width: 214, background: "var(--k-bg)", borderLeft: "1px solid var(--k-line)",
  boxShadow: "-8px 0 24px rgb(16 24 40 / .10)", padding: 14, display: "flex", flexDirection: "column", gap: 6,
} as const;

/**
 * Trong app thật: gắn beforeunload chỉ khi form bẩn (đóng tab, tải lại trang).
 * Trình duyệt hiện câu hỏi chung của nó; app không đổi được chữ. Demo không gọi hook này.
 */
export function useBeforeUnload(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
}

function Screen({ guard }: { guard: boolean }) {
  const id = useId();
  const [posts, setPosts] = useState(POSTS);
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState(POSTS[0].title);
  const [asking, setAsking] = useState<"leave" | "save" | null>(null);
  const original = posts[0].title;
  const dirty = draft !== original;

  const close = () => { setOpen(false); setDraft(original); setAsking(null); };
  const tryClose = () => { if (guard && dirty) setAsking("leave"); else close(); };
  const save = () => { setPosts((ps) => ps.map((p, i) => (i === 0 ? { ...p, title: draft } : p))); setOpen(false); setAsking(null); };

  return (
    <>
      <div style={{ padding: 14, width: 146, boxSizing: "border-box" }}>
        <strong style={{ fontSize: 14 }}>Lịch đăng bài</strong>
        <ul className={k.list} style={{ marginTop: 10 }}>
          {posts.map((p, i) => (
            <li key={p.id} className={k.card} style={{ padding: "8px 10px", fontSize: 13, display: "grid", gap: 2 }}>
              <span>{p.title}</span>
              <span className={k.muted} style={{ margin: 0 }}>{p.date}</span>
              {i === 0 && !open && (
                <button type="button" className={k.btnGhost} style={{ padding: "5px 8px", fontSize: 12, justifySelf: "start", marginTop: 4 }} onClick={() => setOpen(true)}>✎ Sửa</button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <aside style={drawer} role="dialog" aria-labelledby={`${id}-h`} onKeyDown={(e) => { if (e.key === "Escape" && !asking) tryClose(); }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong id={`${id}-h`} style={{ fontSize: 14 }}>Sửa bài</strong>
            <button type="button" aria-label="Đóng" title="Đóng" onClick={tryClose}
              style={{ border: 0, background: "none", cursor: "pointer", fontSize: 16, padding: 4, color: "var(--k-fg)" }}>✕</button>
          </div>
          <label htmlFor={`${id}-t`} style={{ fontSize: 13, fontWeight: 600, marginTop: 6 }}>Tiêu đề bài</label>
          <input id={`${id}-t`} name="tieu-de" className={k.input} value={draft} onChange={(e) => setDraft(e.target.value)}
            placeholder="VD: Ra mắt khoá IELTS" style={{ padding: "7px 10px", fontSize: 13 }} />
          <p className={k.muted}>Ngày đăng: 05/12/2026</p>
          {dirty && (
            <div className={k.row} style={{ marginTop: "auto" }}>
              <button type="button" className={k.btn} style={{ background: "var(--k-fg)", fontSize: 13 }} onClick={() => setAsking("save")}>Lưu</button>
            </div>
          )}
        </aside>
      )}

      {asking === "leave" && (
        <Confirm title="Bỏ thay đổi chưa lưu?" detail="Tiêu đề bài vừa sửa sẽ mất." safe="Ở lại" act="Bỏ thay đổi" danger
          onSafe={() => setAsking(null)} onAct={close} />
      )}
      {asking === "save" && ( /* lưu vẫn hỏi theo confirm-delete-and-edit */
        <Confirm title="Lưu thay đổi?" detail={`Tiêu đề: "${original}" → "${draft}"`} safe="Huỷ" act="Lưu bài"
          onSafe={() => setAsking(null)} onAct={save} />
      )}
    </>
  );
}

/** Sai: ✕ đóng drawer ngay, phần vừa sửa mất mà không hỏi. */
export function Wrong() {
  return <Screen guard={false} />;
}

/** Đúng: form bẩn thì ✕ mở alertdialog; "Ở lại" được focus, "Bỏ thay đổi" đỏ. Form sạch thì đóng ngay. */
export function Right() {
  return <Screen guard />;
}

/** alertdialog tự vẽ: nút an toàn được focus khi mở, Esc = nút an toàn, Tab xoay vòng giữa hai nút. */
function Confirm({ title, detail, safe, act, danger, onSafe, onAct }: { title: string; detail: string; safe: string; act: string; danger?: boolean; onSafe: () => void; onAct: () => void }) {
  const id = useId();
  const safeRef = useRef<HTMLButtonElement>(null);
  const actRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { safeRef.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { e.stopPropagation(); onSafe(); }
    if (e.key === "Tab") {
      e.preventDefault();
      (document.activeElement === safeRef.current ? actRef : safeRef).current?.focus({ preventScroll: true });
    }
  };
  return (
    <>
      <div className={k.backdrop} style={{ zIndex: 3 }} onClick={onSafe} />
      <div className={k.surface} style={{ zIndex: 4 }} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={onKey}>
        <strong id={`${id}-t`}>{title}</strong>
        <p id={`${id}-d`} className={k.muted}>{detail}</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button ref={safeRef} type="button" className={k.btnGhost} onClick={onSafe}>{safe}</button>
          <button ref={actRef} type="button" className={k.btn} style={{ background: danger ? "var(--k-danger)" : "var(--k-fg)" }} onClick={onAct}>{act}</button>
        </div>
      </div>
    </>
  );
}
