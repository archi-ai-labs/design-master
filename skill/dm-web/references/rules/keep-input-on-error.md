<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# keep-input-on-error — Báo lỗi không xoá dữ liệu đã nhập
Form · Mẫu giải pháp UX (pattern) · bắt buộc

> Khi gửi form bị lỗi (lỗi kiểm tra hay lỗi máy chủ), giữ nguyên mọi giá trị người dùng đã nhập, cả ô đúng lẫn ô sai. Báo lỗi cạnh ô sai và đưa focus tới đó. Không reset form, không tải lại trang trắng, không để dòng lỗi đẩy nút đi.

- **Liên quan:** `helpful-error-messages`, `validate-on-blur`, `submit-after-required`, `error-state-retry`


- **Nằm trong quy tắc gộp:** `form-errors`

## Quy tắc
- Gửi lỗi thì form hiện lại **đúng như lúc bấm gửi**: mọi ô giữ giá trị, kể cả ô bị lỗi (để người dùng thấy mình đã gõ gì).
- Lỗi nằm cạnh ô sai (`helpful-error-messages`); focus chuyển tới ô sai đầu tiên.
- **Bố cục không nhảy khi báo lỗi:** dòng lỗi hiện vào chỗ đã giữ sẵn (dòng gợi ý dưới ô, lỗi thay chỗ gợi ý), không chèn thêm dòng đẩy nút gửi và các ô bên dưới đi. Câu lỗi ngắn, vừa một dòng.
- Form gửi bằng điều hướng (server action, POST truyền thống): server trả lại giá trị đã nhập để điền lại, không trả form trống.
- Máy chủ lỗi hay mất mạng khi gửi: giữ form và dữ liệu trên màn hình, báo lỗi kèm nút gửi lại. Không chuyển sang trang lỗi làm mất form.
- Form dài hoặc nhiều bước: lưu nháp tạm (trên máy hoặc máy chủ) để tải lại trang không mất dữ liệu.

## Vì sao
Xoá dữ liệu đã nhập chỉ vì một ô sai bắt người dùng làm lại cả form cho một lỗi chỉ cần sửa một chỗ. NN/g khuyên cho người dùng sửa lỗi bằng cách chỉnh lại thao tác ban đầu thay vì làm lại từ đầu. GOV.UK ghi rõ không xoá các ô khi báo lỗi, giữ cả câu trả lời đúng lẫn sai.

## Sai và đúng
**Sai:** Form "Lên lịch bài" đã điền Tiêu đề, Nội dung và Ngày đăng "31/11/2026". Bấm "Lên lịch": máy báo lỗi ngày và xoá trắng cả ba ô, nút gửi khoá lại, phải gõ lại từ đầu.
**Đúng:** Cùng form, cùng lỗi. Ba ô vẫn giữ nguyên chữ, lỗi "Tháng 11 chỉ có 30 ngày" thay chỗ dòng gợi ý dưới ô Ngày đăng nên nút "Lên lịch" đứng yên, focus nhảy vào ô đó. Chỉ cần sửa một số.
**Tại sao khác:** Chi phí của một lỗi nhỏ chỉ là sửa đúng chỗ sai. Bản sai biến một chữ số gõ nhầm thành việc làm lại cả form.

## Ngoại lệ
- Mật khẩu và mã bảo mật thẻ có thể bị xoá vì lý do bảo mật. Khi đó nói rõ trong câu lỗi: "Nhập lại mật khẩu".
- Người dùng chủ động bấm "Xoá hết" / "Làm lại": xoá theo ý họ.

## Cách kiểm
- Điền đủ form, cố ý làm sai một ô, gửi: mọi ô còn nguyên giá trị, focus ở ô sai.
- Cùng lúc đó nhìn nút gửi và các ô bên dưới ô sai: không xê dịch khi dòng lỗi hiện ra.
- Tắt mạng (DevTools → Offline), gửi form: dữ liệu vẫn trên màn hình, có cách gửi lại.
- Với form gửi qua server: tắt JavaScript, gửi sai một ô, trang trả về vẫn điền sẵn giá trị.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const FIELDS = [
  { name: "title", label: "Tiêu đề bài", ph: "VD: Ra mắt khoá IELTS" },
  { name: "content", label: "Nội dung", ph: "VD: Lớp mới khai giảng tháng 12" },
  { name: "publish-date", label: "Ngày đăng", ph: "VD: 30/11/2026" },
] as const;
type Name = (typeof FIELDS)[number]["name"];
const FILLED: Record<Name, string> = { "title": "Ra mắt khoá IELTS", "content": "Lớp mới khai giảng tháng 12", "publish-date": "31/11/2026" };
const EMPTY: Record<Name, string> = { "title": "", "content": "", "publish-date": "" };

