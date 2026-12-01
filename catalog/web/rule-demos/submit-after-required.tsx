import { useEffect, useId, useRef, useState } from "react";
import { k } from "../demos/_kit";

const FIELDS = [
  { name: "tieu-de", label: "Tiêu đề bài", ph: "VD: Ra mắt khoá IELTS", required: true },
  { name: "ngay-dang", label: "Ngày đăng", ph: "VD: 05/12/2026", required: true },
  { name: "ghi-chu", label: "Ghi chú", ph: "VD: Đăng kèm video ngắn", required: false },
] as const;
type Name = (typeof FIELDS)[number]["name"];

function useForm() {
  const [v, setV] = useState<Record<Name, string>>({ "tieu-de": "", "ngay-dang": "", "ghi-chu": "" });
  const missing = FIELDS.filter((f) => f.required && !v[f.name].trim());
  return { v, set: (n: Name, x: string) => setV((s) => ({ ...s, [n]: x })), missing };
}

/** `flag`: các ô bắt buộc còn trống viền cam (chờ điền, không phải lỗi). Điền xong ô nào thì ô đó hết cam. */
function Fields({ v, set, flag = false }: { v: Record<Name, string>; set: (n: Name, x: string) => void; flag?: boolean }) {
  const id = useId();
  return (
    <>
      <strong style={{ fontSize: 14 }}>Tạo bài</strong>
      {FIELDS.map((f) => {
        const warn = flag && f.required && !v[f.name].trim();
        return (
          <div key={f.name} style={{ display: "grid", gap: 3 }}>
            <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>
              {f.label}
              {f.required && <span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>}
            </label>
            <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={f.ph} required={f.required}
              value={v[f.name]} onChange={(e) => set(f.name, e.target.value)}
              style={{ padding: "6px 10px", ...(warn ? { borderColor: "var(--k-warn)", boxShadow: "0 0 0 3px var(--k-warn-soft)" } : {}) }} />
          </div>
        );
      })}
    </>
  );
}

const formStyle = { padding: 10, display: "grid", gap: 4 } as const;
const slotStyle = { minHeight: 32, display: "flex", alignItems: "center", justifyContent: "flex-end" } as const;
const submitStyle = { background: "var(--k-fg)" } as const;
/** Trông khoá rõ ràng: nền xám, chữ vẫn đạt tương phản AA, con trỏ "cấm". */
const lockedStyle = { background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed" } as const;

/** Sai: nút xám dùng `disabled` thật — rê vào không nói gì, Tab bỏ qua nó, bấm không phản hồi. */
export function Wrong() {
  const f = useForm();
  const locked = f.missing.length > 0;
  return (
    <form style={formStyle} onSubmit={(e) => e.preventDefault()}>
      <Fields v={f.v} set={f.set} />
      <div style={slotStyle}>
        <button type="submit" disabled={locked} className={k.btn} style={locked ? lockedStyle : submitStyle}>＋ Tạo bài</button>
      </div>
    </form>
  );
}

/**
 * Đúng: nút luôn hiện, khoá bằng aria-disabled (vẫn nhận focus). Rê chuột hoặc Tab tới nút thì bong bóng
 * "Còn thiếu: …" hiện, nối bằng aria-describedby, Esc tắt. Bấm khi đang khoá: không gửi, focus tới ô thiếu đầu tiên,
 * các ô thiếu viền cam. Điền đủ thì nút mở khoá, bong bóng biến mất.
 */
export function Right() {
  const f = useForm();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [flag, setFlag] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const locked = f.missing.length > 0;
  const open = locked && (hover || focused) && !dismissed;

  // WCAG 1.4.13: Esc tắt bong bóng mà không cần dời chuột hay focus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const blocked = () => {
    setFlag(true);
    formRef.current?.querySelector<HTMLInputElement>(`[name="${f.missing[0].name}"]`)?.focus({ preventScroll: true });
  };

  return (
    // Enter trong ô cũng gửi form: chặn ở onSubmit, không chỉ ở nút.
    <form ref={formRef} style={formStyle} onSubmit={(e) => { e.preventDefault(); if (locked) blocked(); }}>
      <Fields v={f.v} set={f.set} flag={flag} />
      <div style={slotStyle}>
        {/* Rê vào nút hoặc bong bóng đều giữ bong bóng mở (không có khe hở giữa hai phần). */}
        <span style={{ position: "relative", display: "inline-flex" }}
          onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
          <button type="submit" className={k.btn} aria-disabled={locked || undefined} aria-describedby={locked ? `${id}-tip` : undefined}
            onClick={(e) => { if (locked) { e.preventDefault(); blocked(); } }}
            onFocus={() => { setFocused(true); setDismissed(false); }} onBlur={() => setFocused(false)}
            style={{ ...(locked ? lockedStyle : submitStyle), outline: focused ? "2px solid var(--k-accent)" : "none", outlineOffset: 2 }}>
            ＋ Tạo bài
          </button>
          {locked && (
            <span role="tooltip" id={`${id}-tip`} style={{ position: "absolute", right: 0, bottom: "100%", paddingBottom: 8, visibility: open ? "visible" : "hidden" }}>
              <span style={{ display: "block", background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.35, padding: "6px 10px", borderRadius: 6, whiteSpace: "nowrap", boxShadow: "0 4px 12px rgb(16 24 40 / .18)" }}>
                Còn thiếu: {f.missing.map((m) => m.label).join(" và ")}
              </span>
              <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
            </span>
          )}
        </span>
      </div>
    </form>
  );
}
