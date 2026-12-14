<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# recognizable-icons — Icon phải nhận ra ngay
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · bắt buộc

> Icon điều khiển phải nhận ra ngay: ưu tiên chevron, mũi tên đơn giản hơn glyph mơ hồ như panel-left. Thu gọn sidebar là nút chevron tròn ở giữa mép sidebar, không phải icon nhỏ ở góc.

- **Liên quan:** `icon-first`, `sidebar-collapse`, `control-beside-target`


- **Nằm trong quy tắc gộp:** `icon-use`

## Quy tắc
- Icon trên nút điều khiển phải **nhận ra ngay**, không cần đoán. Ưu tiên chevron và mũi tên đơn giản (‹ › ▾) hơn glyph mơ hồ như icon "panel-left" (hình chữ nhật có một vạch dọc).
- **Thu gọn sidebar** dùng nút **chevron tròn đặt ở giữa mép sidebar**:
  - nút tròn có viền, nằm vắt qua mép phải sidebar, ngang giữa chiều cao;
  - chevron chỉ hướng sidebar sẽ đi: ‹ khi đang mở (thu vào), › khi đang thu (mở ra);
  - `aria-label` đổi theo trạng thái ("Thu gọn thanh bên" / "Mở rộng thanh bên"), có `aria-expanded` và `aria-controls` trỏ tới sidebar.
- Không dùng icon nhỏ ở góc sidebar cho việc này.

## Vì sao
Icon panel-left là ký hiệu riêng của vài công cụ thiết kế. Phần lớn người dùng nhìn vào thấy một hình chữ nhật, không đoán được bấm vào sẽ ra sao. Chevron thì ai cũng hiểu: nó chỉ hướng, bấm vào là thứ đó đi theo hướng ấy. Đặt nút ở giữa mép sidebar thì nút nằm ngay trên ranh giới sẽ dịch chuyển, nên vị trí cũng nói lên nó điều khiển cái gì. Icon nhỏ ở góc vừa khó thấy, vừa khó bấm.

## Sai và đúng
**Sai:** Icon panel-left 14px màu xám ở góc trên sidebar. Phải rê chuột mới biết nó làm gì, và khó bấm trúng.
**Đúng:** Nút tròn có chevron ‹ vắt qua giữa mép phải sidebar. Bấm vào thì sidebar thu thành dải icon, chevron quay thành ›.
**Tại sao khác:** Hướng của chevron và vị trí trên mép sidebar cho biết ngay nút làm gì, không cần đọc tooltip. Sau khi thu gọn, cùng nút đó ở cùng chỗ để mở lại.

## Ngoại lệ
- Icon đã là quy ước chung (✕ đóng, ⋯ thêm, kính lúp tìm kiếm) thì dùng bình thường.
- Không có icon nào nhận ra ngay thì dùng chữ, xem `icon-first`.
- Có thể thêm phím tắt (ví dụ `[`) cho thu gọn sidebar, nhưng không thay được nút.

## Cách kiểm
- Che chữ và tooltip, hỏi một người chưa dùng sản phẩm: mỗi icon điều khiển làm gì? Icon nào phải đoán thì đổi.
- Sidebar: nút thu gọn nằm giữa mép, là chevron, đổi hướng theo trạng thái.
- Bàn phím: Tab tới được nút thu gọn; trình đọc màn hình đọc đúng nhãn và trạng thái mở/đóng.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ReactNode } from "react";

const ICON: Record<string, string> = {
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  post: "M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v4h4M9 12h6M9 16h6",
  channel: "M4 10v4h3l6 4V6l-6 4zM17 9a4 4 0 0 1 0 6",
  chart: "M5 20V11M11 20V5M17 20v-6M3 20h18",
  /** Glyph mơ hồ: hình chữ nhật có vạch dọc */
  panel: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM10 4v16",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
};
const MENU = [
  { label: "Lịch đăng", icon: "calendar" },
  { label: "Bài viết", icon: "post" },
  { label: "Kênh", icon: "channel" },
  { label: "Báo cáo", icon: "chart" },
];

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[d]} />
    </svg>
  );
}

/** Sidebar + vùng nội dung. `toggle` là nút thu gọn, mỗi bản đặt một kiểu. */
function Shell({ id, collapsed, inside, edge }: { id: string; collapsed: boolean; inside?: ReactNode; edge?: ReactNode }) {
  return (
    <div style={{ position: "relative", display: "flex", height: "100%" }}>
      <nav id={id} aria-label="Điều hướng chính"
        style={{ position: "relative", width: collapsed ? 56 : 168, flex: "none", background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", padding: "12px 8px", boxSizing: "border-box" }}>
        {inside}
        <ul style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "grid", gap: 2 }}>
          {MENU.map((m, i) => (
            <li key={m.label}>
              <a href="#" onClick={(e) => e.preventDefault()} aria-current={i === 0 ? "page" : undefined} aria-label={collapsed ? m.label : undefined} title={collapsed ? m.label : undefined}
                style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : undefined, gap: 10, padding: "8px 10px", borderRadius: 8, fontSize: 14, color: "var(--k-fg)", textDecoration: "none", fontWeight: i === 0 ? 600 : 400, background: i === 0 ? "var(--k-line)" : undefined }}>
                <Icon d={m.icon} />
                {!collapsed && m.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {edge && <div style={{ position: "absolute", top: "50%", left: collapsed ? 56 : 168, transform: "translate(-50%, -50%)", zIndex: 2 }}>{edge}</div>}
      <div style={{ flex: 1, padding: 16 }}>
        <strong style={{ fontSize: 15 }}>Lịch đăng</strong>
        <p className="k-muted">Tuần 48 · 6 bài</p>
      </div>
    </div>
  );
}

/** Sai: icon panel-left nhỏ, xám, ở góc sidebar — phải đoán, khó bấm trúng. */
export function Wrong() {
  const id = useId();
  const [collapsed, setCollapsed] = useState(false);
  const label = collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên";
  return (
    <Shell id={id} collapsed={collapsed} inside={
      <button type="button" aria-label={label} title={label} aria-expanded={!collapsed} aria-controls={id} onClick={() => setCollapsed((c) => !c)}
        style={{ position: "absolute", top: 8, right: 8, padding: 2, border: 0, background: "none", color: "var(--k-muted)", cursor: "pointer", display: "inline-flex" }}>
        <Icon d="panel" size={14} />
      </button>
    } />
  );
}

/** Đúng: nút tròn có chevron vắt qua giữa mép sidebar, chevron đổi hướng theo trạng thái. */
export function Right() {
  const id = useId();
  const [collapsed, setCollapsed] = useState(false);
  const label = collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên";
  return (
    <Shell id={id} collapsed={collapsed} edge={
      <button type="button" aria-label={label} title={label} aria-expanded={!collapsed} aria-controls={id} onClick={() => setCollapsed((c) => !c)}
        style={{ width: 26, height: 26, borderRadius: 999, border: "1px solid var(--k-line)", background: "var(--k-bg)", color: "var(--k-fg)", boxShadow: "0 1px 3px rgb(16 24 40 / .12)", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}>
        <Icon d={collapsed ? "right" : "left"} size={14} />
      </button>
    } />
  );
}
```
