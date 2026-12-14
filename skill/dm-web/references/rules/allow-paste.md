<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# allow-paste — Không chặn dán vào ô nhập
Form · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Không bao giờ chặn dán (paste) vào input hay textarea, kể cả ô mật khẩu, ô nhập lại email và ô mã xác nhận (OTP). Ô mã chia nhiều ô thì dán vào ô đầu điền đủ cả dãy.

- **Liên quan:** `password-manager-friendly`, `right-input-type`, `char-limit-counter`, `keep-input-on-error`, `example-placeholder`


- **Nằm trong quy tắc gộp:** `paste-and-autofill`

## Quy tắc
- Không chặn sự kiện dán: không `onPaste={e => e.preventDefault()}`, không xoá giá trị vừa dán, không hiện "Vui lòng tự gõ".
- Áp cho mọi ô, nhất là ô mật khẩu, ô mã xác nhận (OTP, mã 2 lớp) và ô "Nhập lại email".
- Ô mã xác nhận chia thành nhiều ô một chữ số: dán cả dãy vào ô đầu thì điền đủ các ô, không chỉ giữ chữ số đầu.
- Chữ dán vào có khoảng trắng thừa ở đầu, cuối (hay gặp khi chép từ tin nhắn): tự cắt đi trước khi kiểm, không báo lỗi vì nó.
- Ô có giới hạn ký tự: dán quá giới hạn vẫn giữ đủ chữ, theo `char-limit-counter`.

## Vì sao
Chặn dán bắt người dùng chép tay từng ký tự, nên gõ sai nhiều hơn và trình quản lý mật khẩu không dùng được. WCAG 2.2 tiêu chí 3.3.8 (mức AA) coi việc chặn dán vào ô đăng nhập là trượt chuẩn, vì nó buộc người dùng ghi nhớ hoặc chép tay. Trang đó cũng nói rõ: với mã xác nhận, người dùng phải dán được mã.

## Sai và đúng
**Sai:** Màn "Xác nhận số điện thoại", tin nhắn "Bee Center: mã xác nhận của bạn là 482913" hiện ở trên. Bấm "Dán mã" thì ô vẫn trống, dưới ô hiện lỗi đỏ "Không được dán. Vui lòng tự gõ mã".
**Đúng:** Cùng màn đó. Bấm "Dán mã" thì ô nhận ngay 482913 và dòng "✓ Đã xác nhận số điện thoại" hiện ra.
**Tại sao khác:** Người dùng chép mã một lần là xong, không phải nhớ 6 chữ số rồi gõ lại. Nút "Dán mã" trong demo chỉ mô phỏng thao tác dán của điện thoại; dán thật bằng Ctrl/⌘ V cũng cho đúng kết quả đó.

## Ngoại lệ
- Không có ngoại lệ cho ô mật khẩu hay mã xác nhận.
- Ô nhập lại để xác nhận ("Gõ tên dự án để xoá") vẫn cho dán; muốn người dùng dừng lại suy nghĩ thì dùng dialog xác nhận theo `confirm-delete-and-edit`, không chặn dán.

## Cách kiểm
- Tìm trong code `onPaste`, `paste` và `preventDefault`: không chỗ nào chặn dán.
- Chép một mật khẩu rồi dán vào ô mật khẩu: giá trị vào đủ.
- Chép "482913" kèm dấu cách ở đầu rồi dán vào ô mã: ô nhận 482913, không báo lỗi.
- Ô mã chia 6 ô: dán cả dãy vào ô đầu, cả 6 ô được điền.
- Dùng trình quản lý mật khẩu điền form đăng nhập: không có ô nào bị xoá hay chặn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ClipboardEvent } from "react";
import { k } from "../demo-kit";

const CODE = "482913";

/**
 * Màn nhập mã xác nhận. Nút "Dán mã" mô phỏng gợi ý dán của bàn phím điện thoại;
 * nó đi qua đúng hàm xử lý dán của ô, nên dán thật (Ctrl/⌘ V) cho cùng kết quả.
 */
function OtpScreen({ blockPaste }: { blockPaste: boolean }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [blocked, setBlocked] = useState(false);

  const accept = (text: string) => {
    if (blockPaste) { setBlocked(true); return; }
    setBlocked(false);
    setValue(text.replace(/\D/g, "").slice(0, 6));
  };
  // Sai: chặn sự kiện dán. Đúng: không bắt sự kiện dán; onChange lọc chữ số và cắt khoảng trắng.
  const onPaste = blockPaste ? (e: ClipboardEvent<HTMLInputElement>) => { e.preventDefault(); setBlocked(true); } : undefined;
  const done = value.length === 6;

  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <div className={k.card} style={{ padding: "8px 12px", display: "flex", gap: 10, alignItems: "center" }}>
        <span aria-hidden="true" style={{ width: 26, height: 26, borderRadius: 6, background: "var(--k-ok)", color: "#fff", display: "grid", placeItems: "center", fontSize: 13 }}>✉</span>
        <span style={{ fontSize: 12, lineHeight: 1.35 }}>
          <b>Tin nhắn</b> · Bee Center: mã xác nhận của bạn là <b>{CODE}</b>
        </span>
      </div>

      <div style={{ display: "grid", gap: 4 }}>
        <label htmlFor={`${id}-otp`} style={{ fontSize: 13, fontWeight: 600 }}>Mã xác nhận</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input id={`${id}-otp`} name="otp" className={k.input} inputMode="numeric" autoComplete="one-time-code"
            aria-describedby={`${id}-hint`} aria-invalid={blocked || undefined}
            value={value} onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 6))} onPaste={onPaste}
            style={{ letterSpacing: 4, fontWeight: 600, ...(blocked ? { borderColor: "var(--k-danger)" } : {}) }} />
          <button type="button" data-paste className={k.btnGhost} onClick={() => accept(CODE)}
            style={{ whiteSpace: "nowrap", padding: "6px 12px", fontSize: 13 }}>
            📋 Dán mã
          </button>
        </div>
        <p id={`${id}-hint`} className={k.muted} style={{ margin: 0 }}>Mã gồm 6 chữ số, gửi tới 0912 345 678.</p>
      </div>

      <div style={{ minHeight: 22 }}>
        {blocked && (
          <p role="alert" style={{ margin: 0, color: "var(--k-danger)", fontSize: 13 }}>⚠ Không được dán. Vui lòng tự gõ mã.</p>
        )}
        {done && (
          <p role="status" style={{ margin: 0, color: "var(--k-ok)", fontSize: 13, fontWeight: 600 }}>✓ Đã xác nhận số điện thoại</p>
        )}
      </div>
    </div>
  );
}

/** Sai: ô mã chặn dán, bắt người dùng tự gõ lại 6 chữ số. */
export function Wrong() {
  return <OtpScreen blockPaste />;
}

/** Đúng: ô mã nhận chữ dán vào, lọc lấy chữ số. */
export function Right() {
  return <OtpScreen blockPaste={false} />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WCAG 2.2 Understanding 3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)
