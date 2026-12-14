<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# right-input-type — Ô nhập khai đúng type, inputmode, autocomplete
Form · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Ô nhập thông tin của người dùng khai autocomplete đúng mục đích (WCAG 1.3.5) và type/inputmode đúng loại: email, tel, số. Số tiền, số lượng dùng inputmode="numeric", không dùng type="number".

- **Liên quan:** `validate-on-blur`, `vi-number-date-format`, `aligned-form-grid`, `example-placeholder`


- **Nằm trong quy tắc gộp:** `input-types`

## Quy tắc
- **Họ tên:** `autocomplete="name"`.
- **Email:** `type="email" autocomplete="email"`.
- **Số điện thoại:** `type="tel" autocomplete="tel"`.
- **Mã xác nhận qua SMS:** `inputmode="numeric" autocomplete="one-time-code"`.
- **Số tiền, số lượng (số nguyên):** `type="text" inputmode="numeric"`.
- **Số có phần thập phân:** `type="text" inputmode="decimal"`.
- **Địa chỉ, tên công ty:** `autocomplete="street-address"`, `autocomplete="organization"`.

- Không dùng `type="number"` cho tiền, số lượng, số điện thoại: theo GOV.UK, người dùng dễ vô tình tăng giảm số khi đang làm việc khác, và ô không báo rõ khi gõ phải ký tự không phải số.
- Tắt kiểm chính tả (`spellcheck="false"`) cho email, mã, tên riêng.
- Ô tiền hiện lại theo kiểu Việt khi rời ô ("2.000.000"), xem `vi-number-date-format`; giá trị gửi đi là số trơn.

## Vì sao
Khai đúng mục đích ô thì trình duyệt tự điền được và điện thoại mở đúng bàn phím, người dùng gõ ít hơn và ít sai hơn. WCAG 1.3.5 (mức AA) yêu cầu mục đích của ô thu thông tin người dùng phải đọc được bằng máy, và `autocomplete` là cách làm được W3C nêu. MDN ghi `inputmode` quyết định bàn phím ảo: `tel` mở bàn phím số có `*` và `#`, `numeric` chỉ có số 0–9.

## Sai và đúng
**Sai:** Form giữ chỗ lớp học: ô Số điện thoại và ô Tiền đặt cọc đều là `type="text"` trơn. Chạm vào ô nào cũng bật bàn phím chữ cái, trình duyệt không gợi ý số điện thoại đã lưu.
**Đúng:** Cùng form. Ô Số điện thoại khai `type="tel" autocomplete="tel"` nên bật bàn phím quay số. Ô Tiền đặt cọc khai `inputmode="numeric"` nên bật bàn phím chỉ có số.
**Tại sao khác:** Người dùng gõ số trên bàn phím số, không phải chuyển bàn phím. Trình duyệt và công cụ hỗ trợ biết ô nào là số điện thoại để điền sẵn.

## Ngoại lệ
- Ô không hỏi thông tin của chính người dùng (tên chiến dịch, ghi chú bài): không bắt buộc `autocomplete` theo 1.3.5, nhưng vẫn nên đặt type/inputmode đúng.
- Số có thể âm: bỏ `inputmode` vì một số bàn phím số không có dấu trừ (theo GOV.UK).
- Ngày tháng và lựa chọn một-trong-nhiều không nằm trong quy tắc này: theo các quy tắc riêng của dự án (`custom-dropdown`).

## Cách kiểm
- Tìm `type="number"`: mỗi chỗ phải có lý do được ghi lại.
- Mỗi ô hỏi tên, email, số điện thoại, địa chỉ có `autocomplete` đúng giá trị trong danh sách trên.
- Mở trên điện thoại thật, chạm từng ô: email có phím `@`, số điện thoại và số tiền ra bàn phím số.
- Thử tự điền của trình duyệt: các ô tên, email, số điện thoại được điền đúng chỗ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type CSSProperties, type InputHTMLAttributes } from "react";
import { k } from "../demo-kit";

type Field = { name: "phone" | "deposit"; label: string; ph: string; attrs: InputHTMLAttributes<HTMLInputElement>; pad: "qwerty" | "tel" | "numeric" };

const QWERTY = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const TEL = ["123", "456", "789", "*0#"];
const NUM = ["123", "456", "789", " 0⌫"];

