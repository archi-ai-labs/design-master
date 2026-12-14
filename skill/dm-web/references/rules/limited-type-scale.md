<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# limited-type-scale — Ít cỡ chữ, thứ bậc bằng cỡ và độ đậm
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Cỡ chữ lấy từ một thang cố định. Trong một thẻ hay một vùng màn hình dùng tối đa 3 cỡ; thứ bậc tạo bằng cỡ kết hợp độ đậm, không thêm cỡ mới cho mỗi loại chữ.

- **Liên quan:** `spacing-scale`, `readable-line-length`, `mostly-neutral-color`, `headings-in-order`, `sentence-case`


- **Nằm trong quy tắc gộp:** `design-scales`

## Quy tắc
- Dự án khai **một thang cỡ chữ** thành token. Cỡ mới phải là một bậc của thang; không đặt cỡ lẻ cho từng chỗ (GOV.UK: dùng kiểu chữ có sẵn, cần kiểu mới thì canh theo một bậc của thang).
- Trong một thẻ, dialog hay vùng màn hình: **tối đa 3 cỡ** (lớn cho tiêu đề, vừa cho nội dung, nhỏ cho nhãn và ghi chú), theo NN/g.
- Phân biệt thêm một tầng bằng **độ đậm** (thường / đậm) hoặc màu trung tính nhạt, không bằng cỡ thứ tư.
- Tiêu đề section nhỏ trong thẻ dùng cỡ nhỏ + đậm, không dùng cỡ to hơn tiêu đề thẻ.
- Không dùng màu nhấn để tạo thứ bậc chữ (xem `mostly-neutral-color`).

## Vì sao
Mỗi cỡ chữ mới là thêm một tầng thứ bậc người đọc phải tự giải mã, và các cỡ chênh nhau 1–2 px trông như lỗi chứ không như chủ đích. NN/g khuyên dùng không quá 3 cỡ (lớn, vừa, nhỏ): đủ cho tiêu đề, tiêu đề phụ, nội dung mà quan hệ thứ bậc vẫn rõ. Ít cỡ còn giữ giao diện đồng nhất giữa các trang do nhiều người làm.

## Sai và đúng
**Sai:** Thẻ dự án "Khoá IELTS T12" dùng sáu cỡ: 21, 17, 15, 14, 13, 12 px. Tiêu đề section "Thông tin chung" to hơn dòng mô tả, nhãn và giá trị chỉ chênh 1 px.
**Đúng:** Cùng nội dung, ba cỡ 16, 14, 12 px. Tiêu đề 16 đậm, nội dung 14, tiêu đề section và nhãn 12 (section đậm hơn nhãn).
**Tại sao khác:** Mắt thấy ngay ba tầng: tên thẻ, nội dung, nhãn. Khác biệt đủ lớn để có nghĩa, và độ đậm làm thay việc của cỡ chữ thứ tư.

## Ngoại lệ
- Số liệu chính trên trang phân tích (một con số lớn) được dùng một bậc lớn của thang ngoài 3 cỡ của thẻ.
- Tiêu đề trang, banner đầu trang: là vùng riêng, có cỡ riêng trong thang.

## Cách kiểm
- Tìm `font-size` trong CSS: mọi giá trị là token của thang, không có số lẻ.
- Chọn một thẻ hoặc dialog bất kỳ, liệt kê cỡ chữ đang dùng: không quá 3.
- Nheo mắt nhìn màn hình: thấy rõ đâu là tiêu đề, đâu là nội dung, đâu là nhãn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [NN/g — Visual Hierarchy in UX: Definition](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) · [GOV.UK Design System — Type scale](https://design-system.service.gov.uk/styles/type-scale/)
