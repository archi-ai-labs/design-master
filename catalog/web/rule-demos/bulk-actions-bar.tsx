import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k, sampleItems } from "../demos/_kit";

type Item = (typeof sampleItems)[number];
const iconBtn = { border: 0, background: "none", cursor: "pointer", padding: 4, display: "inline-grid", placeItems: "center", borderRadius: 6 } as const;
const textBtn = { border: 0, borderRadius: 6, background: "var(--k-bg)", boxShadow: "inset 0 0 0 1px var(--k-field)", cursor: "pointer", padding: "4px 7px", font: "inherit", fontSize: 12, fontWeight: 600, color: "var(--k-fg)" } as const;
const bar = { display: "flex", alignItems: "center", gap: 5, minHeight: 34, padding: "0 10px", borderRadius: 8, fontSize: 13 } as const;

function Pencil() {
  return <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M10.5 2.5l3 3L5 14H2v-3z" /></svg>;
}
function Trash() {
  return <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.8 6.5v4.5M9.2 6.5v4.5" /></svg>;
}

/** Danh sách dùng chung: ô chọn trong label, nút sửa + xoá riêng trên từng dòng (delete-on-item). */
function Rows({ items, picked, toggle, onDelete }: { items: Item[]; picked: Set<number>; toggle: (id: number) => void; onDelete: (it: Item) => void }) {
  return (
    <ul className={k.list}>
      {items.map((it) => {
        const on = picked.has(it.id);
        return (
          <li key={it.id} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: on ? "var(--k-soft)" : undefined }}>
            <label style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13 }}>
              <input type="checkbox" checked={on} onChange={() => toggle(it.id)} style={{ width: 16, height: 16, margin: 0, accentColor: "var(--k-fg)" }} />
              {it.title}
            </label>
            <span className={k.muted} style={{ margin: 0, fontVariantNumeric: "tabular-nums" }}>{it.meta}</span>
            <button type="button" aria-label={`Sửa ${it.title}`} title={`Sửa ${it.title}`} style={{ ...iconBtn, color: "var(--k-fg)" }}><Pencil /></button>
            <button type="button" aria-label={`Xoá ${it.title}`} title={`Xoá ${it.title}`} onClick={() => onDelete(it)} style={{ ...iconBtn, color: "var(--k-danger)" }}><Trash /></button>
          </li>
        );
      })}
    </ul>
  );
}

function useList() {
  const [items, setItems] = useState(sampleItems);
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [pending, setPending] = useState<Item[] | null>(null);
  const toggle = (id: number) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const remove = (xs: Item[]) => {
    const ids = new Set(xs.map((x) => x.id));
    setItems((all) => all.filter((x) => !ids.has(x.id)));
    setPicked((s) => new Set([...s].filter((id) => !ids.has(id))));
    setPending(null);
  };
  return { items, picked, setPicked, toggle, pending, setPending, remove };
}

/** Sai: thanh "Xoá đã chọn" luôn nằm sẵn; không có số đã chọn, Chọn tất cả, Bỏ chọn; dialog không nêu số mục. */
export function Wrong() {
  const s = useList();
  const chosen = s.items.filter((x) => s.picked.has(x.id));
  return (
    <div style={{ padding: 12, display: "grid", gap: 8 }}>
      <div style={{ ...bar, background: "var(--k-bg)", border: "1px solid var(--k-line)", justifyContent: "flex-end" }}>
        <span style={{ marginRight: "auto", fontWeight: 600 }}>Hoá đơn tháng 11</span>
        <button type="button" data-bulk-delete style={{ ...textBtn, color: "var(--k-danger)", boxShadow: "inset 0 0 0 1px var(--k-danger)" }} onClick={() => chosen.length && s.setPending(chosen)}>Xoá đã chọn</button>
      </div>
      <Rows items={s.items} picked={s.picked} toggle={s.toggle} onDelete={(it) => s.setPending([it])} />
      {s.pending && (
        <Confirm title={s.pending.length > 1 ? "Xoá các mục đã chọn?" : `Xoá ${s.pending[0].title}?`} detail="Không hoàn tác được." act="Xoá"
          onCancel={() => s.setPending(null)} onConfirm={() => s.remove(s.pending!)} />
      )}
    </div>
  );
}

