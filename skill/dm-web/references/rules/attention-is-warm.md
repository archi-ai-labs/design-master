<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# attention-is-warm — Cần chú ý, chờ mình xử lý là cam hoặc vàng
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Trạng thái cần chú ý hoặc đang chờ mình xử lý (vd. Chờ duyệt) dùng cam hoặc vàng. Không dùng đỏ, không dùng màu accent hay màu giống các trạng thái thường.

- **Liên quan:** `red-means-danger`, `mostly-neutral-color`, `required-mark-warm`, `badge-pulse`, `attention-budget`, `row-highlight-flash`


## Quy tắc
Thứ gì **đang chờ mình xử lý** (Chờ duyệt, Cần bổ sung, Sắp đến hạn) hiện bằng **cam hoặc vàng**: nền cam nhạt, chữ cam đậm đủ tương phản.
- Không dùng đỏ: đỏ dành cho lỗi và xoá (`red-means-danger`).
- Không dùng màu accent hay cùng màu với các trạng thái bình thường (Đã lên lịch, Đã đăng): những trạng thái đó để trung tính.
- Màu không đứng một mình: luôn có chữ trạng thái đi kèm.

## Vì sao
Trên một danh sách dài, người dùng cần nhìn lướt là biết dòng nào đang đợi mình. Cam và vàng là màu "để ý" mà không báo hỏng: đủ ấm để kéo mắt, nhưng không gây căng thẳng như đỏ. Nếu "Chờ duyệt" cùng màu xanh với "Đã lên lịch", mắt không phân biệt được việc cần làm với việc đã xong, và người dùng phải đọc từng dòng.

## Sai và đúng
**Sai:** Ba bài trong lịch đăng, trạng thái "Chờ duyệt" và "Đã lên lịch" cùng là huy hiệu xanh accent. Nhìn lướt không biết bài nào cần mình duyệt.
**Đúng:** Cùng ba bài, "Chờ duyệt" là huy hiệu cam (nền cam nhạt, chữ cam đậm), hai bài "Đã lên lịch" xám trung tính.
**Tại sao khác:** Chỉ dòng cần mình làm gì đó có màu ấm. Mắt dừng đúng ở đó mà không cần đọc chữ.

## Ngoại lệ
- Việc khẩn hoặc quá hạn có thể dùng đỏ nếu DESIGN.md của dự án ghi rõ (vì lúc đó nó đã là cảnh báo nguy hiểm).
- Dấu `*` trường bắt buộc không bắt buộc dùng màu này: trung tính hay cam đều được, miễn không đỏ. Xem `required-mark-warm`.

## Cách kiểm
- Liệt kê các trạng thái của sản phẩm, đánh dấu cái nào là "chờ mình". Chỉ những cái đó được có màu cam/vàng.
- Chụp danh sách, nhìn lướt 2 giây: phải chỉ ra được ngay các dòng cần xử lý.
- Chữ cam trên nền sáng đạt tương phản tối thiểu 4.5:1.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

const POSTS = [
  { title: "Bài ra mắt khoá học", when: "Thứ 2 · 09:00", state: "Chờ duyệt" },
  { title: "Video hậu trường", when: "Thứ 3 · 19:30", state: "Đã lên lịch" },
  { title: "Ảnh lễ khai giảng", when: "Thứ 5 · 12:00", state: "Đã lên lịch" },
];

function List({ tone }: { tone: (state: string) => CSSProperties }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Lịch đăng tuần này</strong>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px" }}>
            <span style={{ display: "grid" }}>
              <span>{p.title}</span>
              <span className={k.muted} style={{ margin: 0 }}>{p.when}</span>
            </span>
            <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", ...tone(p.state) }}>{p.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: "Chờ duyệt" cùng màu xanh accent với "Đã lên lịch" — nhìn lướt không biết bài nào chờ mình. */
export function Wrong() {
  return <List tone={() => ({ background: "var(--k-accent)", color: "#fff" })} />;
}

/** Đúng: chỉ "Chờ duyệt" màu cam ấm; các trạng thái bình thường trung tính. */
export function Right() {
  return <List tone={(s) => (s === "Chờ duyệt" ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" } : { background: "var(--k-soft)", color: "var(--k-muted)" })} />;
}
```
