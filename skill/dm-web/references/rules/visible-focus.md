<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# visible-focus — Luôn thấy focus bàn phím đang ở đâu
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Phần tử đang nhận focus bàn phím luôn có vòng focus nhìn thấy rõ (:focus-visible). Không xoá outline mà không thay bằng gì. Focus không bị header dính hay lớp phủ che hết.

- **Liên quan:** `keyboard-reachable`, `contrast-aa`, `custom-dropdown`, `input-focus-ring`

## Quy tắc
- Mọi nút, link, ô nhập, dropdown tự vẽ có kiểu focus riêng qua `:focus-visible`.
- Không viết `outline: none` (hay `outline: 0`) nếu không đặt vòng focus khác thay vào.
- Nên: vòng liền 2 px, cách mép 2 px, tương phản ≥ 3:1 giữa lúc có và không có focus (mức AAA, dùng làm chuẩn nội bộ).
- Phần tử đang focus không được bị header dính, footer dính hay banner che hết. Dùng `scroll-padding-top` bằng chiều cao header.
- Dropdown tự vẽ: mục đang trỏ (`aria-activedescendant`) cũng phải có nền nhấn nhìn thấy được.

## Vì sao
Người dùng bàn phím không có con trỏ chuột; vòng focus là thứ duy nhất cho họ biết nhấn Enter sẽ bấm vào đâu. Xoá viền focus cho đẹp là bắt họ đoán mò, và một lần Enter nhầm có thể duyệt sai bài. Dùng `:focus-visible` thì người dùng chuột không thấy vòng khi bấm, nên không có lý do để xoá.

## Sai và đúng
**Sai:** Thẻ "Bài ra mắt khoá học" với link "Xem bản nháp" và hai nút "Yêu cầu sửa", "✓ Duyệt bài". Phím Tab đang được nhấn nhưng CSS đã xoá outline: không thấy focus nằm ở đâu.
**Đúng:** Cùng thẻ, cùng thao tác Tab. Mỗi lần nhấn, vòng xanh 2 px nhảy từ "Xem bản nháp" sang "Yêu cầu sửa" rồi "✓ Duyệt bài".
**Tại sao khác:** Người dùng bàn phím thấy ngay mình đang đứng ở đâu trước khi nhấn Enter. Bản Sai vẫn di chuyển focus, chỉ là không ai nhìn thấy.

## Ngoại lệ
- Không có ngoại lệ cho phần tử dùng được bằng bàn phím.
- Điều khiển để nguyên kiểu trình duyệt thì giữ vòng focus mặc định của trình duyệt; chỉ cần không xoá nó.

## Cách kiểm
- Mở trang, bấm vào thanh địa chỉ rồi nhấn Tab liên tục.
- Mỗi lần nhấn: thấy rõ vòng focus trên đúng một phần tử.
- Tìm `outline: none` và `outline: 0` trong CSS: mỗi chỗ phải có kiểu `:focus-visible` thay thế.
- Cuộn trang có header dính rồi Tab ngược lên: phần tử focus không bị header che hết.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useState } from "react";
import { k } from "../demo-kit";

/**
 * Demo giả lập người dùng nhấn Tab: mỗi nhịp, phần tử kế tiếp nhận "focus bàn phím" (data-demo-focus).
 * Không gọi focus() thật để hai khung Sai/Đúng không giành focus của trang.
 * Code thật chỉ cần quy tắc :focus-visible trong <style> của bản Đúng.
 */
const STEPS = 3;
function useTabbing() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % (STEPS + 1)), 1100);
    return () => clearInterval(t);
  }, []);
  return i; // 0..2 = đang focus phần tử thứ i, 3 = nghỉ
}

function Card({ scope }: { scope: string }) {
  const at = useTabbing();
  const f = (n: number) => (at === n ? { "data-demo-focus": "" } : {});
  return (
    <div className={scope} style={{ padding: 16, display: "grid", gap: 12, alignContent: "start" }}>
      <section className={k.card} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <h2 style={{ margin: 0, flex: 1, fontSize: 14 }}>Bài ra mắt khoá học</h2>
          <span style={{ padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", fontSize: 12, fontWeight: 600 }}>
            <span aria-hidden="true" style={{ color: "var(--k-warn)" }}>◷ </span>Chờ duyệt
          </span>
        </div>
        <a href="/lich-dang/ra-mat-khoa-hoc" onClick={(e) => e.preventDefault()} {...f(0)}
          style={{ justifySelf: "start", color: "var(--k-accent)", textDecoration: "underline", textUnderlineOffset: 2, borderRadius: 4 }}>Xem bản nháp</a>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button type="button" className={k.btnGhost} {...f(1)} style={{ padding: "8px 12px", fontSize: 13 }}>Yêu cầu sửa</button>
          <button type="button" className={k.btn} {...f(2)} style={{ padding: "8px 12px", fontSize: 13 }}><span aria-hidden="true">✓ </span>Duyệt bài</button>
        </div>
      </section>
      <p aria-hidden="true" className={k.muted} style={{ margin: 0, color: "#5b6170", display: "flex", alignItems: "center", gap: 6 }}>
        <kbd style={{ padding: "2px 6px", borderRadius: 4, border: "1px solid var(--k-line)", background: at < STEPS ? "var(--k-fg)" : "var(--k-bg)", color: at < STEPS ? "#fff" : "var(--k-fg)", fontFamily: "inherit", fontSize: 12 }}>Tab ⇥</kbd>
        Đang nhấn Tab qua các nút
      </p>
    </div>
  );
}

/** Sai: CSS xoá viền focus (outline: none). Nhấn Tab, focus vẫn đi qua từng nút nhưng không thấy nó ở đâu. */
export function Wrong() {
  return (
    <>
      <style>{`.vf-wrong a:focus, .vf-wrong button:focus { outline: none; }`}</style>
      <Card scope="vf-wrong" />
    </>
  );
}

/** Đúng: vòng focus 2px màu nhấn, cách mép 2px, chỉ hiện khi dùng bàn phím (:focus-visible). */
export function Right() {
  return (
    <>
      <style>{`.vf-right a:focus-visible, .vf-right button:focus-visible, .vf-right [data-demo-focus] { outline: 2px solid var(--k-accent); outline-offset: 2px; }`}</style>
      <Card scope="vf-right" />
    </>
  );
}
```

Nguồn: [WCAG 2.2 Understanding 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [WCAG 2.2 Understanding 2.4.13 Focus Appearance (AAA, tham khảo cỡ vòng)](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