/** Đúng: chọn ≥1 mục thì đầu danh sách thành thanh hàng loạt có số đã chọn, Chọn tất cả, Bỏ chọn; xoá hàng loạt nêu số mục. */
export function Right() {
  const s = useList();
  const chosen = s.items.filter((x) => s.picked.has(x.id));
  const n = chosen.length;
  const all = n > 0 && n === s.items.length;
  const head = useRef<HTMLInputElement>(null);
  useEffect(() => { if (head.current) head.current.indeterminate = n > 0 && !all; }, [n, all]);
  const pickAll = () => s.setPicked(new Set(s.items.map((x) => x.id)));
  const clear = () => s.setPicked(new Set());
  const label = (x: number) => `${x} hoá đơn`;
  return (
    <div style={{ padding: 12, display: "grid", gap: 8 }}>
      <div style={{ ...bar, background: n ? "var(--k-line)" : "var(--k-bg)", border: "1px solid var(--k-line)" }}>
        <input ref={head} type="checkbox" checked={all} onChange={() => (all ? clear() : pickAll())} aria-label="Chọn tất cả hoá đơn"
          style={{ width: 16, height: 16, margin: 0, accentColor: "var(--k-fg)" }} />
        <span role="status" style={{ fontWeight: 600 }}>{n ? `Đã chọn ${n}` : ""}</span>
        {!n && <span style={{ fontWeight: 600 }}>Hoá đơn tháng 11</span>}
        {n > 0 && (
          <>
            {!all && <button type="button" style={textBtn} onClick={pickAll}>Chọn tất cả ({s.items.length})</button>}
            <button type="button" style={textBtn} onClick={clear}>Bỏ chọn</button>
            <span style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
              <button type="button" data-bulk-delete aria-label={`Xoá ${label(n)}`} title={`Xoá ${label(n)}`} onClick={() => s.setPending(chosen)} style={{ ...iconBtn, color: "var(--k-danger)" }}><Trash /></button>
            </span>
          </>
        )}
      </div>
      <Rows items={s.items} picked={s.picked} toggle={s.toggle} onDelete={(it) => s.setPending([it])} />
      {s.pending && (
        <Confirm
          title={s.pending.length > 1 ? `Xoá ${label(s.pending.length)}?` : `Xoá ${s.pending[0].title}?`}
          detail={`${s.pending.length > 1 ? s.pending.map((x) => x.title).join(", ") + ". " : ""}Không hoàn tác được.`}
          act={s.pending.length > 1 ? `Xoá ${label(s.pending.length)}` : "Xoá hoá đơn"}
          onCancel={() => s.setPending(null)} onConfirm={() => s.remove(s.pending!)} />
      )}
    </div>
  );
}

/** Dialog xác nhận xoá (confirm-delete-and-edit): Huỷ được focus, Esc đóng, Tab xoay vòng hai nút. */
function Confirm({ title, detail, act, onCancel, onConfirm }: { title: string; detail: string; act: string; onCancel: () => void; onConfirm: () => void }) {
  const id = useId();
  const cancel = useRef<HTMLButtonElement>(null);
  const ok = useRef<HTMLButtonElement>(null);
  useEffect(() => { cancel.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onCancel();
    if (e.key === "Tab") { e.preventDefault(); (document.activeElement === cancel.current ? ok : cancel).current?.focus({ preventScroll: true }); }
  };
  return (
    <>
      <div className={k.backdrop} onClick={onCancel} />
      <div className={k.surface} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={onKey}>
        <strong id={`${id}-t`}>{title}</strong>
        <p id={`${id}-d`} className={k.muted}>{detail}</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button ref={cancel} type="button" className={k.btnGhost} onClick={onCancel}>Huỷ</button>
          <button ref={ok} type="button" className={k.btn} style={{ background: "var(--k-danger)" }} onClick={onConfirm}>{act}</button>
        </div>
      </div>
    </>
  );
}
