<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# password-manager-friendly — Form đăng nhập, đăng ký để trình quản lý mật khẩu điền được
Form · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Form đăng nhập, đăng ký, đổi mật khẩu là <form> thật có nút gửi. Ô tài khoản autocomplete="username", ô mật khẩu "current-password" hoặc "new-password", name/id cố định. Không tắt tự điền, không chặn trình quản lý mật khẩu.

- **Liên quan:** `allow-paste`, `right-input-type`, `no-spellcheck-codes`, `submit-after-required`, `keep-input-on-error`


- **Nằm trong quy tắc gộp:** `paste-and-autofill`

## Quy tắc
- Đặt các ô trong một `<form>` thật có `<button type="submit">`. MDN ghi trình duyệt có thể chỉ tự điền ô có `name`/`id`, nằm trong `<form>` có nút gửi.
- Ô tài khoản (email hay tên đăng nhập): `autocomplete="username"`. Trên form đăng nhập, đăng ký, giá trị này thay cho `autocomplete="email"` của `right-input-type`; ô vẫn `type="email"`.
- Ô mật khẩu khi đăng nhập: `autocomplete="current-password"`. Ô mật khẩu mới và ô nhập lại mật khẩu mới (đăng ký, đổi mật khẩu): `autocomplete="new-password"`.
- `name` và `id` cố định, không sinh ngẫu nhiên mỗi lần tải trang; form đăng nhập và form đăng ký dùng `id` khác nhau (theo web.dev).
- Không đặt `autocomplete="off"` trên ô tài khoản hay mật khẩu, không xoá giá trị trình duyệt vừa điền, không đổi tên ô để né tự điền.
- Đăng nhập hai bước (email trước, mật khẩu sau): giữ chung một `<form>`, chỉ ẩn hiện từng ô, để trình quản lý mật khẩu vẫn thấy cặp tài khoản và mật khẩu.
- Ô mã xác nhận theo `right-input-type` (`one-time-code`) và luôn dán được theo `allow-paste`.

## Vì sao
Trình quản lý mật khẩu chỉ điền và lưu được khi nhận ra ô nào là tài khoản, ô nào là mật khẩu; nhận sai thì người dùng phải nhớ và gõ tay mật khẩu dài. WCAG 2.2 tiêu chí 3.3.8 (mức AA) ghi rõ: chặn trình duyệt và trình quản lý mật khẩu điền vào ô đăng nhập là trượt chuẩn. `new-password` còn giúp trình duyệt không điền nhầm mật khẩu cũ và gợi ý mật khẩu mạnh (MDN).

## Sai và đúng
**Sai:** Form "Đăng nhập Bee Center" có ô Email `type="text" name="f_1" autocomplete="off"` và ô Mật khẩu `name="f_2"`, không nằm trong `<form>`. Bấm vào ô Email: không có gợi ý nào hiện ra, phải tự gõ cả hai ô.
**Đúng:** Cùng form, đặt trong `<form>`: ô Email `autocomplete="username"`, ô Mật khẩu `autocomplete="current-password"`. Bấm vào ô Email: hiện gợi ý "🔑 lan@beecenter.vn"; chọn gợi ý thì cả hai ô được điền và nút "Đăng nhập" mở khoá.
**Tại sao khác:** Một lần chạm thay cho gõ email và mật khẩu dài. Khung gợi ý trong demo mô phỏng khung tự điền của trình duyệt; nó chỉ hiện được khi ô khai đúng như bản Đúng.

## Ngoại lệ
- Màn quản trị đặt mật khẩu cho người khác: dùng `new-password`, không dùng `current-password`.

## Cách kiểm
- Mở form đăng nhập trên trình duyệt đã lưu mật khẩu cho trang: bấm vào ô tài khoản thì có gợi ý tự điền.
- Đăng nhập thử bằng tài khoản mới: trình duyệt hỏi lưu mật khẩu.
- Mở form đăng ký hoặc đổi mật khẩu: trình duyệt gợi ý mật khẩu mạnh, không điền mật khẩu cũ.
- Xem mã: mỗi ô có `name`/`id` cố định và đúng giá trị `autocomplete`; không có `autocomplete="off"` trên ô đăng nhập.
- Tải lại trang hai lần: `name`, `id` của các ô không đổi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WCAG 2.2 Understanding 3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) · [web.dev — Sign-in form best practices](https://web.dev/articles/sign-in-form-best-practices) · [MDN — HTML attribute: autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)
