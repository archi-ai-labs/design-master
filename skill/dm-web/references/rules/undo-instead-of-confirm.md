<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# undo-instead-of-confirm — Có hoàn tác thật thì làm ngay, khỏi hỏi
Xác nhận xoá & sửa · Mẫu giải pháp UX (pattern) · nên

> Khi dự án đã chọn có hoàn tác thật (ghi trong DESIGN.md), xoá đảo ngược được thì làm ngay và hiện toast có nút Hoàn tác khoảng 6–8 giây, thay cho dialog. Việc không đảo ngược được hoặc ảnh hưởng lớn vẫn hỏi theo confirm-delete-and-edit.

- **Liên quan:** `confirm-delete-and-edit`, `delete-on-item`, `success-fades-error-stays`, `toast-stack`, `list-add-remove`, `swipe-actions`


- **Nằm trong quy tắc gộp:** `confirm-changes`

## Quy tắc
- Mặc định vẫn là `confirm-delete-and-edit`: xoá và lưu thay đổi phải qua dialog. Quy tắc này là cách làm chi tiết cho ngoại lệ "có hoàn tác thật" của quy tắc đó, và chỉ áp khi DESIGN.md của dự án đã ghi chọn ngoại lệ này.
- Việc **đảo ngược được** (xoá vào thùng rác, lưu trữ, gỡ khỏi danh sách, bỏ gán nhãn): làm ngay khi bấm, không mở dialog.
- Ngay sau đó hiện toast `role="status"`: nói đã làm gì với mục nào ("Đã xoá Hoá đơn #1042") và có nút **"Hoàn tác"**.
- Toast có Hoàn tác ở lại khoảng 6–8 giây, dừng đếm khi rê chuột hoặc focus vào nó (`success-fades-error-stays`). Hết giờ thì việc vẫn đảo ngược được ở nơi khác (thùng rác, mục đã lưu trữ).
- Bấm Hoàn tác: mục quay lại đúng chỗ cũ, focus về mục đó.
- Việc **không đảo ngược được** hoặc **ảnh hưởng lớn** (xoá vĩnh viễn, xoá nhiều mục, kéo theo dữ liệu liên kết, gửi ra ngoài, liên quan tiền) vẫn hỏi bằng dialog theo `confirm-delete-and-edit`.

## Vì sao
Dialog hỏi cho mọi lần xoá khiến người dùng bấm "Xoá" theo phản xạ, nên tới lúc cần thì dialog không còn chặn được lỗi. NN/g ghi nhận điều này: xác nhận dùng quá nhiều sẽ mất tác dụng, và với việc đảo ngược được thì hoàn tác tốt hơn hỏi trước. Làm ngay kèm Hoàn tác giữ nhịp làm việc mà vẫn cứu được lần bấm nhầm.

## Sai và đúng
**Sai:** Dự án đã ghi trong DESIGN.md là chọn hoàn tác (thùng rác giữ 30 ngày), nhưng bấm ✕ trên bản nháp nào cũng mở dialog "Xoá bản nháp …?", phải bấm thêm "Xoá bản nháp". Xoá rồi không có cách lấy lại ngay.
**Đúng:** Cùng danh sách, bấm ✕ là bản nháp biến mất ngay. Toast "Đã xoá “Ưu đãi tháng 12”" có nút "Hoàn tác" ở lại 7 giây, dừng đếm khi rê chuột hoặc focus. Bấm "Hoàn tác": bản nháp quay lại đúng chỗ cũ, focus về nó.
**Tại sao khác:** Việc lấy lại được thì không bắt hỏi, nên dialog còn hiếm và người dùng đọc nó thật khi gặp việc mất hẳn (xoá vĩnh viễn trong thùng rác vẫn hỏi theo `confirm-delete-and-edit`).

## Ngoại lệ
- Dự án chưa ghi ngoại lệ hoàn tác trong DESIGN.md: theo `confirm-delete-and-edit`, không theo quy tắc này.
- Lưu thay đổi trong form sửa: vẫn theo dialog liệt kê cũ → mới của `confirm-delete-and-edit`.

## Cách kiểm
- Đọc DESIGN.md: có ghi chọn hoàn tác thật không. Không có thì dừng ở đây.
- Liệt kê các nút xoá, gỡ, lưu trữ; đánh dấu cái nào lấy lại được.
- Bấm một việc lấy lại được: không có dialog; toast có "Hoàn tác" hiện ra và ở lại khoảng 6–8 giây; rê chuột vào thì không tắt.
- Bấm Hoàn tác: mục quay lại đúng chỗ, focus về mục đó.
- Bấm một việc không lấy lại được: dialog xác nhận vẫn mở.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { distance, dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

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
```

Nguồn: [NN/g: Confirmation Dialogs Can Prevent User Errors (If Not Overused)](https://www.nngroup.com/articles/confirmation-dialog/) · [Material 3: Snackbar](https://m3.material.io/components/snackbar/overview) · [WCAG 2.2 Understanding 2.2.1: Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
