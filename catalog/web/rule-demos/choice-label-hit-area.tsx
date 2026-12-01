import { useId, useState } from "react";
import { k } from "../demos/_kit";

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
