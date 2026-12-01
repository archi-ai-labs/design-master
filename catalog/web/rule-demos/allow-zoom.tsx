import { useState } from "react";
import { k } from "../demos/_kit";

const SLOTS = [
  { time: "08:00", title: "Ra mắt khoá IELTS" },
  { time: "11:30", title: "Video hậu trường" },
  { time: "19:30", title: "Lịch thi thử tháng 12" },
  { time: "21:00", title: "Tuyển giáo viên" },
];

/** Khung điện thoại; nội dung phóng to bằng transform khi trang cho phép phóng to. */
function Phone({ zoomed }: { zoomed: boolean }) {
  return (
    <div aria-label="Màn hình điện thoại" role="img"
      style={{ width: 150, height: 228, borderRadius: 22, border: "6px solid var(--k-fg)", background: "var(--k-bg)", overflow: "hidden", flex: "none" }}>
      <div style={{ transform: zoomed ? "scale(2)" : "none", transformOrigin: "0 0", padding: 10, display: "grid", gap: 6 }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>Lịch đăng tuần này</p>
        {SLOTS.map((s) => (
          <div key={s.time} style={{ display: "flex", gap: 6, fontSize: 12, borderBottom: "1px solid var(--k-line)", paddingBottom: 4 }}>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--k-muted)" }}>{s.time}</span>
            <span>{s.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Screen({ zoomable }: { zoomable: boolean }) {
  const [tried, setTried] = useState(false);
  const zoomed = zoomable && tried;
  const meta = zoomable ? "width=device-width, initial-scale=1" : "width=device-width, user-scalable=no, maximum-scale=1";
  return (
    <div style={{ padding: 14, display: "flex", gap: 14, alignItems: "center", height: "100%", boxSizing: "border-box" }}>
      <Phone zoomed={zoomed} />
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "grid", gap: 3 }}>
          <span className={k.muted} style={{ margin: 0 }}>meta viewport</span>
          <code style={{ fontSize: 12, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 6, padding: "4px 6px", wordBreak: "break-word" }}>{meta}</code>
        </div>
        {/* Nút mô phỏng cử chỉ chụm hai ngón */}
        <button type="button" data-pinch className={k.btnGhost} aria-pressed={tried} onClick={() => setTried((t) => !t)}
          style={{ padding: "6px 10px", fontSize: 13 }}>
          🤏 {tried ? "Thả tay" : "Chụm để phóng to"}
        </button>
        <p role="status" style={{ margin: 0, minHeight: 34, fontSize: 12, color: "var(--k-muted)" }}>
          {tried ? (zoomed ? "Đã phóng to 2×" : "Không phóng to được") : "Mô phỏng cử chỉ hai ngón"}
        </p>
      </div>
    </div>
  );
}

/** Sai: user-scalable=no, maximum-scale=1 — chụm không có tác dụng. */
export function Wrong() {
  return <Screen zoomable={false} />;
}

/** Đúng: viewport không chặn phóng to — chụm thì nội dung to gấp đôi. */
export function Right() {
  return <Screen zoomable />;
}
