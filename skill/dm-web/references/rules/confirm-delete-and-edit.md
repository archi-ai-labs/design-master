<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# confirm-delete-and-edit — Hỏi xác nhận khi xoá và khi sửa
Xác nhận xoá & sửa · Mẫu giải pháp UX (pattern) · bắt buộc

> Xoá và lưu thay đổi đều phải qua dialog xác nhận (role=alertdialog) nói rõ cái gì sẽ mất hoặc đổi. Huỷ là focus mặc định. Không dùng confirm() của trình duyệt.

Người dùng: “Khi xoá hay sửa phải hỏi và có confirm”

- **Liên quan:** `delete-on-item`, `red-means-danger`, `modal-scale-fade`, `swipe-actions`, `undo-instead-of-confirm`


- **Nằm trong quy tắc gộp:** `confirm-changes`

## Quy tắc
- **Khi xoá:** mở dialog `role="alertdialog"` (`aria-modal`, giữ focus bên trong) gồm:
  - tên mục sẽ bị xoá;
  - dữ liệu liên kết sẽ ra sao;
  - câu "không hoàn tác được".

  Nút xác nhận màu đỏ, ghi rõ hành động ("Xoá hoá đơn"), không ghi "OK".
- **Khi sửa (lưu thay đổi):** cùng loại dialog, liệt kê các trường đã đổi (cũ → mới). Nút xác nhận màu trung tính. Nếu không có trường nào đổi thì không có gì để lưu: không mở dialog.
- **Cả hai trường hợp:**
  - Huỷ là nút được focus khi mở.
  - Esc đóng dialog.
  - Dùng modal của app, không dùng `confirm()` của trình duyệt, không hỏi inline.

## Vì sao
Xoá và sửa làm mất hoặc đổi dữ liệu. Một cú bấm nhầm không được đủ để gây ra điều đó. Dialog nói rõ hậu quả giúp người dùng dừng lại đúng lúc. Focus mặc định ở Huỷ để người lỡ tay bấm Enter không xác nhận luôn. `confirm()` của trình duyệt không mang tên mục, không mang hậu quả, không theo giao diện sản phẩm, và chặn cả trang.

## Sai và đúng
**Sai:** Bấm ✕ trên dòng là dòng biến mất ngay. Không hỏi, không có cách lấy lại.
**Đúng:** Bấm ✕ mở dialog "Xoá Hoá đơn #1042?" kèm hậu quả "2 thanh toán liên kết sẽ bị gỡ. Không hoàn tác được." Huỷ đang được focus; Xoá màu đỏ.
**Tại sao khác:** Người dùng thấy hậu quả trước khi nó xảy ra, và cách thoát an toàn nhất (Huỷ, Esc, Enter) là mặc định.

## Ngoại lệ
Không cần xác nhận khi:
- **Tạo mới:** nút gửi đã bị khoá tới khi điền đủ, xem `submit-after-required`.
- **Toggle dễ hoàn tác:** đánh dấu xong việc, phần lớn các lần đổi trạng thái.

Đổi trạng thái dễ bấm nhầm và khó quay lại (ví dụ sang "Đã huỷ") vẫn phải hỏi.

Nếu sản phẩm có hoàn tác thật (thùng rác, nút "Hoàn tác" trong vài giây), có thể bỏ dialog xoá. Phải ghi rõ ngoại lệ này trong DESIGN.md của dự án.

## Cách kiểm
- Tìm `confirm(` và `window.confirm`: phải không còn.
- Bấm xoá: phải thấy tên mục và hậu quả, focus nằm ở Huỷ, Esc đóng mà không xoá.
- Sửa một form rồi lưu: dialog liệt kê đúng các trường đã đổi. Không đổi gì: nút lưu không mở dialog.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k, sampleItems } from "../demo-kit";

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
```

Nguồn: [WAI-ARIA APG — Alert and message dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/) · [NN/g — Confirmation Dialogs Can Prevent User Errors](https://www.nngroup.com/articles/confirmation-dialog/)
