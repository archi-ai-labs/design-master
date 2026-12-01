import { useEffect, useRef, useState } from "react";
import { k } from "../demos/_kit";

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
