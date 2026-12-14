<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# contrast-aa — Chữ và điều khiển đủ tương phản (AA)
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Chữ thường đạt tương phản ≥ 4.5:1 với nền, chữ lớn ≥ 3:1. Viền ô nhập, icon điều khiển và trạng thái đạt ≥ 3:1. Không dùng chữ xám nhạt cho thanh lịch.

- **Liên quan:** `not-color-alone`, `mostly-neutral-color`, `example-placeholder`, `visible-focus`


## Quy tắc
- Chữ thường (dưới 24px, hoặc dưới 18.5px nếu đậm): tương phản **≥ 4.5:1** với nền ngay sau nó.
- Chữ lớn (từ 24px, hoặc từ 18.5px đậm): **≥ 3:1**.
- Áp dụng cho cả chữ phụ, ngày giờ, placeholder "VD: …", chữ trong huy hiệu, chữ trên nút.
- Phần nhìn để nhận ra điều khiển (viền ô nhập, icon của nút chỉ có icon, vạch bật/tắt) và phần đồ hoạ cần để hiểu (đường biểu đồ): **≥ 3:1** với màu kề bên.
- Đo trên nền thật: chữ xám đạt trên nền trắng có thể trượt trên nền xám nhạt của trang.
- Màu trung tính vẫn dùng như cũ; chỉ chọn bậc xám đủ đậm.

## Vì sao
Chữ xám nhạt trông thanh lịch trên màn hình đẹp của người thiết kế, nhưng người mắt kém, màn rẻ hay đứng ngoài nắng sẽ không đọc được. Ngưỡng 4.5:1 là mức WCAG AA đặt ra để người thị lực kém vẫn đọc được. Viền ô nhập quá nhạt thì người dùng không thấy chỗ để gõ.

## Sai và đúng
**Sai:** Ô "Tìm bài" và danh sách bài, chữ phụ "Facebook · 9:00 thứ Hai" màu #b4b8c2 (1.99:1), placeholder và icon ✎ màu #c2c6ce (1.71:1), viền ô #eceef2 (1.16:1). Nhìn sạch nhưng gần như biến mất.
**Đúng:** Cùng bố cục. Chữ phụ, placeholder và icon ✎ màu #6b7180 (4.88:1), viền ô #868b97 (3.41:1), tiêu đề #16181d (17.76:1). Tất cả đo trên nền trắng.
**Tại sao khác:** Màn hình vẫn trung tính và nhẹ, nhưng mọi chữ đều đọc được và ô nhập có ranh giới rõ. Khác biệt chỉ là chọn bậc xám đậm hơn một nấc.

## Ngoại lệ
- Nút và ô đang bị vô hiệu (disabled) không cần đạt ngưỡng.
- Logo, tên thương hiệu, chữ thuần trang trí hoặc nằm trong ảnh có nhiều nội dung khác: không cần đạt.
- Đường kẻ chia dòng thuần trang trí không cần 3:1, miễn là thành phần vẫn nhận ra được nhờ thứ khác.
- Điều khiển để nguyên kiểu mặc định của trình duyệt (tác giả không chỉnh) không thuộc phạm vi 1.4.11.

## Cách kiểm
- Mở DevTools, chọn chữ phụ: bảng màu hiện tỉ lệ tương phản, phải ≥ 4.5 (chữ lớn ≥ 3).
- Làm tương tự với placeholder, chữ trong huy hiệu, chữ trên nút.
- Đo viền ô nhập và icon của nút chỉ có icon với nền kề bên: phải ≥ 3.
- Đổi nền sang màu thật của trang (thẻ trắng hay nền xám) rồi đo lại.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

/**
 * Tỉ lệ đo trên nền trắng (#fff), công thức WCAG:
 * Sai:  chữ phụ #b4b8c2 = 1.99:1, placeholder + icon #c2c6ce = 1.71:1, viền ô #eceef2 = 1.16:1
 * Đúng: chữ phụ, placeholder, icon #6b7180 = 4.88:1, viền ô #868b97 = 3.41:1, chữ chính #16181d = 17.76:1
 */
const PALE = { meta: "#b4b8c2", hint: "#c2c6ce", border: "#eceef2" };
const SOLID = { meta: "#6b7180", hint: "#6b7180", border: "#868b97" };

const POSTS = [
  { title: "Bài ra mắt khoá học", meta: "Facebook · 9:00 thứ Hai" },
  { title: "Video hậu trường", meta: "TikTok · 19:30 thứ Tư" },
];

function Screen({ c, scope }: { c: typeof PALE; scope: string }) {
  return (
    <div className={scope} style={{ position: "absolute", inset: 0, background: "#fff", padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <style>{`.${scope} input::placeholder { color: ${c.hint}; opacity: 1; } .${scope} input:focus-visible, .${scope} button:focus-visible { outline: 2px solid var(--k-accent); outline-offset: 1px; }`}</style>
      <label style={{ display: "grid", gap: 4 }}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>Tìm bài</span>
        <input className={k.input} placeholder="VD: ra mắt" style={{ borderColor: c.border }} />
      </label>
      <ul className={k.list} style={{ gap: 8 }}>
        {POSTS.map((p) => (
          <li key={p.title} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid var(--k-line)" /* đường kẻ trang trí: không cần 3:1 */ }}>
            <div style={{ flex: 1, display: "grid", gap: 2 }}>
              <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{p.title}</h2>
              <span style={{ fontSize: 12, color: c.meta }}>{p.meta}</span>
            </div>
            <button type="button" aria-label={`Sửa ${p.title}`} title={`Sửa ${p.title}`}
              style={{ width: 32, height: 32, border: 0, background: "none", color: c.hint, fontSize: 16, cursor: "pointer" }}>✎</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: chữ phụ, placeholder, icon và viền ô đều xám nhạt "cho thanh lịch": 1.2–2:1, không đạt. */
export function Wrong() {
  return <Screen c={PALE} scope="ca-wrong" />;
}

/** Đúng: cùng bố cục, chữ phụ / placeholder / icon ≥ 4.5:1, viền ô nhập ≥ 3:1. */
export function Right() {
  return <Screen c={SOLID} scope="ca-right" />;
}
```

Nguồn: [WCAG 2.2 Understanding 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 2.2 Understanding 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
