<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# radius-scale — Bo góc theo thang nhỏ, lồng thì bo nhỏ hơn
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Bo góc lấy từ một thang nhỏ (vd. 4, 8, 12 px, cộng tròn hẳn cho pill) và theo cỡ phần tử: thẻ bo lớn hơn nút, nút lớn hơn huy hiệu. Phần tử lồng bên trong bo nhỏ hơn hoặc bằng khung ngoài.

- **Liên quan:** `spacing-scale`, `limited-type-scale`, `gradient-for-depth`, `z-index-scale`, `equal-height-cards`


- **Nằm trong quy tắc gộp:** `design-scales`

## Quy tắc
- Khai **một thang bo góc** 2–3 bậc thành token, ví dụ `sm` 4 px, `md` 8 px, `lg` 12 px, cộng `full` (tròn hẳn) cho pill, avatar, công tắc.
- Bậc đi theo cỡ và vai trò: huy hiệu, nhãn nhỏ dùng `sm`; nút, ô nhập, khối con dùng `md`; thẻ, dialog dùng `lg`.
- Không bo lớn đồng loạt mọi thứ (16, 24 px cho cả nút, thẻ, ô nhập, huy hiệu).
- Phần tử lồng bên trong bo **nhỏ hơn hoặc bằng** khung chứa nó.
- Khi khối con nằm sát mép khung, cho hai góc đồng tâm: bo trong ≈ bo ngoài − khoảng đệm (khung 12 px, đệm 4 px thì khối con 8 px).

## Vì sao
Một bo góc lớn cho mọi thứ là dấu hiệu quen thuộc của bộ thẻ SaaS do AI dựng, và nó xoá mất thứ bậc giữa thẻ, nút và nhãn. Skill frontend-design của Anthropic liệt kê "một bo góc cho mọi thứ bất kể thứ bậc" trong các kiểu mặc định cần tránh. Material 3 dùng một thang hình dạng và gán bậc theo loại component (ô nhập bậc nhỏ nhất, chip bậc nhỏ, thẻ bậc vừa). Hướng dẫn của Vercel ghi bo của phần tử con ≤ phần tử cha và đồng tâm; góc trong bằng góc ngoài thì khoảng hở ở góc dày hơn ở cạnh, trông như lệch.

## Sai và đúng
**Sai:** Thẻ "Chiến dịch Tết" bo 24 px, khối tiến độ bên trong cũng bo 24 px dù chỉ cách mép 4 px, hai nút và huy hiệu "Đang chạy" cũng bo 24 px nên thành hình viên thuốc.
**Đúng:** Cùng thẻ, ba bậc: thẻ 12 px, khối tiến độ và hai nút 8 px (12 − 4), huy hiệu 4 px. Thanh tiến độ tròn hẳn.
**Tại sao khác:** Khoảng hở giữa thẻ và khối tiến độ đều nhau cả ở góc. Thẻ, nút và nhãn khác bậc nên đọc ra thứ bậc, thay vì mọi thứ trông như cùng một khối mềm.

## Ngoại lệ
- Thương hiệu chọn phong cách góc vuông hoặc rất tròn có chủ đích: ghi trong DESIGN.md, vẫn giữ thang và quy tắc lồng.
- Phần tử tròn theo bản chất (avatar, công tắc, thanh tiến độ, chấm trạng thái) dùng `full`, không tính là bậc của thang.
- Ảnh hay khối chạm sát mép thẻ (không có đệm) dùng đúng bo của thẻ ở hai góc chạm, góc còn lại vuông.

## Cách kiểm
- Tìm `border-radius` và `rounded-` trong code: mọi giá trị là token của thang hoặc `full`.
- Đếm số bậc bo góc đang dùng (không tính `full`): tối đa 3.
- Với mỗi khối lồng sát mép: bo trong ≤ bo ngoài, và khoảng hở ở góc nhìn đều như ở cạnh.
- Nhìn một thẻ: thẻ bo lớn nhất, nút nhỏ hơn, nhãn nhỏ nhất.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

/** Thang bo góc: 3 bậc + tròn hẳn cho pill. Bo trong = bo ngoài − đệm khi khối con nằm sát mép. */
export const RADIUS = { sm: 4, md: 8, lg: 12, full: 999 } as const;

type Radii = { card: number; inner: number; button: number; badge: number };

const PAD = 4;

function Campaign({ r }: { r: Radii }) {
  const id = useId();
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ padding: PAD, borderRadius: r.card, display: "grid", gap: 4 }}>
        <div style={{ padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Chiến dịch Tết</h2>
          <span style={{ padding: "3px 8px", borderRadius: r.badge, background: "var(--k-soft)", fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: RADIUS.full, background: "var(--k-ok)" }} />
            Đang chạy
          </span>
        </div>
        <div style={{ background: "var(--k-soft)", borderRadius: r.inner, padding: "12px 14px", display: "grid", gap: 8 }}>
          <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span>Đã đăng</span>
            <strong>8/12 bài</strong>
          </span>
          <div role="progressbar" aria-label="Tiến độ đăng bài" aria-valuemin={0} aria-valuemax={12} aria-valuenow={8} style={{ height: 6, borderRadius: RADIUS.full, background: "var(--k-line)" }}>
            <div style={{ width: "66.7%", height: "100%", borderRadius: RADIUS.full, background: "var(--k-fg)" }} />
          </div>
        </div>
        <div style={{ padding: "8px 10px 10px", display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13, borderRadius: r.button }}>Xem lịch</button>
          <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13, borderRadius: r.button }}>Thêm bài</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: bo 24 px cho mọi thứ. Khối tiến độ cách mép 4 px mà vẫn bo 24 px; nút và huy hiệu thành viên thuốc. */
export function Wrong() {
  return <Campaign r={{ card: 24, inner: 24, button: 24, badge: 24 }} />;
}

/** Đúng: thẻ 12, khối con và nút 8 (= 12 − 4), huy hiệu 4. */
export function Right() {
  return <Campaign r={{ card: RADIUS.lg, inner: RADIUS.lg - PAD, button: RADIUS.md, badge: RADIUS.sm }} />;
}
```

Nguồn: [Vercel — Web Interface Guidelines (Design: nested radii)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Android Developers — Material 3 Shapes (shape scale)](https://developer.android.com/reference/kotlin/androidx/compose/material3/Shapes) · [Anthropic skills — frontend-design (một bo góc cho mọi thứ)](https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/SKILL.md)
