<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# red-means-danger — Đỏ chỉ cho lỗi, nguy hiểm, xoá
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Đỏ chỉ dùng cho lỗi, cảnh báo nguy hiểm và hành động xoá. Không dùng đỏ làm màu nhấn, mục đang chọn hay trạng thái chờ.

Người dùng: “nhìn sợ quá”

- **Liên quan:** `attention-is-warm`, `selected-is-neutral`, `confirm-delete-and-edit`, `badge-pulse`, `like-burst`


## Quy tắc
Đỏ là màu của **lỗi, nguy hiểm và xoá**, và chỉ của những thứ đó. Mục đang chọn, nút chính, trạng thái chờ, huy hiệu thông báo đều dùng màu khác.

## Vì sao
Mắt người phản ứng với đỏ trước khi đọc chữ: đỏ báo "có gì đó hỏng". Khi đỏ xuất hiện ở tab đang chọn, ở nút "Tạo" hay ở trạng thái "Chờ duyệt", cả màn hình trông như đang báo lỗi. Người dùng thấy căng thẳng dù không có gì sai, và đến khi có lỗi thật thì đỏ không còn nổi bật nữa.

## Sai và đúng
**Sai:** Tab đang chọn, nút "Tạo", huy hiệu "Chờ duyệt" và nút xoá đều màu đỏ. Năm chỗ đỏ trên một màn hình nhỏ, không chỗ nào là lỗi.
**Đúng:** Tab đang chọn nhấn trung tính (nền tối, chữ sáng). Nút chính màu mực. "Chờ duyệt" màu cam. Chỉ còn nút xoá và dòng báo lỗi là đỏ.
**Tại sao khác:** Khi đỏ hiếm, đỏ có nghĩa. Mắt lướt qua màn hình đúng sẽ dừng lại đúng ở hai chỗ cần cẩn thận: nút xoá và lỗi.

## Ngoại lệ
- Thương hiệu có màu chủ đạo là đỏ: dùng đỏ ở logo và minh hoạ thương hiệu, nhưng không dùng đỏ cho trạng thái hay điều khiển. Lỗi khi đó cần thêm icon để phân biệt.
- Dữ liệu tài chính giảm (giá giảm, lỗ): theo quy ước thị trường của người dùng. Ghi rõ trong DESIGN.md của dự án.

## Cách kiểm
Tìm mọi chỗ dùng màu đỏ (token `--red`, `--danger`, `text-red-*`, `#d...` đỏ). Mỗi chỗ phải là lỗi, cảnh báo nguy hiểm hoặc xoá. Chụp màn hình bình thường (không có lỗi): không được có đỏ, trừ nút xoá.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const tabs = ["Tất cả", "Chờ duyệt", "Đã đăng"];
const rows = [
  { title: "Bài ra mắt khoá học", state: "Chờ duyệt" },
  { title: "Video hậu trường", state: "Đã đăng" },
];

/** Sai: đỏ ở khắp nơi — tab chọn, nút chính, trạng thái chờ, nút xoá. Không chỗ nào là lỗi. */
export function Wrong() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map((t, i) => (
            <span key={t} className={k.chip} style={i === 0 ? { background: RED, color: "#fff", borderColor: RED } : undefined}>{t}</span>
          ))}
        </div>
        <button className={k.btn} style={{ background: RED }}>+ Tạo</button>
      </div>
      {rows.map((r) => (
        <div key={r.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{r.title}</span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className={k.badge} style={{ background: r.state === "Chờ duyệt" ? RED : "var(--k-ok)", padding: "0 8px" }}>{r.state}</span>
            <button aria-label={`Xoá ${r.title}`} style={{ border: 0, background: "none", color: RED, cursor: "pointer", fontSize: 16 }}>✕</button>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Đúng: chọn = nhấn trung tính, nút chính = mực, chờ = cam. Đỏ chỉ còn ở nút xoá và lỗi. */
export function Right() {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map((t, i) => (
            <span key={t} className={k.chip} style={i === 0 ? { background: "var(--k-fg)", color: "#fff", borderColor: "var(--k-fg)" } : undefined}>{t}</span>
          ))}
        </div>
        <button className={k.btn} style={{ background: "var(--k-fg)" }}>+ Tạo</button>
      </div>
      {rows.map((r) => (
        <div key={r.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{r.title}</span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className={k.badge} style={{ background: r.state === "Chờ duyệt" ? "var(--k-warn-soft)" : "var(--k-soft)", color: r.state === "Chờ duyệt" ? "var(--k-warn)" : "var(--k-muted)", padding: "0 8px" }}>{r.state}</span>
            <button aria-label={`Xoá ${r.title}`} style={{ border: 0, background: "none", color: RED, cursor: "pointer", fontSize: 16 }}>✕</button>
          </span>
        </div>
      ))}
      <p className={k.muted} role="alert" style={{ color: RED, margin: 0 }}>Không tải được bài "Video hậu trường". Thử lại.</p>
    </div>
  );
}
```

Nguồn: [NN/g — Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) · [Atlassian Design — Color: semantic usage](https://atlassian.design/foundations/color-new/)
