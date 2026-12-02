import { useId } from "react";
import { k } from "../demos/_kit";

const FIELDS = [
  { name: "title", label: "Tiêu đề bài", ph: "VD: Ra mắt khoá IELTS tháng 12" },
  { name: "publish-time", label: "Ngày giờ đăng", ph: "VD: 05/12/2026 19:30" },
  { name: "hashtag", label: "Hashtag", ph: "VD: #ielts #hoctienganh" },
];

function Form({ examples }: { examples: boolean }) {
  const id = useId();
  return (
    <form style={{ padding: 16, display: "grid", gap: 7 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>Lên lịch bài</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 3 }}>
          <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>{f.label}</label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={examples ? f.ph : undefined} style={{ padding: "7px 10px" }} />
        </div>
      ))}
    </form>
  );
}

/** Sai: có nhãn nhưng ô trống trơn — không biết ngày ghi kiểu gì, hashtag có cần dấu #. */
export function Wrong() {
  return <Form examples={false} />;
}

/** Đúng: mỗi ô có ví dụ cụ thể "VD: …"; nhãn vẫn hiện phía trên. */
export function Right() {
  return <Form examples />;
}
