<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# choice-label-hit-area — Bấm vào chữ của checkbox, radio cũng chọn được
Form · Hướng dẫn sử dụng (usage guideline) · nên

> Checkbox và radio có <label> gắn với ô, và nhãn cùng ô là một vùng bấm liền: bấm vào chữ, vào ô hay khoảng giữa đều đổi lựa chọn. Không đặt link hay nút bên trong nhãn.

- **Liên quan:** `touch-target-size`, `keyboard-reachable`, `visible-focus`, `aligned-form-grid`


## Quy tắc
- Mỗi checkbox, radio có `<label>`: bọc cả ô lẫn chữ, hoặc `<label for>` trỏ tới `id` của ô.
- Cả hàng (ô, khoảng cách, chữ) là một vùng bấm liền, không có khe chết giữa ô và chữ. Đặt `padding` trên `<label>`, không đặt `margin` giữa ô và chữ.
- Con trỏ trên cả hàng là `pointer`, để người dùng biết bấm vào chữ được.
- Không đặt link hay nút bên trong `<label>`: MDN ghi việc đó làm khó bấm vào ô. Link "Xem điều khoản" đặt ngoài nhãn, cạnh hoặc dưới hàng.
- Ô tự vẽ (ẩn ô gốc, vẽ ô riêng) vẫn giữ `<input type="checkbox">` thật bên trong nhãn, để bàn phím và trình đọc màn hình dùng được.
- Cỡ vùng bấm tối thiểu theo `touch-target-size`; nhãn bấm được là cách dễ nhất để đạt cỡ đó mà không phóng to ô.

## Vì sao
Ô vuông 16 px rất khó trúng, nhất là trên điện thoại, còn dòng chữ bên cạnh thì to và là chỗ mắt người dùng đang nhìn. MDN ghi rằng bấm hay chạm vào nhãn sẽ chuyển tới ô gắn với nó, và vùng bấm rộng hơn này giúp mọi người, kể cả người dùng màn cảm ứng. Gắn nhãn đúng cũng cho trình đọc màn hình đọc tên của ô.

## Sai và đúng
**Sai:** Phần "Tuỳ chọn đăng bài" có ba ô: Ghim bài lên đầu trang, Cho phép bình luận, Gửi thông báo cho học viên. Chữ là `<span>` đứng cạnh ô. Bấm vào chữ "Ghim bài lên đầu trang" hay "Cho phép bình luận": không có gì đổi, phải nhắm đúng ô vuông nhỏ. Viền chấm cho thấy vùng bấm chỉ bằng cái ô.
**Đúng:** Cùng ba dòng, mỗi dòng là một `<label>` bọc ô và chữ. Bấm vào chữ "Ghim bài lên đầu trang" thì ô được tick; bấm "Cho phép bình luận" thì ô bỏ tick. Viền chấm phủ cả hàng.
**Tại sao khác:** Người dùng bấm vào chỗ họ đang đọc và luôn trúng. Viền chấm chỉ để minh hoạ vùng bấm, giao diện thật không có.

## Ngoại lệ
- Checkbox trong ô bảng để chọn dòng: nhãn có thể ẩn (`aria-label` hoặc chữ chỉ cho trình đọc màn hình), nhưng vùng bấm nới ra cả ô bảng theo `touch-target-size`.
- Hàng có thêm nút riêng (sửa, xoá): nút đứng ngoài nhãn, vùng bấm của nhãn dừng trước nút.

## Cách kiểm
- Bấm vào chữ của từng checkbox, radio: lựa chọn đổi theo.
- Bấm vào khoảng trống giữa ô và chữ: lựa chọn cũng đổi.
- Rê chuột dọc cả hàng: con trỏ là bàn tay ở mọi điểm.
- Tab tới ô rồi nhấn Space: ô đổi; trình đọc màn hình đọc đúng chữ của nhãn.
- Tìm `<a>` hay `<button>` nằm trong `<label>`: phải không có.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState } from "react";
import { k } from "../demo-kit";

type Key = "pin" | "comments" | "notify";
const OPTIONS: { key: Key; text: string }[] = [
  { key: "pin", text: "Ghim bài lên đầu trang" },
  { key: "comments", text: "Cho phép bình luận" },
  { key: "notify", text: "Gửi thông báo cho học viên" },
];

/** Viền chấm minh hoạ vùng bấm (chỉ để xem, giao diện thật không có). */
const hitOutline = { outline: "1.5px dashed var(--k-accent)", outlineOffset: 2, borderRadius: 4 } as const;

function Options({ labelled }: { labelled: boolean }) {
  const id = useId();
  const [on, setOn] = useState<Record<Key, boolean>>({ pin: false, comments: true, notify: false });
  const toggle = (key: Key) => setOn((s) => ({ ...s, [key]: !s[key] }));
  return (
    <fieldset style={{ border: 0, margin: 0, padding: 16, display: "grid", gap: 6 }}>
      <legend style={{ padding: 0, marginBottom: 8, fontSize: 14, fontWeight: 700 }}>Tuỳ chọn đăng bài</legend>
      {OPTIONS.map((o) =>
        labelled ? (
          // Đúng: <label> bọc ô và chữ — cả hàng là một vùng bấm
          <label key={o.key} data-label={o.key}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", cursor: "pointer", fontSize: 14, background: "var(--k-bg)", ...hitOutline }}>
            <input type="checkbox" checked={on[o.key]} onChange={() => toggle(o.key)} style={{ width: 16, height: 16, margin: 0 }} />
            {o.text}
          </label>
        ) : (
          // Sai: chữ là <span> rời — chỉ ô vuông nhận cú bấm
          <div key={o.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", fontSize: 14, background: "var(--k-bg)", borderRadius: 4 }}>
            <input id={`${id}-${o.key}`} type="checkbox" aria-label={o.text} checked={on[o.key]} onChange={() => toggle(o.key)}
              style={{ width: 16, height: 16, margin: 0, cursor: "pointer", ...hitOutline }} />
            <span data-label={o.key}>{o.text}</span>
          </div>
        ),
      )}
      <p className={k.muted} style={{ margin: "4px 0 0" }}>Viền chấm: vùng nhận cú bấm</p>
    </fieldset>
  );
}

/** Sai: chữ không gắn với ô — bấm vào chữ không đổi gì. */
export function Wrong() {
  return <Options labelled={false} />;
}

/** Đúng: <label> bọc ô và chữ — bấm vào đâu trên hàng cũng đổi lựa chọn. */
export function Right() {
  return <Options labelled />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — <label>: the Label element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label)
