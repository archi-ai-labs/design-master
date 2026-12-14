<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# bulk-actions-bar — Thanh hành động hàng loạt khi chọn nhiều mục
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · nên

> Chọn từ 1 mục trở lên thì hiện thanh hành động hàng loạt ở đầu danh sách: số đã chọn ("Đã chọn 3"), "Chọn tất cả", "Bỏ chọn" và các hành động. Xoá hàng loạt vẫn qua dialog xác nhận nói rõ số mục.

- **Liên quan:** `confirm-delete-and-edit`, `delete-on-item`, `red-means-danger`, `icon-first`, `selected-is-neutral`, `control-beside-target`, `not-color-alone`


## Quy tắc
- Mỗi mục có ô chọn; bấm cả nhãn cũng chọn được (ô chọn nằm trong `<label>`).
- Chưa chọn gì: không có thanh hành động hàng loạt, đầu danh sách chỉ có tiêu đề và ô "Chọn tất cả".
- Chọn từ 1 mục: đầu danh sách đổi thành thanh hành động, ngay trên các mục nó tác động. Thanh gồm:
  - ô chọn chung: đã chọn một phần thì ở trạng thái lửng (dấu gạch, `indeterminate`), chọn hết thì đánh dấu;
  - số đã chọn: "Đã chọn 3", trong vùng `role="status"` để trình đọc màn hình đọc khi số đổi;
  - "Chọn tất cả (12)" khi chưa chọn hết, nêu tổng số;
  - "Bỏ chọn" để xoá lựa chọn;
  - các hành động hàng loạt, theo `icon-first` (icon + `aria-label` nêu số mục: "Xoá 3 hoá đơn").
- Xoá hàng loạt mở dialog xác nhận của `confirm-delete-and-edit`: tiêu đề nêu số mục ("Xoá 3 hoá đơn?"), liệt kê tên khi ít mục, nút xác nhận đỏ ghi số mục.
- Nút xoá từng mục vẫn nằm trên mục, cạnh nút sửa (`delete-on-item`). Thanh hàng loạt là thêm, không thay.
- Mục đang chọn có nền đậm hơn một bậc, màu trung tính (`selected-is-neutral`), kèm dấu ✓ trong ô chọn.
- Chọn tất cả chỉ chọn các mục khớp bộ lọc đang bật. Danh sách nhiều trang thì nói rõ phạm vi ("Chọn cả 48 hoá đơn khớp bộ lọc").

## Vì sao
Người dùng cần biết mình đang tác động lên bao nhiêu mục trước khi bấm một hành động hàng loạt. NN/g khuyên có "Chọn tất cả" và đặt hành động trong một thanh theo ngữ cảnh. Thanh chỉ hiện khi có lựa chọn nên không chiếm chỗ lúc không dùng. Số đã chọn đặt cạnh nút xoá giúp người dùng phát hiện chọn nhầm trước khi xoá.

## Sai và đúng
**Sai:** Danh sách hoá đơn có nút "Xoá đã chọn" luôn nằm sẵn ở đầu, kể cả khi chưa chọn gì. Tick hai ô: đầu danh sách không đổi, không có số đã chọn, không có "Chọn tất cả" hay "Bỏ chọn". Bấm xoá mở dialog "Xoá các mục đã chọn?" không nói bao nhiêu mục.
**Đúng:** Chưa chọn gì thì đầu danh sách chỉ là tiêu đề. Tick hai ô: đầu danh sách đổi thành thanh "Đã chọn 2 · Chọn tất cả (4) · Bỏ chọn" kèm nút thùng rác "Xoá 2 hoá đơn". Bấm xoá mở dialog "Xoá 2 hoá đơn?" nêu tên hai hoá đơn; Huỷ được focus. Mỗi dòng vẫn có nút sửa và xoá riêng.
**Tại sao khác:** Người dùng luôn thấy mình đang chọn bao nhiêu mục và có lối chọn hết hay bỏ hết. Dialog xoá nêu đúng số mục nên khó xoá nhầm.

## Ngoại lệ
- Danh sách không có hành động hàng loạt nào: không cần ô chọn.
- Danh sách rất ngắn (2–3 mục) mà hành động hàng loạt hiếm dùng: có thể bỏ "Chọn tất cả", vẫn giữ số đã chọn.
- Màn hẹp: thanh có thể dính ở đáy màn hình thay vì đầu danh sách, vẫn đủ các phần trên.

## Cách kiểm
- Mở danh sách, chưa chọn gì: không thấy thanh hành động hàng loạt.
- Tick một mục: thanh hiện, ghi "Đã chọn 1"; ô chọn chung ở trạng thái lửng.
- Bấm "Chọn tất cả": mọi mục được chọn, số khớp tổng; bấm "Bỏ chọn": thanh biến mất.
- Chọn vài mục, bấm xoá: dialog nêu đúng số mục và tên, Huỷ được focus, Esc đóng mà không xoá.
- Mỗi dòng vẫn có nút sửa và xoá riêng.
- Bật trình đọc màn hình, tick thêm một mục: nghe số đã chọn mới.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k, sampleItems } from "../demo-kit";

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
```

Nguồn: [NN/g — Bulk Actions: 3 Design Guidelines (Select All, contextual action bar)](https://www.nngroup.com/videos/bulk-actions-design-guidelines/) · [NN/g — Checkboxes: Design Guidelines (parent checkbox, indeterminate state)](https://www.nngroup.com/articles/checkboxes-design-guidelines/) · [WCAG 2.2 Understanding 4.1.3 — Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
