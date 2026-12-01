import { useId } from "react";
import { k } from "../demos/_kit";

const RED = "var(--k-danger)";
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const wrap = { padding: 14, display: "grid", gap: 8, alignContent: "start" } as const;
const lab = { fontSize: 13, fontWeight: 600 } as const;
const star = <span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>;

/** Sai: lỗi chung chung ở đầu form, không nói ô nào, không nói sửa thế nào. */
export function Wrong() {
  const id = useId();
  return (
    <form style={wrap} onSubmit={(e) => e.preventDefault()}>
      <p role="alert" style={{ margin: 0, padding: "6px 10px", borderRadius: 8, background: RED, color: "#fff", fontSize: 13 }}>Dữ liệu không hợp lệ</p>
      <label htmlFor={`${id}-t`} style={lab}>Tiêu đề bài{star}</label>
      <input id={`${id}-t`} className={k.input} required defaultValue="Ra mắt khoá IELTS" placeholder="VD: Ra mắt khoá IELTS" style={{ padding: "6px 10px" }} />
      <label htmlFor={`${id}-d`} style={lab}>Ngày đăng{star}</label>
      <input id={`${id}-d`} className={k.input} required defaultValue="31/02/2026" placeholder="VD: 05/12/2026" style={{ padding: "6px 10px" }} />
      <div className={k.row}><button type="submit" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 14px" }}>Lên lịch</button></div>
    </form>
  );
}

/** Đúng: lỗi nằm dưới đúng ô, đỏ + icon, nói sai gì và sửa thế nào; aria-invalid + aria-describedby. */
export function Right() {
  const id = useId();
  return (
    <form style={wrap} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={`${id}-t`} style={lab}>Tiêu đề bài{star}</label>
      <input id={`${id}-t`} className={k.input} required defaultValue="Ra mắt khoá IELTS" placeholder="VD: Ra mắt khoá IELTS" style={{ padding: "6px 10px" }} />
      <label htmlFor={`${id}-d`} style={lab}>Ngày đăng{star}</label>
      <input id={`${id}-d`} className={k.input} required defaultValue="31/02/2026" placeholder="VD: 05/12/2026"
        aria-invalid="true" aria-describedby={`${id}-e`} style={{ padding: "6px 10px", borderColor: RED, boxShadow: `inset 0 0 0 1px ${RED}` }} />
      <p id={`${id}-e`} style={{ margin: 0, color: RED, fontSize: 13, display: "flex", gap: 6 }}>
        <span aria-hidden="true">⚠</span>
        <span><span style={hidden}>Lỗi: </span>Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026</span>
      </p>
      <div className={k.row}><button type="submit" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 14px" }}>Lên lịch</button></div>
    </form>
  );
}
