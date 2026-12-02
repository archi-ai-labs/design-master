import { useEffect, useId, useRef, useState } from "react";
import { k } from "../demos/_kit";

const RED = "var(--k-danger)";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const bad = (v: string) => v.trim() !== "" && !EMAIL.test(v.trim());
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const lab = { fontSize: 13, fontWeight: 600 } as const;

/**
 * Nút gửi chính theo submit-after-required: luôn hiện, khoá bằng aria-disabled khi còn ô bắt buộc trống.
 * Rê chuột hoặc focus thì bong bóng "Còn thiếu: …" hiện (aria-describedby), Esc tắt. Bấm khi khoá thì gọi onBlocked.
 */
function SubmitButton({ label, missing, onBlocked }: { label: string; missing: string[]; onBlocked: () => void }) {
  const id = useId();
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const locked = missing.length > 0;
  const open = locked && (hover || focused) && !dismissed;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDismissed(true); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <span style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
      <button type="submit" className={k.btn} aria-disabled={locked || undefined} aria-describedby={locked ? `${id}-tip` : undefined}
        onClick={(e) => { if (locked) { e.preventDefault(); onBlocked(); } }}
        onFocus={() => { setFocused(true); setDismissed(false); }} onBlur={() => setFocused(false)}
        style={{ padding: "7px 14px", ...(locked ? { background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed" } : { background: "var(--k-fg)" }),
          outline: focused ? "2px solid var(--k-accent)" : "none", outlineOffset: 2 }}>
        {label}
      </button>
      {locked && (
        <span role="tooltip" id={`${id}-tip`} style={{ position: "absolute", right: 0, bottom: "100%", paddingBottom: 8, visibility: open ? "visible" : "hidden" }}>
          <span style={{ display: "block", background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.35, padding: "6px 10px", borderRadius: 6, whiteSpace: "nowrap" }}>
            Còn thiếu: {missing.join(" và ")}
          </span>
          <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
        </span>
      )}
    </span>
  );
}

/** Khung form chung: email bắt buộc, số điện thoại tuỳ chọn; nút "Lưu cài đặt" khoá kèm bong bóng tới khi có email (submit-after-required). */
function Form({ email, onEmail, onEmailBlur, error }: { email: string; onEmail: (v: string) => void; onEmailBlur?: () => void; error: boolean }) {
  const id = useId();
  const emailRef = useRef<HTMLInputElement>(null);
  const [flag, setFlag] = useState(false);
  const pending = flag && !email.trim() && !error; // ô bắt buộc còn trống sau khi bấm nút khoá: viền cam, không phải lỗi
  return (
    <form noValidate style={{ padding: 14, display: "grid", gap: 4, alignContent: "start" }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14, marginBottom: 4 }}>Gửi báo cáo tuần</strong>
      <label htmlFor={`${id}-e`} style={lab}>Email nhận báo cáo<span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span></label>
      <input id={`${id}-e`} ref={emailRef} name="email" type="email" autoComplete="email" required className={k.input} placeholder="VD: lan@beecenter.edu.vn"
        value={email} onChange={(e) => onEmail(e.target.value)} onBlur={onEmailBlur}
        aria-invalid={error || undefined} aria-describedby={error ? `${id}-err` : undefined}
        style={{ padding: "6px 10px", ...(error ? { borderColor: RED, boxShadow: `inset 0 0 0 1px ${RED}` } : pending ? { borderColor: "var(--k-warn)", boxShadow: "0 0 0 3px var(--k-warn-soft)" } : {}) }} />
      <p id={`${id}-err`} style={{ margin: 0, minHeight: 18, color: RED, fontSize: 12, display: "flex", gap: 6 }}>
        {error && <><span aria-hidden="true">⚠</span><span><span style={hidden}>Lỗi: </span>Cần có dạng tên@miền, VD: lan@beecenter.vn</span></>}
      </p>
      <label htmlFor={`${id}-p`} style={lab}>Số điện thoại</label>
      <input id={`${id}-p`} name="phone" type="tel" inputMode="tel" autoComplete="tel" className={k.input} placeholder="VD: 0912 345 678" style={{ padding: "6px 10px" }} />
      <div style={{ minHeight: 34, display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 4 }}>
        <SubmitButton label="Lưu cài đặt" missing={email.trim() ? [] : ["Email nhận báo cáo"]}
          onBlocked={() => { setFlag(true); emailRef.current?.focus({ preventScroll: true }); }} />
      </div>
    </form>
  );
}

/** Sai: kiểm ở mỗi phím gõ — đỏ ngay từ chữ đầu tiên. */
export function Wrong() {
  const [email, setEmail] = useState("");
  return <Form email={email} onEmail={setEmail} error={bad(email)} />;
}

/** Đúng: kiểm khi rời ô (bỏ qua ô trống); lỗi đã hiện thì kiểm lại mỗi phím và tắt ngay khi đúng. */
export function Right() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  return (
    <Form email={email} error={error}
      // Lỗi đã hiện: chỉ tắt khi giá trị đúng (xoá trắng giữa chừng chưa tính là đúng; rời ô trống thì onBlur tắt)
      onEmail={(v) => { setEmail(v); if (error) setError(v.trim() === "" || bad(v)); }}
      onEmailBlur={() => setError(bad(email))} />
  );
}
