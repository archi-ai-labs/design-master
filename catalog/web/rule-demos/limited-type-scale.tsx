import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

const FIELDS = [["Khách hàng", "Bee Center"], ["Bắt đầu", "01/12/2026"], ["Kênh", "Facebook, TikTok"], ["Phụ trách", "Chị Lan"]];

type Styles = { title: CSSProperties; sub: CSSProperties; section: CSSProperties; label: CSSProperties; value: CSSProperties; note: CSSProperties };

function ProjectCard({ s }: { s: Styles }) {
  const id = useId();
  return (
    <div style={{ padding: 14 }}>
      <article className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 8 }}>
        <div>
          <h3 id={id} style={{ margin: 0, ...s.title }}>Khoá IELTS T12</h3>
          <p style={{ margin: "2px 0 0", ...s.sub }}>Chiến dịch tuyển sinh cuối năm</p>
        </div>
        <h4 style={{ margin: "4px 0 0", ...s.section }}>Thông tin chung</h4>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px" }}>
          {FIELDS.map(([l, v]) => (
            <div key={l}>
              <dt style={s.label}>{l}</dt>
              <dd style={{ margin: 0, ...s.value }}>{v}</dd>
            </div>
          ))}
        </dl>
        <p style={{ margin: 0, ...s.note }}>Cập nhật lần cuối bởi Chị Lan</p>
      </article>
    </div>
  );
}

const muted = "var(--k-muted)";

/** Sai: sáu cỡ chữ (21, 17, 15, 14, 13, 12 px), mỗi phần một cỡ; thứ bậc mơ hồ. */
export function Wrong() {
  return (
    <ProjectCard s={{
      title: { fontSize: 21, fontWeight: 700 },
      sub: { fontSize: 15, color: muted },
      section: { fontSize: 17, fontWeight: 500 },
      label: { fontSize: 13, color: muted },
      value: { fontSize: 14 },
      note: { fontSize: 12, color: muted },
    }} />
  );
}

/** Đúng: ba cỡ (16, 14, 12 px). Thứ bậc bằng cỡ + độ đậm: tiêu đề 16 đậm, nội dung 14 thường, nhãn 12 đậm. */
export function Right() {
  return (
    <ProjectCard s={{
      title: { fontSize: 16, fontWeight: 700 },
      sub: { fontSize: 14, color: muted },
      section: { fontSize: 12, fontWeight: 700, color: muted },
      label: { fontSize: 12, color: muted },
      value: { fontSize: 14, fontWeight: 500 },
      note: { fontSize: 12, color: muted },
    }} />
  );
}
