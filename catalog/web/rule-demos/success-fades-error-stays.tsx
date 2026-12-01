import { useEffect, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const RED = "var(--k-danger)";
const FADE_MS = 2000; // dòng báo tại chỗ ~1,5–2s (quy tắc này)

/** Một thông báo tự tắt sau FADE_MS; dọn timer khi demo dựng lại. */
function useFlash() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setOn(0), FADE_MS);
    return () => clearTimeout(t);
  }, [on]);
  return { on: !!on, show: () => setOn((n) => n + 1) };
}

function Post({ onSave, onPublish, children }: { onSave: () => void; onPublish: () => void; children: ReactNode }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <article className={k.card} style={{ display: "grid", gap: 10 }}>
        <div>
          <strong style={{ fontSize: 14 }}>Ra mắt khoá IELTS</strong>
          <p className={k.muted}>Facebook · Bee Center</p>
        </div>
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={{ padding: "7px 12px", fontSize: 13 }} onClick={onSave}>Lưu nháp</button>
          <button type="button" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 12px", fontSize: 13 }} onClick={onPublish}>Đăng ngay</button>
        </div>
      </article>
      {children}
    </div>
  );
}

/** Sai: thành công nằm lì bắt bấm OK; lỗi là toast tự tắt, không nói cách sửa. */
export function Wrong() {
  const [saved, setSaved] = useState(false);
  const err = useFlash();
  return (
    <Post onSave={() => setSaved(true)} onPublish={err.show}>
      {saved && (
        <div role="status" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 10px", borderRadius: 8, background: "#e3f5ea", color: "var(--k-ok)", fontSize: 13 }}>
          ✓ Đã lưu nháp
          <button type="button" className={k.btn} style={{ background: "var(--k-ok)", padding: "4px 10px", fontSize: 12 }} onClick={() => setSaved(false)}>OK</button>
        </div>
      )}
      {err.on && (
        <div role="alert" style={{ position: "absolute", left: 14, right: 14, bottom: 14, padding: "8px 12px", borderRadius: 8, background: RED, color: "#fff", fontSize: 13 }}>Đăng thất bại</div>
      )}
    </Post>
  );
}

/** Đúng: thành công = dòng role=status tự tắt; lỗi = khối đỏ role=alert ở lại, có cách sửa và nút đóng. */
export function Right() {
  const ok = useFlash();
  const [error, setError] = useState(false);
  return (
    <Post onSave={ok.show} onPublish={() => setError(true)}>
      <p role="status" style={{ margin: 0, minHeight: 18, color: "var(--k-ok)", fontSize: 13, fontWeight: 600 }}>{ok.on ? "✓ Đã lưu nháp" : ""}</p>
      {error && (
        <div role="alert" style={{ display: "grid", gap: 8, padding: "8px 10px", borderRadius: 8, border: `1px solid ${RED}`, background: "#fdecec", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
            <span aria-hidden="true" style={{ color: RED }}>⚠</span>
            <span style={{ flex: 1, color: RED }}>Chưa đăng được: Facebook đã ngắt kết nối.</span>
            <button type="button" aria-label="Đóng thông báo lỗi" title="Đóng thông báo lỗi" onClick={() => setError(false)}
              style={{ border: 0, background: "none", cursor: "pointer", color: "var(--k-muted)", fontSize: 14, lineHeight: 1, padding: 2 }}>✕</button>
          </div>
          <div><button type="button" className={k.btnGhost} style={{ padding: "5px 10px", fontSize: 13, background: "var(--k-bg)" }}>Kết nối lại Facebook</button></div>
        </div>
      )}
    </Post>
  );
}
