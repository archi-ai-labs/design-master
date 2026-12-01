import { useId, useState } from "react";
import { k } from "../demos/_kit";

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
