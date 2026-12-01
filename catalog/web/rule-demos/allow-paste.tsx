import { useId, useState, type ClipboardEvent } from "react";
import { k } from "../demos/_kit";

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