/**
 * Nút gửi chính theo submit-after-required: luôn hiện, khoá bằng aria-disabled khi còn ô bắt buộc trống.
 * Rê chuột hoặc focus thì bong bóng "Còn thiếu: …" hiện (aria-describedby), Esc tắt. Bấm khi khoá thì gọi onBlocked.
 */
function SubmitButton({ label, missing, onBlocked, size }: { label: string; missing: string[]; onBlocked: () => void; size: CSSProperties }) {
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
        style={{ ...size, ...(locked ? { background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed" } : { background: "var(--k-fg)" }),
          outline: focused ? "2px solid var(--k-accent)" : "none", outlineOffset: 2 }}>
        {label}
      </button>
      {locked && (
        <span role="tooltip" id={`${id}-tip`} style={{ position: "absolute", right: 0, bottom: "100%", paddingBottom: 8, visibility: open ? "visible" : "hidden" }}>
          <span style={{ display: "block", background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.35, padding: "6px 10px", borderRadius: 6, whiteSpace: "nowrap" }}>
            Còn thiếu: {missing.join(", ")}
          </span>
          <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
        </span>
      )}
    </span>
  );
}

/** Form "Lên lịch bài"; onSubmit quyết định giữ hay xoá dữ liệu khi máy báo ngày sai. */
function ScheduleForm({ keep }: { keep: boolean }) {
  const id = useId();
  const [v, setV] = useState(FILLED);
  const [err, setErr] = useState(false);
  const [flag, setFlag] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const missingF = FIELDS.filter((f) => !v[f.name].trim());
  useEffect(() => { if (err && keep) dateRef.current?.focus({ preventScroll: true }); }, [err, keep]);

  return (
    <form ref={formRef} noValidate style={{ padding: 10, display: "grid", gap: 3, alignContent: "start" }}
      onSubmit={(e) => { e.preventDefault(); setErr(true); if (!keep) setV(EMPTY); }}>
      {FIELDS.map((f) => {
        const isDate = f.name === "publish-date";
        const bad = isDate && err;
        const pending = flag && !v[f.name].trim();
        return (
          <div key={f.name} style={{ display: "grid", gap: 2 }}>
            <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>
              {f.label}<span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>
            </label>
            <input id={`${id}-${f.name}`} ref={isDate ? dateRef : undefined} name={f.name} required className={k.input} placeholder={f.ph}
              value={v[f.name]} onChange={(e) => setV((s) => ({ ...s, [f.name]: e.target.value }))}
              aria-invalid={bad || undefined} aria-describedby={isDate ? `${id}-hint` : undefined}
              style={{ padding: "5px 10px", ...(bad ? { borderColor: RED, boxShadow: `inset 0 0 0 1px ${RED}` } : pending ? { borderColor: "var(--k-warn)", boxShadow: "0 0 0 3px var(--k-warn-soft)" } : {}) }} />
            {isDate && (
              /* Dòng dưới ô ngày luôn chiếm sẵn một dòng: gợi ý lúc bình thường, lỗi thay chỗ gợi ý. Nút bên dưới không bị đẩy. */
              <p id={`${id}-hint`} style={{ margin: 0, minHeight: 17, fontSize: 12, lineHeight: "17px", display: "flex", gap: 6, color: bad ? RED : "var(--k-muted)" }}>
                {bad
                  ? <><span aria-hidden="true">⚠</span><span><span style={hidden}>Lỗi: </span>Tháng 11 chỉ có 30 ngày. VD: 30/11/2026</span></>
                  : <span>Ngày có thật, dạng ngày/tháng/năm</span>}
              </p>
            )}
          </div>
        );
      })}
      <div style={{ minHeight: 32, display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 3 }}>
        <SubmitButton label="Lên lịch" missing={missingF.map((f) => f.label)} size={{ padding: "7px 14px" }}
          onBlocked={() => { setFlag(true); formRef.current?.querySelector<HTMLInputElement>(`[name="${missingF[0].name}"]`)?.focus({ preventScroll: true }); }} />
      </div>
    </form>
  );
}

/** Sai: máy báo lỗi ngày rồi reset cả form — phải gõ lại từ đầu. (Bố cục vẫn đứng yên: chỗ dòng lỗi giữ sẵn ở form chung.) */
export function Wrong() {
  return <ScheduleForm keep={false} />;
}

/** Đúng: giữ nguyên mọi giá trị, lỗi thay chỗ dòng gợi ý dưới ô ngày (nút không nhảy), focus chuyển vào ô ngày. */
export function Right() {
  return <ScheduleForm keep />;
}
```

Nguồn: [NN/g — Error-Message Guidelines: preserve the user's input](https://www.nngroup.com/articles/error-message-guidelines/) · [GOV.UK Design System — Error message](https://design-system.service.gov.uk/components/error-message/) · [GOV.UK Design System — Problem with the service pages](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/)
