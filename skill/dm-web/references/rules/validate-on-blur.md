<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# validate-on-blur — Kiểm định dạng khi rời ô, không báo lỗi khi đang gõ
Form · Mẫu giải pháp UX (pattern) · nên

> Kiểm định dạng một ô khi người dùng rời ô đó, không báo lỗi khi họ đang gõ dở. Lỗi đã hiện thì kiểm lại mỗi lần gõ và tắt ngay khi đúng. Ô bắt buộc còn trống không báo lỗi: nút gửi bị khoá và bong bóng trên nút lo việc đó.

- **Liên quan:** `submit-after-required`, `helpful-error-messages`, `keep-input-on-error`, `right-input-type`, `validation-shake`


- **Nằm trong quy tắc gộp:** `form-errors`

## Quy tắc
- **Khi nào kiểm:** lúc người dùng rời ô (`blur`), với ô đã có giá trị. Trong lúc gõ không hiện lỗi định dạng.
- **Khi đã có lỗi:** kiểm lại mỗi lần gõ, tắt lỗi **ngay** khi giá trị đúng, không chờ rời ô lần nữa.
- **Ô bắt buộc còn trống:** rời ô trống không phải là lỗi, không tô đỏ. Nút gửi đang khoá và bong bóng "Còn thiếu: …" trên nút đã nói còn thiếu gì (`submit-after-required`).
- **Ô có độ dài cố định** (mã xác nhận 6 số, số điện thoại): có thể kiểm ngay khi gõ đủ số ký tự, không cần chờ rời ô.
- Câu lỗi theo `helpful-error-messages`: dưới ô, đỏ + icon, nói sửa thế nào.
- Lỗi chỉ biết sau khi gửi (trùng tên, máy chủ từ chối) vẫn báo sau khi gửi, cạnh ô liên quan.

## Vì sao
Báo lỗi khi người dùng chưa gõ xong là mắng họ vì một việc họ chưa làm xong. Baymard gọi đó là kiểm tra sớm quá mức và khuyên kiểm khi rời ô, rồi tắt lỗi ngay khi đã sửa đúng. NN/g cũng ghi "không kiểm trước khi nhập xong". Kiểm khi rời ô vẫn báo sớm hơn nhiều so với chờ bấm gửi, nên người dùng sửa lúc còn nhớ ô đó.

## Sai và đúng
**Sai:** Gõ chữ đầu tiên vào ô "Email nhận báo cáo" là dòng đỏ "Cần có dạng tên@miền" hiện ngay, đỏ suốt lúc đang gõ.
**Đúng:** Gõ `lan@beecenter` không có gì đỏ. Chuyển sang ô Số điện thoại thì lỗi mới hiện dưới ô email. Quay lại gõ `lan@beecenter.vn`: lỗi tắt ngay khi email đúng, chưa cần rời ô.
**Tại sao khác:** Người dùng chỉ nghe báo lỗi khi họ nghĩ mình đã xong. Khi họ sửa, lỗi biến mất đúng lúc sửa xong, không còn đỏ oan.

## Ngoại lệ
- Ô cần phản hồi liên tục để người dùng chọn giá trị (độ mạnh mật khẩu, tên tài khoản còn trống hay không): hiện gợi ý trung tính khi gõ, không dùng đỏ cho tới khi rời ô.
- Ô có độ dài cố định: kiểm khi đủ ký tự, như ở phần Quy tắc.

## Cách kiểm
- Gõ chậm một email sai vào ô: không có chữ đỏ nào hiện khi đang gõ.
- Nhấn Tab rời ô: lỗi hiện dưới ô.
- Quay lại ô và sửa đúng: lỗi tắt ngay ở phím cuối cùng, trước khi rời ô.
- Tab qua một ô bắt buộc mà không gõ gì: ô không đỏ; rê chuột hoặc Tab tới nút gửi đang khoá thì bong bóng vẫn nêu tên ô đó.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [Baymard — Usability Testing of Inline Form Validation](https://baymard.com/blog/inline-form-validation) · [NN/g — 10 Design Guidelines for Reporting Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
