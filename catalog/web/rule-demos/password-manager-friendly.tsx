import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { k } from "../demos/_kit";

const SAVED = { email: "lan@beecenter.vn", password: "bee-center-2026" };

/**
 * Nút gửi theo submit-after-required: luôn hiện, khoá bằng aria-disabled khi còn ô trống.
 * Rê chuột hoặc focus thì bong bóng "Còn thiếu: …", Esc tắt. Bấm khi khoá: focus ô thiếu đầu tiên.
 */
function SubmitButton({ missing, onBlocked }: { missing: string[]; onBlocked: () => void }) {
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
    <span style={{ position: "relative", display: "flex" }}
      onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
      <button type="submit" className={k.btn} aria-disabled={locked || undefined} aria-describedby={locked ? `${id}-tip` : undefined}
        onClick={(e) => { if (locked) { e.preventDefault(); onBlocked(); } }}
        onFocus={() => { setFocused(true); setDismissed(false); }} onBlur={() => setFocused(false)}
        style={{ width: "100%", padding: "8px 14px", fontSize: 13, ...(locked ? { background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed" } : { background: "var(--k-fg)" }) }}>
        Đăng nhập
      </button>
      {locked && (
        <span role="tooltip" id={`${id}-tip`} style={{ position: "absolute", left: "50%", bottom: "100%", transform: "translateX(-50%)", paddingBottom: 6, visibility: open ? "visible" : "hidden", zIndex: 3 }}>
          <span style={{ display: "block", background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "5px 10px", borderRadius: 6, whiteSpace: "nowrap" }}>
            Còn thiếu: {missing.join(" và ")}
          </span>
        </span>
      )}
    </span>
  );
}

function Labeled({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gap: 3, position: "relative" }}>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      {children}
    </div>
  );
}

function SignIn({ semantic }: { semantic: boolean }) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [suggest, setSuggest] = useState(false);
  const [done, setDone] = useState(false);
  const [flag, setFlag] = useState(false); // đã bấm nút đang khoá: tô cam ô còn thiếu
  const warm = (empty: boolean) => (flag && empty ? { borderColor: "var(--k-warn)", boxShadow: "0 0 0 3px var(--k-warn-soft)" } : {});
  const missing = [!email.trim() && "Email", !password && "Mật khẩu"].filter(Boolean) as string[];

  // Sai: tên ô vô nghĩa, tắt tự điền. Đúng: name/id cố định + autocomplete đúng.
  const emailAttrs: InputHTMLAttributes<HTMLInputElement> = semantic
    ? { type: "email", name: "email", autoComplete: "username" }
    : { type: "text", name: "f_1", autoComplete: "off" };
  const passAttrs: InputHTMLAttributes<HTMLInputElement> = semantic
    ? { type: "password", name: "password", autoComplete: "current-password" }
    : { type: "password", name: "f_2", autoComplete: "off" };

  const fill = () => { setEmail(SAVED.email); setPassword(SAVED.password); setSuggest(false); };
  const onBlocked = () => { setFlag(true); rootRef.current?.querySelector<HTMLInputElement>(!email.trim() ? "[data-account]" : "[data-secret]")?.focus({ preventScroll: true }); };

  const fields = (
    <>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Đăng nhập Bee Center</p>
      <Labeled id={`${id}-email`} label="Email">
        <input id={`${id}-email`} data-account required className={k.input} placeholder="VD: lan@beecenter.vn" {...emailAttrs}
          value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "6px 10px", ...warm(!email.trim()) }}
          onFocus={() => { if (semantic && !email) setSuggest(true); }} onBlur={() => setSuggest(false)} />
        {suggest && (
          // Mô phỏng khung tự điền của trình duyệt: chỉ có khi ô khai autocomplete đúng
          <div role="listbox" aria-label="Gợi ý tự điền" className={k.panel}
            style={{ position: "absolute", top: "100%", left: 0, right: 0, marginTop: 4, padding: 4, zIndex: 2 }}>
            <button type="button" role="option" aria-selected="false" data-autofill
              onMouseDown={(e) => e.preventDefault()} onClick={fill}
              style={{ all: "unset", boxSizing: "border-box", width: "100%", padding: "6px 8px", borderRadius: 6, cursor: "pointer", display: "grid", fontSize: 13, background: "var(--k-soft)" }}>
              <span>🔑 {SAVED.email}</span>
              <span className={k.muted} style={{ margin: 0 }}>Mật khẩu đã lưu cho beecenter.vn</span>
            </button>
          </div>
        )}
      </Labeled>
      <Labeled id={`${id}-pass`} label="Mật khẩu">
        <input id={`${id}-pass`} data-secret required className={k.input} {...passAttrs}
          value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: "6px 10px", ...warm(!password) }} />
      </Labeled>
      <SubmitButton missing={missing} onBlocked={onBlocked} />
      <p role="status" style={{ margin: 0, minHeight: 17, fontSize: 12, color: "var(--k-ok)" }}>{done ? "✓ Đã đăng nhập" : ""}</p>
    </>
  );

  const style = { padding: 14, display: "grid", gap: 8, alignContent: "start" } as const;
  return (
    <div ref={rootRef}>
      {semantic ? (
        <form noValidate style={style} onSubmit={(e) => { e.preventDefault(); if (!missing.length) setDone(true); }}>{fields}</form>
      ) : (
        // Sai: không có <form>, trình duyệt không biết đây là form đăng nhập
        <div style={style}>{fields}</div>
      )}
    </div>
  );
}

/** Sai: ô tên vô nghĩa, autocomplete="off", không có <form> — trình quản lý mật khẩu không gợi ý gì. */
export function Wrong() {
  return <SignIn semantic={false} />;
}

/** Đúng: <form> + username/current-password — bấm vào ô Email có gợi ý tự điền. */
export function Right() {
  return <SignIn semantic />;
}
