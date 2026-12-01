import { k } from "../demos/_kit";

const CAPTION = "Khai giảng khoá IELTS 6.5+ ngày 15/12. Đăng ký sớm nhận giáo trình miễn phí!";
const LINK = "beecenter.edu.vn/ielts-thang-12";
const COPY = "M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1";

function CopyButton({ label }: { label: string }) {
  return (
    <button type="button" aria-label={label} title={label}
      style={{ border: 0, background: "none", color: "var(--k-muted)", cursor: "pointer", padding: 4, borderRadius: 6, display: "inline-flex", flex: "none" }}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={COPY} /></svg>
    </button>
  );
}

const box = { display: "flex", alignItems: "flex-start", gap: 6, padding: "8px 8px 8px 12px", fontSize: 13 } as const;

/** Sai: một icon sao chép trôi dưới tiêu đề — không biết nó chép nội dung hay đường dẫn. */
export function Wrong() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Nội dung bài</strong>
      <span><CopyButton label="Sao chép" /></span>
      <div className={k.card} style={box}><span style={{ flex: 1 }}>{CAPTION}</span></div>
      <div className={k.card} style={{ ...box, alignItems: "center" }}>
        <span className={k.muted} style={{ margin: 0 }}>Đường dẫn</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{LINK}</span>
      </div>
    </div>
  );
}

/** Đúng: mỗi đối tượng có nút sao chép nằm trong chính nó, tên truy cập nói rõ chép cái gì. */
export function Right() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Nội dung bài</strong>
      <div className={k.card} style={box}>
        <span style={{ flex: 1 }}>{CAPTION}</span>
        <CopyButton label="Sao chép nội dung" />
      </div>
      <div className={k.card} style={{ ...box, alignItems: "center" }}>
        <span className={k.muted} style={{ margin: 0 }}>Đường dẫn</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{LINK}</span>
        <CopyButton label="Sao chép đường dẫn" />
      </div>
    </div>
  );
}
