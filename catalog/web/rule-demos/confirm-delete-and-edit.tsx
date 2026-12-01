import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k, sampleItems } from "../demos/_kit";

const LINKED: Record<number, number> = { 1: 2, 2: 0, 3: 1, 4: 3 };

function Rows({ items, onDelete }: { items: typeof sampleItems; onDelete: (id: number) => void }) {
  return (
    <ul className={k.list} style={{ padding: 16 }}>
      {items.map((it) => (
        <li key={it.id} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{it.title}</span>
          <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className={k.muted} style={{ margin: 0 }}>{it.meta}</span>
            <button aria-label={`Xoá ${it.title}`} onClick={() => onDelete(it.id)} style={{ border: 0, background: "none", color: "var(--k-danger)", cursor: "pointer", fontSize: 16 }}>✕</button>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Sai: bấm ✕ là xoá ngay, không hỏi, không lấy lại được. */
export function Wrong() {
  const [items, setItems] = useState(sampleItems.slice(0, 3));
  return <Rows items={items} onDelete={(id) => setItems((xs) => xs.filter((x) => x.id !== id))} />;
}

/** Đúng: dialog role=alertdialog nói rõ mục + hậu quả, Huỷ được focus, Esc đóng, nút xoá đỏ ghi rõ hành động. */
export function Right() {
  const [items, setItems] = useState(sampleItems.slice(0, 3));
  const [pending, setPending] = useState<number | null>(null);
  const item = items.find((x) => x.id === pending);
  return (
    <>
      <Rows items={items} onDelete={setPending} />
      {item && (
        <ConfirmDialog
          title={`Xoá ${item.title}?`}
          detail={`${LINKED[item.id] ? `${LINKED[item.id]} thanh toán liên kết sẽ bị gỡ. ` : ""}Không hoàn tác được.`}
          confirmLabel="Xoá hoá đơn"
          onCancel={() => setPending(null)}
          onConfirm={() => { setItems((xs) => xs.filter((x) => x.id !== item.id)); setPending(null); }}
        />
      )}
    </>
  );
}

function ConfirmDialog({ title, detail, confirmLabel, onCancel, onConfirm }: { title: string; detail: string; confirmLabel: string; onCancel: () => void; onConfirm: () => void }) {
  const id = useId();
  const cancel = useRef<HTMLButtonElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  useEffect(() => { cancel.current?.focus({ preventScroll: true }); }, []); // Huỷ là focus mặc định
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onCancel();
    if (e.key === "Tab") { // Giữ focus trong dialog: chỉ hai nút
      e.preventDefault();
      (document.activeElement === cancel.current ? confirm : cancel).current?.focus();
    }
  };
  return (
    <>
      <div className={k.backdrop} onClick={onCancel} />
      <div className={k.surface} role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={onKey}>
        <strong id={`${id}-t`}>{title}</strong>
        <p id={`${id}-d`} className={k.muted}>{detail}</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button ref={cancel} className={k.btnGhost} onClick={onCancel}>Huỷ</button>
          <button ref={confirm} className={k.btn} style={{ background: "var(--k-danger)" }} onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </>
  );
}
