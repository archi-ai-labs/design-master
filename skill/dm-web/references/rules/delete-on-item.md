<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# delete-on-item — Nút xoá nằm ngay trên mục
Xác nhận xoá & sửa · Mẫu giải pháp UX (pattern) · bắt buộc

> Nút xoá hiện ngay trên từng mục (dòng, thẻ), cạnh nút sửa. Không giấu xoá trong panel hay form sửa. Bấm xoá vẫn mở dialog xác nhận.

- **Liên quan:** `confirm-delete-and-edit`, `red-means-danger`, `icon-near-object`, `recognizable-icons`, `swipe-actions`, `gesture-has-alternative`, `undo-instead-of-confirm`

## Quy tắc
- Mỗi mục trong danh sách, bảng hay lưới thẻ có **nút xoá riêng, hiện ngay trên mục**, đặt cạnh nút sửa, ở cuối dòng.
- Nút xoá là icon thùng rác màu đỏ, có `aria-label` + `title` nêu tên mục ("Xoá Hoá đơn #1042").
- Bấm xoá mở dialog xác nhận như `confirm-delete-and-edit`. Nút nằm ngay trên mục không có nghĩa là xoá ngay.
- Panel sửa có thể có thêm nút xoá, nhưng không được là **chỗ duy nhất** để xoá.

## Vì sao
Người dùng muốn xoá thì tìm trên chính mục đó. Khi xoá bị giấu cuối panel sửa, họ phải đoán rằng "sửa" là đường đi tới "xoá", mở panel, cuộn xuống tìm. Hai hành động khác hẳn nhau bị gộp vào một cửa. Đặt xoá cạnh sửa trên từng dòng cho thấy ngay mục nào xoá được, và dialog xác nhận vẫn chặn bấm nhầm.

## Sai và đúng
**Sai:** Dòng hoá đơn chỉ có nút ✎. Muốn xoá phải bấm ✎, mở panel "Sửa Hoá đơn #1042", tìm dòng "Xoá hoá đơn" ở đáy panel, rồi mới tới dialog xác nhận.
**Đúng:** Mỗi dòng có ✎ và nút thùng rác đỏ cạnh nhau. Bấm thùng rác mở thẳng dialog "Xoá Hoá đơn #1042?" kèm hậu quả, Huỷ được focus.
**Tại sao khác:** Xoá được nhìn thấy ngay trên mục và chỉ cách một bước (cộng bước xác nhận). Sửa và xoá là hai cửa riêng, không cái nào phải đoán.

## Ngoại lệ
- Màn chạm (mobile) với danh sách dày: có thể đưa xoá vào thao tác vuốt hoặc menu "⋯" ngay trên mục, miễn là nằm trên mục chứ không trong panel sửa.
- Mục hệ thống không xoá được: không hiện nút xoá (hoặc hiện mờ kèm tooltip lý do), không hiện nút rồi báo lỗi.

## Cách kiểm
- Nhìn một danh sách: mỗi mục xoá được phải có nút xoá thấy được mà không mở gì thêm.
- Tìm nút xoá chỉ nằm trong panel hay form sửa: phải không còn.
- Bấm nút xoá trên mục: mở dialog xác nhận, không xoá ngay.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k, sampleItems } from "../demo-kit";

type Item = (typeof sampleItems)[number];
const LINKED: Record<number, number> = { 1: 2, 2: 0, 3: 1 };
const iconBtn = { border: 0, background: "none", cursor: "pointer", padding: 4, display: "inline-grid", placeItems: "center", borderRadius: 6 } as const;

/** Esc đóng; Tab / Shift+Tab xoay vòng qua mọi phần tử focus được trong dialog. */
function trap(e: KeyboardEvent<HTMLElement>, onEsc: () => void) {
  if (e.key === "Escape") { e.stopPropagation(); onEsc(); return; }
  if (e.key !== "Tab") return;
  const els = [...e.currentTarget.querySelectorAll<HTMLElement>("button, input")];
  const i = els.indexOf(document.activeElement as HTMLElement);
  e.preventDefault();
  els[(i + (e.shiftKey ? -1 : 1) + els.length) % els.length]?.focus({ preventScroll: true });
}

function Pencil() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M10.5 2.5l3 3L5 14H2v-3z" /></svg>;
}
function Trash() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.8 6.5v4.5M9.2 6.5v4.5" /></svg>;
}

