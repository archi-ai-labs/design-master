<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# home-link-distinct — Link home/workspace khác hẳn mục menu
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Link home/workspace cấp cao nhất phải khác hẳn các mục menu: có màu riêng, tách khỏi danh sách bên dưới, không trông như một mục menu nữa. Đã đăng nhập thì logo đưa về trang đầu của khu đang ở, không ra trang giới thiệu.

- **Liên quan:** `selected-is-neutral`, `mostly-neutral-color`, `clear-breadcrumb`


## Quy tắc
Link về home hoặc workspace (tên tổ chức, tên dự án cấp cao nhất) ở đầu sidebar:
- có **màu riêng**, khác hẳn kiểu của các mục menu (ví dụ một khối pill tô màu có logo workspace);
- **tách khỏi danh sách** bên dưới bằng khoảng cách hoặc đường kẻ;
- không dùng cùng cỡ chữ, cùng kiểu dòng với các mục menu.

Màu cụ thể do DESIGN.md của dự án chọn (ví dụ pill vàng).

**Bấm logo đưa về đâu:**
- Trang công khai: về trang chủ công khai.
- Khu đã đăng nhập (thành viên, quản trị): về **trang đầu của chính khu đó** (vd. Lộ trình, Tổng quan quản trị), không văng ra trang giới thiệu.
- Sản phẩm có nhiều khu: mỗi khu kèm tên khu cạnh logo ("Bee Center · Quản trị") hoặc logo riêng, để nhìn là biết đang ở khu nào. Lối ra trang công khai, nếu cần, là một link riêng có chữ ("Về trang giới thiệu").

## Vì sao
Link home là cấp cao hơn mọi mục menu: nó là "mình đang ở workspace nào", không phải "mình đang xem trang nào". Khi nó trông y như một mục menu, người dùng đọc nó như một trang ngang hàng với Lịch đăng hay Báo cáo, và không thấy được chỗ để quay về điểm xuất phát hay đổi workspace.

## Sai và đúng
**Sai:** "Bee Center" là dòng đầu tiên trong danh sách menu, cùng icon xám, cùng cỡ chữ với "Lịch đăng", "Bài viết", "Kênh".
**Đúng:** "Bee Center" là khối pill màu vàng có logo workspace, đặt riêng ở đầu sidebar, có đường kẻ ngăn với danh sách menu bên dưới.
**Tại sao khác:** Nhìn là biết đâu là workspace, đâu là các trang trong đó. Hai cấp không còn lẫn vào nhau.

## Ngoại lệ
- Sản phẩm chỉ có một workspace và không có trang home riêng: có thể chỉ đặt logo sản phẩm, không cần link.
- Sidebar thu gọn thành dải icon: link home thu thành ô logo workspace, vẫn giữ màu riêng.

## Cách kiểm
- Che chữ: vẫn phân biệt được link home với các mục menu nhờ màu và hình khối.
- Link home không nằm trong cùng `<ul>` với các mục menu, có tên truy cập rõ ("Bee Center, về trang chủ").
- Màu của link home khác màu nền của mục menu đang chọn.
- Đăng nhập rồi bấm logo ở từng khu: về trang đầu của khu đó, không ra trang giới thiệu; tên khu hiện cạnh logo.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";

const ICON: Record<string, string> = {
  home: "M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  post: "M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v4h4M9 12h6M9 16h6",
  channel: "M4 10v4h3l6 4V6l-6 4zM17 9a4 4 0 0 1 0 6",
  chart: "M5 20V11M11 20V5M17 20v-6M3 20h18",
};
const MENU = [
  { label: "Lịch đăng", icon: "calendar" },
  { label: "Bài viết", icon: "post" },
  { label: "Kênh", icon: "channel" },
  { label: "Báo cáo", icon: "chart" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[d]} />
    </svg>
  );
}

const item = { display: "flex", alignItems: "center", gap: 10, padding: "7px 10px", borderRadius: 8, fontSize: 14, color: "var(--k-fg)", textDecoration: "none" } as const;

function MenuItem({ label, icon, current }: { label: string; icon: string; current?: boolean }) {
  return (
    <li>
      <a href="#" onClick={(e) => e.preventDefault()} aria-current={current ? "page" : undefined}
        style={{ ...item, fontWeight: current ? 600 : 400, background: current ? "var(--k-line)" : undefined }}>
        <span style={{ display: "inline-flex", color: current ? "var(--k-fg)" : "var(--k-muted)" }}><Icon d={icon} /></span>
        {label}
      </a>
    </li>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <nav aria-label="Điều hướng chính" style={{ width: 176, background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", padding: "12px 10px", boxSizing: "border-box" }}>
        {children}
      </nav>
      <div style={{ flex: 1, padding: 16 }}>
        <strong style={{ fontSize: 15 }}>Lịch đăng</strong>
        <p className="k-muted">Tuần 48 · 6 bài</p>
      </div>
    </div>
  );
}

/** Sai: link workspace là dòng đầu của menu, cùng kiểu với các mục khác — lẫn vào danh sách. */
export function Wrong() {
  return (
    <Shell>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
        <MenuItem label="Bee Center" icon="home" />
        {MENU.map((m, i) => <MenuItem key={m.label} {...m} current={i === 0} />)}
      </ul>
    </Shell>
  );
}

/** Đúng: link workspace là pill màu riêng (vàng, như DESIGN.md của Marketing Agents) có logo, tách khỏi menu bằng đường kẻ. */
export function Right() {
  return (
    <Shell>
      <a href="/" onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} aria-label="Bee Center, về trang chủ"
        style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px 6px 6px", borderRadius: 999, background: "#ffd23f", color: "var(--k-fg)", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
        <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 999, background: "var(--k-fg)", color: "#ffd23f", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>B</span>
        Bee Center
      </a>
      <hr style={{ border: 0, borderTop: "1px solid var(--k-line)", margin: "12px 0 8px" }} />
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
        {MENU.map((m, i) => <MenuItem key={m.label} {...m} current={i === 0} />)}
      </ul>
    </Shell>
  );
}
```
