<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# tooltip-delay-group — Tooltip đầu tiên chờ một chút, tooltip kế bên hiện ngay
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · nên

> Tooltip của một nhóm nút (thanh công cụ, hàng icon) chỉ chờ ở tooltip đầu tiên; đã có một tooltip mở thì rê sang nút kế bên hiện ngay. Focus bàn phím hiện ngay. Màn cảm ứng có cách khác để xem cùng nội dung.

- **Liên quan:** `tooltip-delay`, `icon-first`, `disabled-explains-why`, `submit-after-required`, `truncate-with-full-text`, `keyboard-reachable`


## Quy tắc
- Tooltip đầu tiên trong một nhóm nút chỉ mở khi con trỏ dừng lại; con trỏ lướt ngang qua thì không mở.
- Đã có một tooltip đang mở (hoặc vừa đóng) mà rê sang nút cùng nhóm: tooltip của nút đó hiện **ngay**, không chờ lại.
- Thời gian chờ, thời gian "vừa đóng" và chuyển động lấy theo hiệu ứng `tooltip-delay`; quy tắc này không đặt số riêng.
- Focus bằng bàn phím: tooltip hiện ngay, không chờ. Esc tắt (theo APG). Rê chuột từ nút sang tooltip thì tooltip không tắt.
- Màn cảm ứng không có rê chuột: nội dung tooltip phải xem được cách khác, như nhãn chữ thật dưới icon hoặc bong bóng mở khi chạm (NN/g gọi là popup tip).
- Không để thông tin cần để làm xong việc chỉ nằm trong tooltip (NN/g).
- Bong bóng giải thích nút đang khoá (`disabled-explains-why`, `submit-after-required`) không chờ: hiện ngay khi rê hay focus.

## Vì sao
Tooltip bật ngay khi con trỏ chạm làm cả thanh công cụ nhấp nháy mỗi lần người dùng lướt qua, còn tooltip nào cũng bắt chờ thì xem lần lượt từng nút rất chậm. APG mô tả tooltip "thường hiện sau một khoảng trễ nhỏ"; khi người dùng đã dừng lại đọc một tooltip, họ đang dò cả nhóm, nên các tooltip kế bên nên hiện ngay. NN/g nhắc tooltip cần hover nên không dùng được trên màn cảm ứng.

## Sai và đúng
**Sai:** Thanh công cụ soạn bài có 4 nút icon: Đậm, Nghiêng, Chèn liên kết, Chèn ảnh. Dừng ở nút Đậm thì tooltip "Đậm (Ctrl B)" hiện. Lướt sang ba nút còn lại: không tooltip nào hiện kịp, phải dừng lại chờ ở từng nút; chỉ nút cuối hiện sau một lúc.
**Đúng:** Cùng thanh công cụ. Tooltip "Đậm (Ctrl B)" vẫn chờ một chút mới hiện. Lướt sang Nghiêng, Chèn liên kết, Chèn ảnh: tooltip mỗi nút hiện ngay khi con trỏ tới.
**Tại sao khác:** Lướt qua không gây nhấp nháy, còn khi người dùng đã bắt đầu dò từng nút thì không phải chờ lại. Thời gian chờ trong demo theo hiệu ứng `tooltip-delay`.

## Ngoại lệ
- Tooltip đứng lẻ, không có nút cùng nhóm bên cạnh: chỉ cần phần chờ ở tooltip đầu.
- Điểm dữ liệu trên biểu đồ: hiện ngay và đi theo con trỏ, không chờ (xem `tooltip-delay`).

## Cách kiểm
- Rê chuột lướt nhanh qua thanh công cụ mà không dừng: không tooltip nào bật lên.
- Dừng ở một nút tới khi tooltip hiện, rồi rê sang nút bên cạnh: tooltip mới hiện ngay.
- Rời thanh công cụ một lúc rồi quay lại: tooltip đầu lại chờ như ban đầu.
- Tab qua từng nút: tooltip hiện ngay ở mỗi nút; Esc tắt.
- Mở trên điện thoại: xem được nhãn của từng nút mà không cần rê chuột.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useRef, useState } from "react";
import { k } from "../demo-kit";

