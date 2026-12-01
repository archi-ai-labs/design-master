import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demos/_kit";

/**
 * Dự án đã ghi trong DESIGN.md: có thùng rác giữ 30 ngày, chọn hoàn tác thay cho dialog khi xoá thứ lấy lại được.
 * Sai: xoá bản nháp vẫn hỏi dialog mỗi lần. Đúng: xoá ngay, toast "Hoàn tác" ở lại 7 giây (dừng đếm khi rê chuột/focus).
 * Xoá vĩnh viễn trong thùng rác (không có ở đây) vẫn hỏi theo confirm-delete-and-edit.
 */
const DRAFTS = [
  { id: 1, title: "Ưu đãi tháng 12" },
  { id: 2, title: "Ra mắt khoá IELTS" },
  { id: 3, title: "Câu chuyện học viên" },
];
type Draft = (typeof DRAFTS)[number];
/** Thời gian toast Hoàn tác ở lại (6–8s theo quy tắc): không phải thời lượng animation nên không lấy từ dur.* */
const UNDO_MS = 7000;

function List({ items, onDelete, focusId }: { items: Draft[]; onDelete: (d: Draft) => void; focusId?: number | null }) {
  const refs = useRef(new Map<number, HTMLLIElement>());
  // Hoàn tác: focus về đúng mục vừa quay lại
  useEffect(() => { if (focusId != null) refs.current.get(focusId)?.focus({ preventScroll: true }); }, [focusId]);
  return (
    <ul className={k.list}>
      <AnimatePresence initial={false}>
        {items.map((d) => (
          <motion.li key={d.id} layout ref={(el) => { if (el) refs.current.set(d.id, el); else refs.current.delete(d.id); }} tabIndex={-1}
            className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px 8px 14px" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.enter } }}
            exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }} transition={{ layout: spring.snappy }}>
            <span style={{ fontSize: 13 }}>{d.title}</span>
            <button type="button" aria-label={`Xoá ${d.title}`} title="Xoá" onClick={() => onDelete(d)}
              style={{ border: 0, background: "none", color: "var(--k-danger)", cursor: "pointer", fontSize: 15, padding: "2px 6px" }}>✕</button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <strong style={{ fontSize: 14 }}>Bản nháp</strong>
        <span className={k.muted} style={{ margin: 0 }}>Thùng rác giữ 30 ngày</span>
      </div>
      {children}
    </div>
  );
}

/** Sai: thứ lấy lại được (vào thùng rác) mà lần nào cũng mở dialog hỏi. */
export function Wrong() {
  const [items, setItems] = useState(DRAFTS);
  const [pending, setPending] = useState<Draft | null>(null);
  return (
    <Frame>
      <List items={items} onDelete={setPending} />
      {pending && (
        <ConfirmDialog title={`Xoá bản nháp “${pending.title}”?`} detail="Bản nháp sẽ vào thùng rác, khôi phục được trong 30 ngày."
          onCancel={() => setPending(null)}
          onConfirm={() => { setItems((xs) => xs.filter((x) => x.id !== pending.id)); setPending(null); }} />
      )}
    </Frame>
  );
}

/** Đúng: xoá ngay; toast role=status có "Hoàn tác" 7 giây, dừng đếm khi rê chuột/focus; Hoàn tác trả mục về đúng chỗ và focus vào nó. */
export function Right() {
  const reduce = useReduced();
  const [items, setItems] = useState(DRAFTS);
  const [undo, setUndo] = useState<{ draft: Draft; index: number } | null>(null);
  const [focusId, setFocusId] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const left = useRef(UNDO_MS);

  // Mỗi lần xoá mới: toast đếm lại từ đầu (chạy trước effect đếm giờ bên dưới)
  useEffect(() => { left.current = UNDO_MS; }, [undo?.draft.id]);
  // Đếm giờ toast; rê chuột hoặc focus vào toast thì dừng đếm, giữ phần còn lại (WCAG 2.2.1). Dựng lại demo: dọn timer.
  useEffect(() => {
    if (!undo || hold) return;
    const start = Date.now();
    const t = window.setTimeout(() => setUndo(null), left.current);
    return () => { clearTimeout(t); left.current = Math.max(0, left.current - (Date.now() - start)); };
  }, [undo, hold]);

  const remove = (d: Draft) => {
    setItems((xs) => xs.filter((x) => x.id !== d.id));
    setUndo({ draft: d, index: items.findIndex((x) => x.id === d.id) });
    setFocusId(null);
    setHold(false);
  };
  const restore = () => {
    if (!undo) return;
    setItems((xs) => [...xs.slice(0, undo.index), undo.draft, ...xs.slice(undo.index)]);
    setFocusId(undo.draft.id);
    setUndo(null);
    setHold(false);
  };

  return (
    <Frame>
      <List items={items} onDelete={remove} focusId={focusId} />
      <div role="status" style={{ position: "absolute", left: 16, right: 16, bottom: 16 }}>
        <AnimatePresence>
          {undo && (
            <motion.div key={undo.draft.id}
              initial={{ opacity: 0, y: reduce ? 0 : distance.sm }}
              animate={{ opacity: 1, y: 0, transition: { duration: dur.md, ease: ease.enter } }}
              exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
              onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
              onFocus={() => setHold(true)} onBlur={() => setHold(false)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 8px 8px 12px", borderRadius: 10, background: "var(--k-fg)", color: "#fff", fontSize: 13, boxShadow: "0 4px 12px rgb(16 24 40 / .18)" }}>
              <span>Đã xoá “{undo.draft.title}”</span>
              <button type="button" onClick={restore}
                style={{ border: 0, borderRadius: 6, background: "rgb(255 255 255 / .14)", color: "#fff", font: "600 13px/1 inherit", fontFamily: "inherit", padding: "7px 10px", cursor: "pointer" }}>
                Hoàn tác
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/** Dialog xác nhận đúng chuẩn confirm-delete-and-edit (Huỷ được focus, Esc đóng, giữ focus bên trong). */
function ConfirmDialog({ title, detail, onCancel, onConfirm }: { title: string; detail: string; onCancel: () => void; onConfirm: () => void }) {
  const id = useId();
  const cancel = useRef<HTMLButtonElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  useEffect(() => { cancel.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onCancel();
    if (e.key === "Tab") { e.preventDefault(); (document.activeElement === cancel.current ? confirm : cancel).current?.focus(); }
  };
  return (
    <>
      <div className={k.backdrop} onClick={onCancel} />
      <div className={k.surface} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={onKey}>
        <strong id={`${id}-t`}>{title}</strong>
        <p id={`${id}-d`} className={k.muted}>{detail}</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button ref={cancel} type="button" className={k.btnGhost} onClick={onCancel}>Huỷ</button>
          <button ref={confirm} type="button" className={k.btn} style={{ background: "var(--k-danger)" }} onClick={onConfirm}>Xoá bản nháp</button>
        </div>
      </div>
    </>
  );
}
