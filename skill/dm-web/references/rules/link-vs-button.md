<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# link-vs-button — Đi tới là link, làm việc là nút
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · nên

> Đi tới trang hoặc địa chỉ khác dùng <a href> với URL thật, trông như link. Làm một việc tại chỗ (lưu, duyệt, mở dialog, xoá) dùng <button>, trông như nút. Không đổi vai cho nhau.

- **Liên quan:** `keyboard-reachable`, `url-keeps-state`, `one-primary-action`, `clear-breadcrumb`


## Quy tắc
- **Điều hướng** (mở trang chi tiết, sang tab là trang riêng, về danh sách): `<a href="/đường-dẫn-thật">`. Trong React dùng component Link của router, vẫn ra `<a href>`.
- **Hành động** (lưu, duyệt, gửi, mở dialog, xoá, bật tắt): `<button type="button">` (hoặc `type="submit"` trong form).
- Không dùng `<a href="#">` hay `href="javascript:void(0)"` cho hành động. Không dùng `<button onClick={() => router.push(…)}>` cho điều hướng.
- Hình thức theo vai: link trông như link (chữ, gạch chân hoặc nằm trong menu), nút trông như nút. Ngoại lệ: CTA điều hướng chính được phép trông như nút, nhưng vẫn là `<a href>`.

## Vì sao
Link thật cho người dùng những thứ họ quen: mở tab mới, sao chép đường dẫn, đánh dấu trang, nút Back. Nút giả làm link mất hết những thứ đó, còn link giả làm nút thì Space không bấm được và trình đọc màn hình báo sai vai trò. Trình duyệt chỉ làm đúng khi phần tử nói thật nó là gì.

## Sai và đúng
**Sai:** Thẻ "Bài ra mắt khoá học" có "Xem chi tiết →" là `<button onClick>` dạng nút đặc, còn "Duyệt bài" là `<a href="#">` dạng chữ gạch chân. Không mở được chi tiết ở tab mới; bấm Duyệt bằng Space không chạy.
**Đúng:** Cùng thẻ. "Xem chi tiết →" là `<a href="/schedule/…">` dạng link; "✓ Duyệt bài" là `<button>` dạng nút đặc.
**Tại sao khác:** Hình thức khớp với việc xảy ra khi bấm: link đưa đi nơi khác, nút làm việc tại chỗ. Người dùng đoán đúng trước khi bấm, và trình duyệt cho đủ tính năng của từng loại.

## Ngoại lệ
- CTA chính dẫn sang trang khác ("Bắt đầu", "Lên lịch đăng →") được trông như nút, nhưng vẫn là `<a href>`.
- Nút ‹ quay lại trong breadcrumb là điều hướng: dùng `<a href>` tới trang cha, dù trông như nút tròn (xem `clear-breadcrumb`).
- Tab đổi khung nội dung trong trang theo mẫu tablist (`role="tab"`) thì theo mẫu đó; tab đang chọn vẫn ghi vào URL (xem `url-keeps-state`).

## Cách kiểm
- Bấm chuột giữa (hoặc Cmd/Ctrl + bấm) vào mọi thứ dẫn sang trang khác: phải mở được tab mới.
- Rê chuột lên đó: góc dưới trình duyệt hiện đường dẫn thật.
- Tìm `href="#"`, `javascript:void` và `onClick` có `router.push` / `navigate(` trên `<button>`: phải không còn.
- Tab tới một nút hành động, nhấn Space: hành động chạy.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const linkLook = { color: "var(--k-accent)", textDecoration: "underline", textUnderlineOffset: 2, fontSize: 14 } as const;
const btnLook = { padding: "9px 14px", fontSize: 13 } as const;

/** Chú thích phần tử HTML bên dưới mỗi điều khiển. Chỉ để minh hoạ. */
function Tag({ children }: { children: ReactNode }) {
  return <code aria-hidden="true" style={{ fontSize: 12, color: "#5b6170", fontFamily: "ui-monospace, Menlo, monospace" }}>{children}</code>;
}

function Card({ nav, act }: { nav: ReactNode; act: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} style={{ display: "grid", gap: 12, padding: 16 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 style={{ margin: 0, fontSize: 14 }}>Bài ra mắt khoá học</h2>
          <span className={k.muted}>Facebook · 9:00 thứ Hai</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          {nav}
          {act}
        </div>
      </section>
    </div>
  );
}

/** Sai: mở trang chi tiết bằng <button onClick> (trông như nút), duyệt bài bằng <a href="#"> (trông như link). */
export function Wrong() {
  return (
    <Card
      nav={<span style={{ display: "grid", gap: 4 }}><button type="button" className={k.btn} style={btnLook} onClick={() => { /* router.push("/schedule/…") */ }}>Xem chi tiết →</button><Tag>{"<button onClick>"}</Tag></span>}
      act={<span style={{ display: "grid", gap: 4, justifyItems: "end" }}><a href="#" style={linkLook} onClick={(e) => e.preventDefault()}>Duyệt bài</a><Tag>{'<a href="#">'}</Tag></span>}
    />
  );
}

/** Đúng: đi tới trang khác là <a href> có URL thật, trông như link; làm một việc tại chỗ là <button>, trông như nút. */
export function Right() {
  return (
    <Card
      nav={<span style={{ display: "grid", gap: 4 }}><a href="/schedule/course-launch" style={linkLook} onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */}>Xem chi tiết <span aria-hidden="true">→</span></a><Tag>{'<a href="/schedule/…">'}</Tag></span>}
      act={<span style={{ display: "grid", gap: 4, justifyItems: "end" }}><button type="button" className={k.btn} style={btnLook}><span aria-hidden="true">✓</span> Duyệt bài</button><Tag>{"<button>"}</Tag></span>}
    />
  );
}
```

Nguồn: [MDN — <a>: links used as buttons](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a) · [MDN — ARIA button role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/button_role)
