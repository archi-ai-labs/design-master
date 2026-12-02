import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { k } from "../demos/_kit";

const WEEKS = [
  { w: "T45", v: 9.8 },
  { w: "T46", v: 11.2 },
  { w: "T47", v: 13.1 },
  { w: "T48", v: 14.1 },
];

function Header({ action }: { action?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <strong style={{ fontSize: 14 }}>Phân tích · Tháng 11</strong>
      {action}
    </div>
  );
}

function Kpis() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {[["Lượt xem", "48.200"], ["Người theo dõi mới", "970"]].map(([l, v]) => (
        <div key={l} className={k.card} style={{ padding: "8px 12px" }}>
          <p className={k.muted} style={{ margin: 0 }}>{l}</p>
          <strong style={{ fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{v}</strong>
        </div>
      ))}
    </div>
  );
}

function Chart() {
  return (
    <div className={k.card} style={{ padding: "8px 12px" }}>
      <p className={k.muted} style={{ margin: 0 }}>Lượt xem theo tuần (nghìn)</p>
      <div role="img" aria-label="Lượt xem theo tuần: T45 9,8 nghìn; T46 11,2; T47 13,1; T48 14,1" style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 70, marginTop: 6 }}>
        {WEEKS.map((x) => (
          <div key={x.w} aria-hidden="true" style={{ flex: 1, display: "grid", justifyItems: "center", gap: 2, alignSelf: "stretch", alignContent: "end" }}>
            <span style={{ width: "100%", height: (x.v / 14.1) * 48, borderRadius: 4, background: "var(--k-fg)", opacity: 0.85 }} />
            <span className={k.muted} style={{ margin: 0 }}>{x.w}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Hai ô của form cập nhật số liệu — dùng chung cho bản inline (Sai) và bản trong dialog (Đúng). */
function Fields({ firstRef }: { firstRef?: Ref<HTMLInputElement> }) {
  const id = useId();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      <div style={{ display: "grid", gap: 3 }}>
        <label htmlFor={`${id}-v`} style={{ fontSize: 13, fontWeight: 600 }}>Lượt xem tuần</label>
        <input ref={firstRef} id={`${id}-v`} name="views" className={k.input} placeholder="VD: 12.500" style={{ padding: "6px 10px" }} />
      </div>
      <div style={{ display: "grid", gap: 3 }}>
        <label htmlFor={`${id}-f`} style={{ fontSize: 13, fontWeight: 600 }}>Theo dõi mới</label>
        <input id={`${id}-f`} name="new-followers" className={k.input} placeholder="VD: 240" style={{ padding: "6px 10px" }} />
      </div>
    </div>
  );
}

const pageStyle = { padding: 14, display: "grid", gap: 8 } as const;
const saveStyle = { background: "var(--k-fg)" } as const;

/** Sai: bấm "Cập nhật số liệu" thì form bung tại chỗ giữa số chính và biểu đồ — biểu đồ bị đẩy ra khỏi khung. */
export function Wrong() {
  const [open, setOpen] = useState(false);
  return (
    <div style={pageStyle}>
      <Header action={
        <button type="button" className={k.btnGhost} aria-expanded={open} onClick={() => setOpen((v) => !v)} style={{ padding: "7px 10px", fontSize: 13 }}>
          <span aria-hidden="true">✎</span> Cập nhật số liệu
        </button>
      } />
      <Kpis />
      {open && (
        <form className={k.card} style={{ display: "grid", gap: 6, padding: "8px 12px" }} onSubmit={(e) => e.preventDefault()}>
          <strong style={{ fontSize: 13 }}>Cập nhật số liệu</strong>
          <Fields />
          <div className={k.row}>
            <button type="button" className={k.btnGhost} onClick={() => setOpen(false)} style={{ padding: "7px 14px" }}>Huỷ</button>
            <button type="submit" className={k.btn} style={{ ...saveStyle, padding: "7px 14px" }}>Lưu</button>
          </div>
        </form>
      )}
      <Chart />
    </div>
  );
}

/** Đúng: trang chỉ để đọc; nút "Cập nhật số liệu" ở header mở dialog chứa form (focus ô đầu, giữ focus, Esc/Huỷ đóng). */
export function Right() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); opener.current?.focus({ preventScroll: true }); };
  // Ở app thật: mở dialog khi URL có #update-metrics, đặt/gỡ hash khi mở/đóng (xem mục Quy tắc).
  return (
    <div style={pageStyle}>
      <Header action={
        <button ref={opener} type="button" className={k.btnGhost} onClick={() => setOpen(true)} style={{ padding: "7px 10px", fontSize: 13 }}>
          <span aria-hidden="true">✎</span> Cập nhật số liệu
        </button>
      } />
      <Kpis />
      <Chart />
      {open && <UpdateDialog onClose={close} />}
    </div>
  );
}

function UpdateDialog({ onClose }: { onClose: () => void }) {
  const id = useId();
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus({ preventScroll: true }); }, []);
  const onKey = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape") { onClose(); return; }
    if (e.key !== "Tab") return; // Giữ focus trong dialog: xoay vòng qua mọi ô và nút
    const els = [...e.currentTarget.querySelectorAll<HTMLElement>("input:not([type=hidden]), button")];
    const i = els.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    els[(i + (e.shiftKey ? -1 : 1) + els.length) % els.length]?.focus({ preventScroll: true });
  };
  return (
    <>
      <div className={k.backdrop} onClick={onClose} />
      <form className={k.surface} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} onKeyDown={onKey}
        onSubmit={(e) => { e.preventDefault(); onClose(); }} style={{ width: 290 }}>
        <strong id={`${id}-t`}>Cập nhật số liệu · Tuần 48</strong>
        <Fields firstRef={first} />
        <div className={k.row} style={{ marginTop: 6 }}>
          <button type="button" className={k.btnGhost} onClick={onClose}>Huỷ</button>
          <button type="submit" className={k.btn} style={saveStyle}>Lưu</button>
        </div>
      </form>
    </>
  );
}
