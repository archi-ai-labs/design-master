import { useId } from "react";
import { k } from "../demos/_kit";

const FIELDS = [
  { name: "project-name", label: "Tên dự án", ph: "VD: Khoá IELTS T12", w: 190 },
  { name: "khach-hang", label: "Khách hàng", ph: "VD: Bee Center", w: 140 },
  { name: "bat-dau", label: "Bắt đầu", ph: "VD: 01/12/2026", w: 110 },
  { name: "ngan-sach", label: "Ngân sách", ph: "VD: 15.000.000 ₫", w: 160 },
  { name: "note", label: "Ghi chú", ph: "VD: Ưu tiên TikTok", w: 120, wide: true },
];
const labelStyle = { fontSize: 13, fontWeight: 600 } as const;
const inputStyle = { padding: "6px 10px" } as const;

/** Sai: nhãn đứng cạnh ô, mỗi ô một độ rộng, "Ghi chú" hẹp như ô ngày — mép phải lởm chởm. */
export function Wrong() {
  const id = useId();
  return (
    <form style={{ padding: 14, display: "grid", gap: 8 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>Thông tin dự án</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <label htmlFor={`${id}-${f.name}`} style={labelStyle}>{f.label}</label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={f.ph} style={{ ...inputStyle, width: f.w }} />
        </div>
      ))}
    </form>
  );
}

/** Đúng: lưới 2 cột rộng đều, nhãn trên ô, ô dài chiếm trọn hàng; khung hẹp tự xếp một cột. */
export function Right() {
  const id = useId();
  return (
    <form style={{ padding: 14, display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", alignContent: "start" }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14, gridColumn: "1 / -1" }}>Thông tin dự án</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 3, minWidth: 0, gridColumn: f.wide ? "1 / -1" : undefined }}>
          <label htmlFor={`${id}-${f.name}`} style={labelStyle}>{f.label}</label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={f.ph} style={inputStyle} />
        </div>
      ))}
    </form>
  );
}
