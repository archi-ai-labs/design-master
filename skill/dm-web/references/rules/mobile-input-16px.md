<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# mobile-input-16px — Chữ trong ô nhập trên mobile từ 16px
Di động & chạm · Hướng dẫn sử dụng (usage guideline) · nên

> Trên màn hình điện thoại, chữ trong input và textarea có font-size ≥ 16px, để Safari iOS không tự phóng to trang khi chạm vào ô. Không sửa bằng cách chặn phóng to.

- **Liên quan:** `allow-zoom`, `right-input-type`, `limited-type-scale`, `aligned-form-grid`


## Quy tắc
- Ở bề rộng điện thoại, chữ trong `input` và `textarea` (kể cả ô gõ để lọc trong dropdown tự vẽ) có `font-size` **≥ 16px**.
- Đặt trong media query cho màn hẹp nếu bản máy tính muốn ô nhỏ hơn, vd. `@media (max-width: 640px) { input, textarea { font-size: 16px } }`.
- Không dùng `maximum-scale=1` hay `user-scalable=no` để chặn việc tự phóng to: cách đó chặn luôn người cần phóng to, sai `allow-zoom`.
- Không thu nhỏ chữ bằng `transform: scale()` để giả cỡ 16px.
- Chiều cao ô và khoảng cách vẫn theo thang chung (`limited-type-scale`, `aligned-form-grid`); chỉ cỡ chữ trong ô cần lên 16px.

## Vì sao
Safari trên iPhone tự phóng to cả trang khi chạm vào ô có chữ nhỏ hơn 16px, làm người dùng mất bố cục và phải tự thu nhỏ lại sau khi gõ. CSS-Tricks ghi ngưỡng cụ thể: ô 16px trở lên thì không phóng, từ 15px trở xuống thì trang phóng vào ô. Đặt chữ đủ 16px sửa được việc này mà vẫn giữ quyền phóng to của người dùng.

## Sai và đúng
**Sai:** Trang bài "Ra mắt khoá IELTS" trên điện thoại, ô "Viết bình luận" chữ 14px. Chạm vào ô: cả trang phóng to vào ô, tiêu đề và nút Gửi bị đẩy ra ngoài màn.
**Đúng:** Cùng trang, ô "Viết bình luận" chữ 16px. Chạm vào ô: trang giữ nguyên, vẫn thấy tiêu đề, ô và nút Gửi.
**Tại sao khác:** Người dùng gõ xong là thấy ngay nút Gửi, không phải chụm thu nhỏ để tìm lại. Phần phóng to trong demo mô phỏng hành vi của Safari iOS, trình duyệt máy tính không làm vậy.

## Ngoại lệ
- Màn chỉ dùng trên máy tính (công cụ quản trị nội bộ): ô được nhỏ hơn 16px.
- Ô chỉ đọc hoặc không bao giờ nhận focus (hiển thị giá trị): không áp dụng.

## Cách kiểm
- DevTools giả lập điện thoại: chọn từng input, textarea, xem `font-size` đã tính ≥ 16px.
- Mở trên iPhone thật bằng Safari, chạm vào từng ô: trang không tự phóng to.
- Xem thẻ viewport: không có `maximum-scale=1` hay `user-scalable=no` dùng để che lỗi này.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState } from "react";
import { k } from "../demo-kit";

/**
 * Trang bài trên điện thoại. Khi ô có chữ < 16px nhận focus, mô phỏng Safari iOS phóng to cả trang vào ô
 * (transform trên khung, không phải hành vi của trình duyệt đang xem demo).
 */
function PostPage({ inputFont }: { inputFont: 14 | 16 }) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const autoZoom = focused && inputFont < 16;
  return (
    <div style={{ padding: 14, display: "flex", gap: 14, alignItems: "center", height: "100%", boxSizing: "border-box" }}>
      <div style={{ width: 168, height: 228, borderRadius: 22, border: "6px solid var(--k-fg)", background: "var(--k-bg)", overflow: "hidden", flex: "none" }}>
        <div style={{ transform: autoZoom ? "scale(1.6)" : "none", transformOrigin: "20% 85%", height: "100%", padding: 10, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 6 }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>Ra mắt khoá IELTS</p>
          <p style={{ margin: 0, fontSize: 12, color: "var(--k-muted)" }}>Khai giảng 05/12, lớp tối thứ 3–5.</p>
          <div style={{ flex: 1 }} />
          <label htmlFor={`${id}-c`} style={{ fontSize: 12, fontWeight: 600 }}>Viết bình luận</label>
          <div style={{ display: "flex", gap: 4 }}>
            <input id={`${id}-c`} name="comment" className={k.input} placeholder="VD: Còn chỗ không?"
              onFocus={() => setFocused(true)}
              // Giữ trạng thái khi focus chuyển sang khung demo bên cạnh (autoplay chạy cả hai bản cùng lúc)
              onBlur={(e) => { if (!e.relatedTarget) setFocused(false); }}
              style={{ fontSize: inputFont, padding: "5px 7px", minWidth: 0 }} />
            <button type="button" className={k.btn} style={{ padding: "5px 8px", fontSize: 12, background: "var(--k-fg)" }}>Gửi</button>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <code style={{ fontSize: 12, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 6, padding: "4px 6px" }}>
          input {"{"} font-size: {inputFont}px {"}"}
        </code>
        <p role="status" style={{ margin: 0, minHeight: 34, fontSize: 12, color: "var(--k-muted)" }}>
          {focused ? (autoZoom ? "iPhone tự phóng to trang" : "Trang giữ nguyên") : "Chạm vào ô bình luận"}
        </p>
      </div>
    </div>
  );
}

/** Sai: chữ trong ô 14px — Safari iOS phóng to trang khi chạm vào ô. */
export function Wrong() {
  return <PostPage inputFont={14} />;
}

/** Đúng: chữ trong ô 16px — trang giữ nguyên khi chạm. */
export function Right() {
  return <PostPage inputFont={16} />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [CSS-Tricks — 16px or Larger Text Prevents iOS Form Zoom](https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/)