/** Mô phỏng bàn phím điện thoại bật lên khi chạm vào ô (chỉ để minh hoạ, aria-hidden). */
function Keyboard({ pad }: { pad: Field["pad"] }) {
  const key = { display: "grid", placeItems: "center", height: 18, borderRadius: 4, background: "var(--k-bg)", boxShadow: "0 1px 0 var(--k-line)", fontSize: 12 } as const;
  if (pad === "qwerty") {
    return (
      <div aria-hidden="true" style={{ display: "grid", gap: 3 }}>
        {QWERTY.map((r) => (
          <div key={r} style={{ display: "flex", gap: 3, justifyContent: "center" }}>
            {[...r].map((c) => <span key={c} style={{ ...key, width: 26 }}>{c}</span>)}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3, width: 240, margin: "0 auto" }}>
      {(pad === "tel" ? TEL : NUM).flatMap((r) => [...r]).map((c, i) => <span key={i} style={{ ...key, fontWeight: 600, visibility: c === " " ? "hidden" : undefined }}>{c}</span>)}
    </div>
  );
}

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
            Còn thiếu: {missing.join(" và ")}
          </span>
          <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
        </span>
      )}
    </span>
  );
}

function Form({ fields }: { fields: Field[] }) {
  const id = useId();
  // Giữ ô chạm gần nhất (không xoá khi blur) để minh hoạ bàn phím vẫn hiện trong lúc xem
  const [last, setLast] = useState<Field | null>(null);
  const [v, setV] = useState<Record<Field["name"], string>>({ phone: "", deposit: "" });
  const missingF = fields.filter((f) => !v[f.name].trim());
  const [flag, setFlag] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <form ref={formRef} noValidate style={{ padding: 10, display: "grid", gap: 6, alignContent: "start" }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {fields.map((f) => (
          <div key={f.name} style={{ display: "grid", gap: 3 }}>
            <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>
              {f.label}<span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>
            </label>
            <input id={`${id}-${f.name}`} name={f.name} required className={k.input} placeholder={f.ph} {...f.attrs}
              value={v[f.name]} onChange={(e) => setV((s) => ({ ...s, [f.name]: e.target.value }))}
              onFocus={() => setLast(f)} style={{ padding: "6px 10px", ...(flag && !v[f.name].trim() ? { borderColor: "var(--k-warn)", boxShadow: "0 0 0 3px var(--k-warn-soft)" } : {}) }} />
          </div>
        ))}
      </div>
      <div style={{ minHeight: 20, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        <SubmitButton label="Giữ chỗ" missing={missingF.map((f) => f.label.replace(/ \(.*\)$/, ""))} size={{ padding: "4px 12px", fontSize: 13 }}
          onBlocked={() => { setFlag(true); formRef.current?.querySelector<HTMLInputElement>(`[name="${missingF[0].name}"]`)?.focus({ preventScroll: true }); }} />
      </div>
      <div style={{ background: "#dfe2e8", borderRadius: 10, padding: 6, display: "grid", minHeight: 93, alignContent: "center" }}>
        {last ? (
          <Keyboard pad={last.pad} />
        ) : (
          <span className={k.muted} style={{ textAlign: "center", margin: 0 }}>Chạm vào một ô để xem bàn phím điện thoại bật lên</span>
        )}
      </div>
    </form>
  );
}

/** Sai: cả hai ô là type="text" trơn — bàn phím chữ, không tự điền. */
export function Wrong() {
  return (
    <Form fields={[
      { name: "phone", label: "Số điện thoại", ph: "VD: 0912 345 678", attrs: { type: "text" }, pad: "qwerty" },
      { name: "deposit", label: "Tiền đặt cọc (₫)", ph: "VD: 2.000.000", attrs: { type: "text" }, pad: "qwerty" },
    ]} />
  );
}

/** Đúng: tel + autocomplete="tel" → bàn phím quay số; inputmode="numeric" → bàn phím chỉ có số. */
export function Right() {
  return (
    <Form fields={[
      { name: "phone", label: "Số điện thoại", ph: "VD: 0912 345 678", attrs: { type: "tel", autoComplete: "tel" }, pad: "tel" },
      { name: "deposit", label: "Tiền đặt cọc (₫)", ph: "VD: 2.000.000", attrs: { type: "text", inputMode: "numeric", spellCheck: false }, pad: "numeric" },
    ]} />
  );
}
```

Nguồn: [W3C — Understanding SC 1.3.5 Identify Input Purpose (AA)](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) · [MDN — HTML attribute: autocomplete](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete) · [MDN — inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode) · [GOV.UK Design System — Text input: asking for numbers](https://design-system.service.gov.uk/components/text-input/)
