import { useId } from "react";
import { k } from "../demos/_kit";

const GROUPS = [
  { title: "Nội dung", fields: [["Tiêu đề", "Ra mắt khoá IELTS"], ["Kênh", "Facebook"]] },
  { title: "Lịch", fields: [["Ngày đăng", "01/12/2026"], ["Người duyệt", "Chị Lan"]] },
];

/** Khoảng cách theo tầng: nhãn–giá trị < giữa các trường < giữa các nhóm. */
type Gaps = { labelValue: number; field: number; headingFields: number; group: number };

function Detail({ g }: { g: Gaps }) {
  const id = useId();
  return (
    <div style={{ padding: 14 }}>
      <section className={k.card} aria-labelledby={id}>
        <h3 id={id} style={{ margin: 0, fontSize: 15 }}>Chi tiết bài đăng</h3>
        {GROUPS.map((grp, i) => (
          <div key={grp.title} style={{ marginTop: i === 0 ? g.field : g.group }}>
            <h4 style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "var(--k-muted)" }}>{grp.title}</h4>
            <dl style={{ margin: 0, marginTop: g.headingFields, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: g.field }}>
              {grp.fields.map(([label, value]) => (
                <div key={label}>
                  <dt style={{ fontSize: 12, color: "var(--k-muted)" }}>{label}</dt>
                  <dd style={{ margin: 0, marginTop: g.labelValue, fontSize: 14, fontWeight: 500 }}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>
    </div>
  );
}

/** Sai: số khoảng cách tuỳ hứng (6, 8, 13 px). Nhãn nhóm "Lịch" gần giá trị phía trên hơn các trường của nó. */
export function Wrong() {
  return <Detail g={{ labelValue: 13, field: 6, headingFields: 13, group: 8 }} />;
}

/** Đúng: chỉ dùng các bậc 5 / 15 / 30 px của một thang. Càng liên quan càng gần. */
export function Right() {
  return <Detail g={{ labelValue: 5, field: 15, headingFields: 5, group: 30 }} />;
}
