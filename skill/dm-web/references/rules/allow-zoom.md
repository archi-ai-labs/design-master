<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# allow-zoom — Không chặn phóng to trang
Di động & chạm · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Thẻ meta viewport không được chặn phóng to: không user-scalable=no, không maximum-scale nhỏ hơn 2 (kể cả maximum-scale=1). Dùng width=device-width, initial-scale=1 là đủ.

- **Liên quan:** `reflow-320`, `mobile-input-16px`, `gesture-has-alternative`, `contrast-aa`, `readable-line-length`


## Quy tắc
- Thẻ viewport chuẩn: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Không dùng `user-scalable=no` (hay `user-scalable=0`).
- Không đặt `maximum-scale` nhỏ hơn 2. `maximum-scale=1` để chống tự phóng to khi chạm vào ô nhập là sai: sửa bằng cỡ chữ ô nhập theo `mobile-input-16px`.
- Không chặn cử chỉ chụm bằng JavaScript (`touch-action: none` trên cả trang, bắt `gesturestart` rồi `preventDefault`).
- Vùng cần cử chỉ riêng (bản đồ, trình xem ảnh) chỉ chặn trong vùng đó, và vẫn có nút +/− theo `gesture-has-alternative`.

## Vì sao
Người thị lực kém chụm để phóng to mới đọc được chữ; chặn phóng to là khoá họ khỏi nội dung. WCAG 2.2 tiêu chí 1.4.4 (mức AA) yêu cầu chữ phóng được tới 200%, và quy tắc kiểm ACT của W3C đánh trượt mọi viewport có `user-scalable=no` hoặc `maximum-scale` dưới 2. MDN ghi WCAG cần tối thiểu 2×, còn cách làm tốt là cho phóng tới 5×.

## Sai và đúng
**Sai:** Trang "Lịch đăng tuần này" trên điện thoại khai `user-scalable=no, maximum-scale=1`. Chụm để phóng to: chữ vẫn nhỏ như cũ, cạnh máy hiện "Không phóng to được".
**Đúng:** Cùng trang, khai `width=device-width, initial-scale=1`. Chụm để phóng to: chữ và lịch to gấp đôi, đọc rõ từng giờ đăng.
**Tại sao khác:** Người dùng tự chọn cỡ chữ mình đọc được, trang không quyết thay họ. Nút "Chụm" trong demo mô phỏng cử chỉ hai ngón trên điện thoại.

## Ngoại lệ
- Không có ngoại lệ cho cả trang. Trò chơi hay bản đồ toàn màn chỉ chặn cử chỉ trong vùng canvas, không chặn qua thẻ viewport.

## Cách kiểm
- Xem `<head>`: thẻ viewport không có `user-scalable=no` và không có `maximum-scale` dưới 2.
- Tìm `gesturestart`, `touch-action: none` trên `html`, `body`: không có.
- Mở trang trên điện thoại thật, chụm hai ngón: trang phóng to được ít nhất gấp đôi.
- Chạy kiểm tra trợ năng tự động (axe, Lighthouse): không có lỗi "meta viewport chặn phóng to".

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState } from "react";
import { k } from "../demo-kit";

const SLOTS = [
  { time: "08:00", title: "Ra mắt khoá IELTS" },
  { time: "11:30", title: "Video hậu trường" },
  { time: "19:30", title: "Lịch thi thử tháng 12" },
  { time: "21:00", title: "Tuyển giáo viên" },
];

/** Khung điện thoại; nội dung phóng to bằng transform khi trang cho phép phóng to. */
function Phone({ zoomed }: { zoomed: boolean }) {
  return (
    <div aria-label="Màn hình điện thoại" role="img"
      style={{ width: 150, height: 228, borderRadius: 22, border: "6px solid var(--k-fg)", background: "var(--k-bg)", overflow: "hidden", flex: "none" }}>
      <div style={{ transform: zoomed ? "scale(2)" : "none", transformOrigin: "0 0", padding: 10, display: "grid", gap: 6 }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>Lịch đăng tuần này</p>
        {SLOTS.map((s) => (
          <div key={s.time} style={{ display: "flex", gap: 6, fontSize: 12, borderBottom: "1px solid var(--k-line)", paddingBottom: 4 }}>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--k-muted)" }}>{s.time}</span>
            <span>{s.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Screen({ zoomable }: { zoomable: boolean }) {
  const [tried, setTried] = useState(false);
  const zoomed = zoomable && tried;
  const meta = zoomable ? "width=device-width, initial-scale=1" : "width=device-width, user-scalable=no, maximum-scale=1";
  return (
    <div style={{ padding: 14, display: "flex", gap: 14, alignItems: "center", height: "100%", boxSizing: "border-box" }}>
      <Phone zoomed={zoomed} />
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "grid", gap: 3 }}>
          <span className={k.muted} style={{ margin: 0 }}>meta viewport</span>
          <code style={{ fontSize: 12, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 6, padding: "4px 6px", wordBreak: "break-word" }}>{meta}</code>
        </div>
        {/* Nút mô phỏng cử chỉ chụm hai ngón */}
        <button type="button" data-pinch className={k.btnGhost} aria-pressed={tried} onClick={() => setTried((t) => !t)}
          style={{ padding: "6px 10px", fontSize: 13 }}>
          🤏 {tried ? "Thả tay" : "Chụm để phóng to"}
        </button>
        <p role="status" style={{ margin: 0, minHeight: 34, fontSize: 12, color: "var(--k-muted)" }}>
          {tried ? (zoomed ? "Đã phóng to 2×" : "Không phóng to được") : "Mô phỏng cử chỉ hai ngón"}
        </p>
      </div>
    </div>
  );
}

/** Sai: user-scalable=no, maximum-scale=1 — chụm không có tác dụng. */
export function Wrong() {
  return <Screen zoomable={false} />;
}

/** Đúng: viewport không chặn phóng to — chụm thì nội dung to gấp đôi. */
export function Right() {
  return <Screen zoomable />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [W3C ACT Rule — Meta viewport allows for zoom (b4f0c3)](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/) · [WCAG 2.2 Understanding 1.4.4 Resize Text (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) · [MDN — Viewport meta element](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element)
