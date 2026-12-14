<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# z-index-scale — Thứ tự lớp theo thang có tên
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Thứ tự lớp lấy từ một thang có tên: nền, dropdown, header dính, lớp phủ, dialog, toast. Không viết z-index tuỳ hứng như 999 hay 9999 để đè lên cho chắc.

- **Liên quan:** `entry-form-in-dialog`, `detail-in-drawer`, `visible-focus`, `spacing-scale`, `radius-scale`


- **Nằm trong quy tắc gộp:** `design-scales`

## Quy tắc
- Khai **một thang lớp** thành token có tên, theo thứ tự từ thấp lên cao, ví dụ:
  - `base` 0: nội dung thường;
  - `dropdown` 100: dropdown, popover gắn với nút;
  - `sticky` 200: header, thanh công cụ dính;
  - `overlay` 300: nền tối sau dialog, drawer;
  - `modal` 400: dialog, drawer;
  - `toast` 500: thông báo nổi.
- Code chỉ viết `z-index: var(--z-modal)` hay `Z.modal`, không viết số trực tiếp.
- Không dùng 999, 9999, 99999 để "đè cho chắc". Lớp bị che thì kiểm lại stacking context, không tăng số.
- Lớp phủ và dialog luôn cao hơn mọi thứ dính trên trang, để nền tối che được cả header.

## Vì sao
Số z-index tuỳ hứng sinh ra cuộc đua 999 lên 9999, và tới lúc đó header dính nằm đè lên cả dialog. Bootstrap giữ một bộ giá trị chuẩn cho dropdown, header dính, lớp phủ, dialog, popover, tooltip, toast để các lớp cư xử nhất quán, và khuyên đổi một giá trị thì đổi cả thang. baseline-ui ghi bắt buộc dùng thang z-index cố định, không dùng số tuỳ ý. MDN giải thích vì sao số lớn không cứu được: z-index chỉ so sánh trong cùng stacking context, nên 9999 bên trong một khối có `transform` hay `opacity` vẫn nằm dưới lớp khác.

## Sai và đúng
**Sai:** Header "Lịch đăng" có z-index 9999, dialog "Đổi giờ đăng" chỉ 100. Khi dialog mở, nền tối che danh sách nhưng header vẫn sáng, nút "+ Tạo bài" trông như còn bấm được.
**Đúng:** Cùng màn hình, z-index lấy từ thang `Z`: header `sticky` 200, nền tối `overlay` 300, dialog `modal` 400. Nền tối che cả header; chỉ dialog sáng.
**Tại sao khác:** Khi dialog mở, mọi thứ phía sau đều mờ như nhau, người dùng biết chỉ được làm việc trong dialog. Thêm lớp mới chỉ cần chọn đúng tên trong thang.

## Ngoại lệ
- Thứ tự trong một component (icon đè lên ảnh, nhãn đè lên thanh tiến độ) dùng số nhỏ cục bộ như 1, 2 bên trong một stacking context riêng (`isolation: isolate`), không cần token.
- Phần tử dùng top layer của trình duyệt (`<dialog>` mở bằng `showModal()`, `popover`) không cần z-index; vẫn giữ thang cho phần còn lại.

## Cách kiểm
- Tìm `z-index` và `z-[` trong code: mọi giá trị là token của thang, hoặc số nhỏ cục bộ trong một component.
- Tìm 999, 9999: không còn.
- Mở dialog trên trang có header dính: nền tối che cả header, không bấm được gì phía sau.
- Mở dropdown ngay dưới header dính, rồi mở toast khi dialog đang mở: mỗi lớp nằm đúng thứ tự của thang.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

/** Thang lớp có tên. Code chỉ dùng Z.*, không viết số trực tiếp. */
export const Z = { base: 0, dropdown: 100, sticky: 200, overlay: 300, modal: 400, toast: 500 } as const;

const POSTS = [
  { title: "Ra mắt khoá IELTS", time: "09:00, 02/12" },
  { title: "Ưu đãi cuối năm", time: "19:30, 02/12" },
  { title: "Tuyển sinh hè", time: "08:00, 03/12" },
];

type Layers = { header: number; backdrop: number; dialog: number };

function Schedule({ z }: { z: Layers }) {
  const titleId = useId();
  const descId = useId();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <header style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, padding: "0 14px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", zIndex: z.header }}>
        <strong style={{ fontSize: 15 }}>Lịch đăng</strong>
        <button type="button" className={k.btn} style={{ padding: "7px 10px", fontSize: 13 }}>+ Tạo bài</button>
      </header>
      <ul className={k.list} style={{ position: "absolute", top: 54, left: 14, right: 14, width: "auto" }}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", fontSize: 13 }}>
            <span style={{ fontWeight: 500 }}>{p.title}</span>
            <span className={k.muted} style={{ margin: 0 }}>{p.time}</span>
          </li>
        ))}
      </ul>
      <div className={k.backdrop} aria-hidden="true" style={{ zIndex: z.backdrop }} />
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId} className={k.surface} style={{ zIndex: z.dialog, top: 44 }}>
        <h2 id={titleId} style={{ margin: 0, fontSize: 15 }}>Đổi giờ đăng</h2>
        <p id={descId} style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Ra mắt khoá IELTS: 09:00 → 10:30, 02/12</p>
        <div className={k.row} style={{ marginTop: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13 }}>Huỷ</button>
          <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13 }}>Lưu giờ mới</button>
        </div>
      </div>
    </div>
  );
}

/** Sai: header 9999 "cho chắc", dialog 100. Nền tối không che được header, "+ Tạo bài" vẫn sáng như còn bấm được. */
export function Wrong() {
  return <Schedule z={{ header: 9999, backdrop: 50, dialog: 100 }} />;
}

/** Đúng: mọi z-index lấy từ thang Z. Lớp phủ và dialog cao hơn header dính. */
export function Right() {
  return <Schedule z={{ header: Z.sticky, backdrop: Z.overlay, dialog: Z.modal }} />;
}
```

Nguồn: [ibelick/skills — baseline-ui (Layout: fixed z-index scale)](https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md) · [Bootstrap 5.3 — Z-index](https://getbootstrap.com/docs/5.3/layout/z-index/) · [MDN — Stacking context](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context)