function Rows({ items, onEdit, onDelete }: { items: Item[]; onEdit: (it: Item) => void; onDelete?: (it: Item) => void }) {
  return (
    <ul className={k.list} style={{ padding: 16 }}>
      {items.map((it) => (
        <li key={it.id} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px" }}>
          <span style={{ flex: 1 }}>{it.title}</span>
          <span className={k.muted} style={{ margin: 0 }}>{it.meta}</span>
          <span style={{ display: "flex", gap: 2 }}>
            <button type="button" aria-label={`Sửa ${it.title}`} title={`Sửa ${it.title}`} onClick={() => onEdit(it)} style={{ ...iconBtn, color: "var(--k-fg)" }}><Pencil /></button>
            {onDelete && <button type="button" aria-label={`Xoá ${it.title}`} title={`Xoá ${it.title}`} onClick={() => onDelete(it)} style={{ ...iconBtn, color: "var(--k-danger)" }}><Trash /></button>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Panel sửa (role=dialog). Bản Sai nhét nút xoá ở đáy panel — chỗ duy nhất để xoá. */
function EditPanel({ item, onClose, onDelete }: { item: Item; onClose: () => void; onDelete?: () => void }) {
  const id = useId();
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus({ preventScroll: true }); }, []);
  return (
    <>
      <div className={k.backdrop} onClick={onClose} />
      <div className={k.surface} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} onKeyDown={(e) => trap(e, onClose)}>
        <strong id={`${id}-t`}>Sửa {item.title}</strong>
        <label htmlFor={`${id}-a`} style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Số tiền</label>
        <input ref={first} id={`${id}-a`} name="so-tien" className={k.input} defaultValue={item.meta} placeholder="VD: 2.450.000 ₫" style={{ padding: "6px 10px" }} />
        <div className={k.row} style={{ marginTop: 6 }}>
          <button type="button" className={k.btnGhost} onClick={onClose}>Đóng</button>
          <button type="button" className={k.btn} style={{ background: "var(--k-fg)" }} onClick={onClose}>Lưu</button>
        </div>
        {onDelete && (
          <div style={{ borderTop: "1px solid var(--k-line)", marginTop: 6, paddingTop: 8 }}>
            <button type="button" aria-label={`Xoá ${item.title}`} onClick={onDelete} style={{ ...iconBtn, color: "var(--k-danger)", gap: 4, display: "inline-flex", alignItems: "center", fontSize: 13 }}><Trash /> Xoá hoá đơn</button>
          </div>
        )}
      </div>
    </>
  );
}

/** Dialog xác nhận xoá, dùng chung cho cả hai bản: chỉ chỗ đặt nút xoá là khác. Nằm trên panel sửa (z-index 3–4). */
function ConfirmDelete({ item, onCancel, onConfirm }: { item: Item; onCancel: () => void; onConfirm: () => void }) {
  const id = useId();
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => { cancel.current?.focus({ preventScroll: true }); }, []); // Huỷ là focus mặc định
  const n = LINKED[item.id] ?? 0;
  return (
    <>
      <div className={k.backdrop} style={{ zIndex: 3 }} onClick={onCancel} />
      <div className={k.surface} style={{ zIndex: 4 }} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={(e) => trap(e, onCancel)}>
        <strong id={`${id}-t`}>Xoá {item.title}?</strong>
        <p id={`${id}-d`} className={k.muted}>{n ? `${n} thanh toán liên kết sẽ bị gỡ. ` : ""}Không hoàn tác được.</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button ref={cancel} type="button" className={k.btnGhost} onClick={onCancel}>Huỷ</button>
          <button type="button" className={k.btn} style={{ background: "var(--k-danger)" }} onClick={onConfirm}>Xoá hoá đơn</button>
        </div>
      </div>
    </>
  );
}

function useList() {
  const [items, setItems] = useState(sampleItems.slice(0, 3));
  const [editing, setEditing] = useState<Item | null>(null);
  const [deleting, setDeleting] = useState<Item | null>(null);
  const remove = (it: Item) => { setItems((xs) => xs.filter((x) => x.id !== it.id)); setDeleting(null); setEditing(null); };
  return { items, editing, setEditing, deleting, setDeleting, remove };
}

/** Sai: dòng chỉ có nút sửa; xoá bị giấu ở đáy panel sửa. */
export function Wrong() {
  const s = useList();
  return (
    <>
      <Rows items={s.items} onEdit={s.setEditing} />
      {s.editing && <EditPanel item={s.editing} onClose={() => s.setEditing(null)} onDelete={() => s.setDeleting(s.editing)} />}
      {s.deleting && <ConfirmDelete item={s.deleting} onCancel={() => s.setDeleting(null)} onConfirm={() => s.remove(s.deleting!)} />}
    </>
  );
}

/** Đúng: thùng rác đỏ ngay trên dòng, cạnh nút sửa; bấm là mở dialog xác nhận. */
export function Right() {
  const s = useList();
  return (
    <>
      <Rows items={s.items} onEdit={s.setEditing} onDelete={s.setDeleting} />
      {s.editing && <EditPanel item={s.editing} onClose={() => s.setEditing(null)} />}
      {s.deleting && <ConfirmDelete item={s.deleting} onCancel={() => s.setDeleting(null)} onConfirm={() => s.remove(s.deleting!)} />}
    </>
  );
}
```
