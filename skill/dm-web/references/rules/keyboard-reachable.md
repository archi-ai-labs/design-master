<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# keyboard-reachable — Làm được mọi thứ bằng bàn phím, đúng thứ tự
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Mọi chức năng dùng được bằng bàn phím. Thứ có thể bấm là <button> hoặc <a href>, không phải <div onClick>. Thứ tự Tab theo thứ tự đọc; không dùng tabindex dương.

- **Liên quan:** `visible-focus`, `link-vs-button`, `custom-dropdown`, `confirm-delete-and-edit`, `drag-reorder`, `carousel-snap-drag`, `gesture-has-alternative`


## Quy tắc
- Thứ bấm được dùng phần tử gốc: `<button>` cho hành động, `<a href>` cho điều hướng. Không gắn `onClick` lên `<div>`, `<span>`, `<li>`, `<tr>`.
- Bắt buộc phải dùng phần tử khác (widget tự vẽ): thêm vai trò ARIA, `tabindex="0"` và xử lý phím như mẫu WAI-ARIA tương ứng.
- Không dùng `tabindex` dương (1, 2, 3…). Thứ tự Tab đi theo thứ tự trong DOM; sắp DOM theo thứ tự đọc.
- Dialog, menu, dropdown mở ra phải nằm ngay sau nút mở nó trong thứ tự Tab, hoặc nhận focus khi mở. Đóng lại thì focus về nút đã mở.
- Thao tác kéo–thả, vuốt, rê chuột phải có cách làm tương đương bằng phím (nút ↑↓, menu "Chuyển tới…").

## Vì sao
Người không dùng được chuột (người dùng trình đọc màn hình, người bị run tay, người quen phím) chỉ làm được những gì Tab tới được. Một `<div onClick>` trông như nút nhưng với họ là không tồn tại. Thứ tự Tab nhảy lung tung làm họ mất dấu đang ở đâu trên trang.

## Sai và đúng
**Sai:** "Lịch đăng tuần này" có nút "+ Tạo bài" và tiêu đề hai bài làm bằng `<div>`/`<span>` có `onClick`: Tab không tới (⊘). Hai nút ✎ có `tabIndex` dương, nên Tab vào ✎ của bài thứ hai trước bài thứ nhất.
**Đúng:** Cùng màn hình. "+ Tạo bài" là `<button>`, tiêu đề bài là `<a href>`, ✎ là `<button>` không có `tabIndex`. Tab đi 1 → 5 đúng thứ tự đọc.
**Tại sao khác:** Nhìn hai bản gần giống hệt nhau; khác biệt chỉ lộ ra khi cất chuột đi. Phần tử gốc cho sẵn Tab, Enter, Space và vai trò đúng mà không cần viết thêm.

## Ngoại lệ
- Thao tác mà đường đi của tay chính là dữ liệu (vẽ tay, ký tên) được miễn. Kéo để sắp xếp hay thả vào ô thì không được miễn.
- Phần tử bị vô hiệu không cần nhận focus.

## Cách kiểm
- Cất chuột. Bấm vào thanh địa chỉ rồi nhấn Tab qua hết trang.
- Mỗi thứ bấm được bằng chuột đều Tab tới được và chạy bằng Enter (nút thì cả Space).
- Thứ tự Tab theo thứ tự đọc: trên xuống, trái sang phải, không nhảy cóc.
- Mở dialog bằng phím: focus vào trong dialog; Esc đóng; focus quay về nút đã mở.
- Tìm `tabIndex={1`, `tabindex="2"`… và `onClick` trên `div`/`span`: phải không còn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const POSTS = ["Bài ra mắt khoá học", "Video hậu trường"];

/** Huy hiệu chú thích: số = thứ tự khi nhấn Tab, ⊘ = Tab không tới. Chỉ để minh hoạ. */
function Order({ n }: { n: number | null }) {
  return (
    <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 999, flex: "none", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 700,
      background: n ? "var(--k-fg)" : "var(--k-bg)", color: n ? "#fff" : "var(--k-danger)", border: n ? 0 : "1px solid var(--k-danger)" }}>{n ?? "⊘"}</span>
  );
}

const btnLook = { padding: "7px 12px", fontSize: 13 } as const;
const editLook = { width: 32, height: 32, border: 0, background: "none", color: "var(--k-muted)", fontSize: 15, cursor: "pointer" } as const;

function Layout({ create, title, edit }: { create: ReactNode; title: (i: number) => ReactNode; edit: (i: number) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <h2 style={{ margin: 0, flex: 1, fontSize: 14 }}>Lịch đăng tuần này</h2>
        {create}
      </div>
      <ul className={k.list}>
        {POSTS.map((p, i) => (
          <li key={p} className={k.card} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px 6px 12px" }}>
            <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 6 }}>{title(i)}</span>
            {edit(i)}
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0, color: "#5b6170" }}>Số = thứ tự khi nhấn Tab · ⊘ = Tab không tới</p>
    </div>
  );
}

/** Sai: nút tạo và tiêu đề bài là <div>/<span> có onClick (Tab không tới); hai nút sửa có tabIndex dương nên thứ tự bị đảo. */
export function Wrong() {
  return (
    <Layout
      create={<><Order n={null} /><div className={k.btn} onClick={() => {}} style={btnLook}>+ Tạo bài</div></>}
      title={(i) => <><Order n={null} /><span onClick={() => {}} style={{ fontWeight: 600, cursor: "pointer" }}>{POSTS[i]}</span></>}
      edit={(i) => <><Order n={2 - i} /><button type="button" tabIndex={2 - i} aria-label={`Sửa ${POSTS[i]}`} title={`Sửa ${POSTS[i]}`} style={editLook}>✎</button></>}
    />
  );
}

/** Đúng: phần tử gốc (<button>, <a href>), không tabIndex dương. Tab đi đúng thứ tự đọc, từ trên xuống, trái sang phải. */
export function Right() {
  return (
    <Layout
      create={<><Order n={1} /><button type="button" className={k.btn} style={btnLook}>+ Tạo bài</button></>}
      title={(i) => <><Order n={2 + i * 2} /><a href={`/schedule/post-${i + 1}`} onClick={(e) => e.preventDefault()} style={{ fontWeight: 600, color: "inherit" }}>{POSTS[i]}</a></>}
      edit={(i) => <><Order n={3 + i * 2} /><button type="button" aria-label={`Sửa ${POSTS[i]}`} title={`Sửa ${POSTS[i]}`} style={editLook}>✎</button></>}
    />
  );
}
```

Nguồn: [WCAG 2.2 Understanding 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [WCAG 2.2 Understanding 2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