/** Chờ trước tooltip đầu tiên (theo hiệu ứng tooltip-delay, không phải token chuyển động). */
const OPEN_DELAY_MS = 500;
/** Vừa đóng tooltip trong khoảng này mà rê sang nút cùng nhóm thì hiện ngay (theo tooltip-delay). */
const WARM_MS = 300;

const NB = " "; // khoảng trắng không ngắt dòng trong tổ hợp phím (non-breaking-units)
const TOOLS = [
  { key: "bold", icon: <b>B</b>, label: `Đậm (Ctrl${NB}B)` },
  { key: "italic", icon: <i style={{ fontFamily: "Georgia, serif" }}>I</i>, label: `Nghiêng (Ctrl${NB}I)` },
  { key: "link", icon: "🔗", label: `Chèn liên kết (Ctrl${NB}K)` },
  { key: "image", icon: "🖼", label: "Chèn ảnh" },
];

function Toolbar({ grouped }: { grouped: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const openRef = useRef<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const warmUntil = useRef(0);
  openRef.current = open;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const enter = (key: string) => {
    window.clearTimeout(timer.current);
    // Đúng: nhóm đang "ấm" (có tooltip mở hoặc vừa đóng) thì hiện ngay. Sai: lần nào cũng chờ.
    if (grouped && (openRef.current || Date.now() < warmUntil.current)) { setOpen(key); return; }
    timer.current = window.setTimeout(() => setOpen(key), OPEN_DELAY_MS);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    if (openRef.current) warmUntil.current = Date.now() + WARM_MS;
    setOpen(null);
  };

  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>Soạn bài: Ra mắt khoá IELTS</p>
      <div role="group" aria-label="Định dạng" className={k.card}
        style={{ display: "inline-flex", gap: 4, padding: 4, justifySelf: "start" }} onMouseLeave={leave}>
        {TOOLS.map((t) => (
          // Rê/rời đặt trên khung bọc cả nút lẫn tooltip: rê sang tooltip thì nó không tắt (WCAG 1.4.13)
          <span key={t.key} style={{ position: "relative", display: "inline-flex" }}
            onMouseEnter={() => enter(t.key)} onMouseLeave={leave}>
            <button type="button" data-tool={t.key} aria-label={t.label}
              onFocus={() => { window.clearTimeout(timer.current); setOpen(t.key); }} onBlur={leave}
              style={{ width: 40, height: 34, border: 0, borderRadius: 6, background: open === t.key ? "var(--k-soft)" : "transparent", fontSize: 15, cursor: "pointer", color: "var(--k-fg)" }}>
              {t.icon}
            </button>
            {open === t.key && (
              // Tên của nút đã nằm trong aria-label; tooltip chỉ để nhìn nên ẩn khỏi trình đọc màn hình.
              // Khoảng cách tới nút là padding (vẫn thuộc khung bọc), không phải margin, để không có khe làm tooltip tắt.
              <span aria-hidden="true"
                style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", paddingTop: 6, zIndex: 2 }}>
                <span style={{ display: "block", whiteSpace: "nowrap", background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "4px 8px", borderRadius: 6 }}>{t.label}</span>
              </span>
            )}
          </span>
        ))}
      </div>
      <div className={k.card} style={{ marginTop: 30, fontSize: 13, color: "var(--k-muted)", lineHeight: 1.5 }}>
        Khoá IELTS 7.0 khai giảng ngày 05/12, lớp tối thứ 3 và thứ 5…
      </div>
    </div>
  );
}

/** Sai: tooltip nào cũng chờ — lướt dọc thanh công cụ không thấy nhãn nào. */
export function Wrong() {
  return <Toolbar grouped={false} />;
}

/** Đúng: chỉ tooltip đầu chờ; đã mở một cái thì rê sang nút kế bên hiện ngay. */
export function Right() {
  return <Toolbar grouped />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WAI-ARIA APG — Tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) · [NN/g — Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/)
