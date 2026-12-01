import { useId } from "react";
import { k } from "../demos/_kit";

const FIELDS = [
  { name: "ten", label: "Tên kênh", ph: "VD: Bee Center Official", required: true },
  { name: "duong-dan", label: "Đường dẫn", ph: "VD: tiktok.com/@beecenter", required: true },
  { name: "ghi-chu", label: "Ghi chú", ph: "VD: Kênh chính cho khoá tiếng Anh", required: false },
];

function Form({ markColor }: { markColor: string }) {
  const id = useId();
  return (
    <form style={{ padding: 14, display: "grid", gap: 6 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>Thêm kênh</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 3 }}>
          <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>
            {f.label}
            {f.required && <span aria-hidden="true" style={{ color: markColor, marginLeft: 3 }}>*</span>}
          </label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={f.ph} required={f.required} style={{ padding: "6px 10px" }} />
        </div>
      ))}
      <p className={k.muted} style={{ margin: 0 }}><span aria-hidden="true" style={{ color: markColor }}>*</span> là bắt buộc</p>
    </form>
  );
}

/** Sai: dấu * đỏ — form chưa ai chạm vào đã như đang báo lỗi. */
export function Wrong() {
  return <Form markColor="var(--k-danger)" />;
}

/** Đúng: dấu * màu chữ phụ (trung tính; cam "chờ xử lý" cũng được, miễn không đỏ), ẩn khỏi trình đọc màn hình; ô nhập mang required. */
export function Right() {
  return <Form markColor="var(--k-muted)" />;
}
