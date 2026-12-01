import type { ReactNode } from "react";

/**
 * Khung 360 px không đủ rộng để hiện một dòng chữ thật ở cỡ đọc được,
 * nên demo vẽ sơ đồ: cửa sổ máy tính 1440 px thu nhỏ, đoạn văn là các vệt xám.
 */
const SHORT = [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 70];
const COL = "52%"; // cột chữ ≈ 70 ký tự trên cửa sổ 1440 px

function Window({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: "10px 14px", display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Cửa sổ 1440 px, thu nhỏ</span>
      <div style={{ height: 214, boxSizing: "border-box", border: "1px solid var(--k-line)", borderRadius: 10, background: "var(--k-bg)", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ display: "flex", gap: 4, padding: "6px 8px", borderBottom: "1px solid var(--k-line)" }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 6, height: 6, borderRadius: 9, background: "var(--k-line)" }} />)}
        </div>
        <div style={{ padding: "10px 14px", display: "grid", gridTemplateColumns: `${COL} 1fr`, gap: 14, alignItems: "start" }}>{children}</div>
      </div>
    </div>
  );
}

function Paragraph() {
  const ruler = { flex: 1, height: 6, borderLeft: "1px solid currentColor", borderRight: "1px solid currentColor", backgroundImage: "linear-gradient(currentColor, currentColor)", backgroundSize: "100% 1px", backgroundRepeat: "no-repeat", backgroundPosition: "center" } as const;
  return (
    <div style={{ display: "grid", gap: 5 }}>
      <strong style={{ fontSize: 13 }}>Hướng dẫn kết nối kênh TikTok</strong>
      {/* Thước đo: một dòng chứa bao nhiêu ký tự */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-muted)" }}>
        <span aria-hidden="true" style={ruler} />
        <span style={{ fontWeight: 600, color: "var(--k-fg)" }}>≈ 70 ký tự</span>
        <span aria-hidden="true" style={ruler} />
      </div>
      <div aria-hidden="true" style={{ display: "grid", gap: 5 }}>
        {SHORT.map((w, i) => <span key={i} style={{ height: 5, width: `${w}%`, borderRadius: 3, background: "#c9cdd6" }} />)}
      </div>
    </div>
  );
}

/** Sai: cột chữ đã vừa đọc nhưng gần nửa cửa sổ bên phải bỏ trống. */
export function Wrong() {
  return (
    <Window>
      <Paragraph />
      <div style={{ alignSelf: "stretch", border: "1px dashed var(--k-line)", borderRadius: 6, display: "grid", placeItems: "center", fontSize: 12, color: "var(--k-muted)" }}>
        bỏ trống
      </div>
    </Window>
  );
}

/** Đúng: cùng cột chữ ≈ 70 ký tự; phần bên phải là cột phụ có ích (mục lục trang, việc cần làm). */
export function Right() {
  const item = { fontSize: 12, lineHeight: 1.35, margin: 0 } as const;
  return (
    <Window>
      <Paragraph />
      <aside aria-label="Cột phụ" style={{ borderLeft: "2px solid var(--k-fg)", paddingLeft: 8, display: "grid", gap: 4 }}>
        <strong style={{ fontSize: 12 }}>Trên trang này</strong>
        <ol style={{ ...item, paddingLeft: 16, display: "grid", gap: 2 }}>
          <li>Cần chuẩn bị gì</li>
          <li>Các bước kết nối</li>
          <li>Sau khi kết nối</li>
        </ol>
        <strong style={{ fontSize: 12, marginTop: 6 }}>Việc cần làm</strong>
        <p style={item}>☐ Đổi sang Business</p>
        <p style={item}>☐ Mở cửa sổ bật lên</p>
      </aside>
    </Window>
  );
}
