<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# spacing-scale — Khoảng cách theo thang, gần nhau là liên quan
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Mọi khoảng cách lấy từ một thang cố định (token), và dùng khoảng cách để nhóm: thứ liên quan đứng gần, nhóm khác nhau cách xa hơn hẳn. Nhãn luôn gần thứ nó gọi tên hơn mọi thứ khác.

- **Liên quan:** `aligned-form-grid`, `equal-height-cards`, `limited-type-scale`, `control-beside-target`, `icon-near-object`


- **Nằm trong quy tắc gộp:** `design-scales`

## Quy tắc
- Khai một **thang khoảng cách** thành token và chỉ dùng các bậc trong đó (vd. thang tĩnh của GOV.UK: 0, 5, 10, 15, 20, 25, 30, 40, 50, 60 px). Không đặt số lẻ tuỳ hứng như 7, 13, 18.
- Khoảng cách theo tầng, mỗi tầng một bậc rõ rệt lớn hơn tầng trong:
  - nhãn ↔ giá trị (hoặc nhãn ↔ ô nhập): nhỏ nhất;
  - giữa các trường trong một nhóm: lớn hơn;
  - giữa các nhóm, section: lớn nhất.
- Tiêu đề nhóm gần nội dung của nó hơn nội dung nhóm phía trên.
- Màn hẹp được giảm bậc (thang co giãn), nhưng giữ thứ tự các tầng.

## Vì sao
Mắt nhóm các thứ đứng gần nhau trước khi đọc chữ, nên khoảng cách sai làm người dùng ghép nhầm nhãn với giá trị của mục khác. NN/g mô tả đây là nguyên lý gần nhau (proximity) của Gestalt: thứ đứng gần được hiểu là cùng nhóm, thứ cách xa được hiểu là ít liên quan. Thang cố định giữ các tầng khác nhau đủ rõ và giống nhau ở mọi màn hình.

## Sai và đúng
**Sai:** Thẻ "Chi tiết bài đăng" dùng khoảng cách tuỳ hứng. Nhãn "Lịch" cách giá trị "Facebook" phía trên chỉ 8 px, nhưng cách các trường của nó 13 px; nhãn cách giá trị xa hơn hai cột cách nhau.
**Đúng:** Cùng nội dung, chỉ dùng ba bậc 5, 15, 30 px. Nhãn sát giá trị, hai cột cách rõ, hai nhóm cách xa hẳn.
**Tại sao khác:** Nhìn qua đã thấy hai nhóm, mỗi nhóm hai cặp nhãn–giá trị, trước khi đọc chữ nào. Không cần đường kẻ hay khung để phân nhóm.

## Ngoại lệ
- Căn chỉnh quang học (icon cần dịch 1–2 px cho cân) được lệch khỏi thang, ghi chú lý do trong code.
- Khoảng cách bên trong component có sẵn của thư viện: theo thư viện đó, miễn khoảng cách giữa các component vẫn theo thang.

## Cách kiểm
- Tìm trong CSS các giá trị `margin`, `padding`, `gap` bằng px: mọi số phải là token của thang.
- Chụp màn hình, làm mờ chữ: vẫn đếm đúng số nhóm và số trường mỗi nhóm.
- Đo khoảng cách nhãn → giá trị của nó và nhãn → mục phía trên: khoảng đầu phải nhỏ hơn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [NN/g — Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/) · [GOV.UK Design System — Spacing](https://design-system.service.gov.uk/styles/spacing/)
