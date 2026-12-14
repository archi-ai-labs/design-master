<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# clear-page-regions — Trang phân chia rõ khu vực
Bố cục, chữ & khoảng cách · Mẫu giải pháp UX (pattern) · bắt buộc

> Màn hình làm việc chia thành các khu vực nhìn là thấy ranh giới: logo, menu, thanh đầu trang, nội dung. Menu chia nhóm và thu gọn, mở rộng được. Trong nội dung, mỗi chủ đề là một thẻ có tiêu đề riêng, cách đều nhau. Không đổ mọi thứ lên một nền liền.

Người dùng: “Layout người ta phải phân chia rõ khu vực thế này. / Nên có phần rõ tách biệt vùng title với nội dung phía dưới. Menu đã dặn phải có thu vào phóng ra. Từng menuitem có thể được gom group. Logo cũng phải để tách biệt với menu. Layout phải đủ để user nhìn vào hiểu ngay đây là gì”

- **Liên quan:** `sidebar-app-nav`, `recognizable-icons`, `home-link-distinct`, `spacing-scale`, `equal-height-cards`, `consistent-placement`, `analytics-order`


- **Luôn kèm hiệu ứng:** `references/effects/sidebar-collapse.md`

## Quy tắc
- **Logo có chỗ riêng** ở đầu cột menu, ngăn với menu bằng đường kẻ; không nằm như một mục menu.
- **Menu tách khỏi nội dung** bằng đường viền hoặc nền khác một bậc. Các mục gom theo nhóm việc, giữa các nhóm có đường kẻ mảnh.
- **Menu thu gọn và mở rộng được:** thu thành cột icon để nội dung rộng ra, và nhớ lựa chọn cho lần sau. Nút thu gọn theo `recognizable-icons`.
- **Thanh đầu trang** là một dải riêng: tên trang và hành động tạo chính, có đường kẻ ngăn với nội dung. Vị trí từng thứ theo `consistent-placement`.
- **Mỗi chủ đề một thẻ:** có viền, có tiêu đề ở góc trên trái. Hai chủ đề khác nhau không nằm chung một thẻ.
- **Các thẻ thẳng lưới:** khoảng cách giữa các thẻ bằng nhau, mép thẻ thẳng hàng với nhau và với thanh đầu trang.
- Ranh giới làm bằng nền và viền trung tính, không tô mỗi khu vực một màu.
- Bên trong một thẻ thì nhóm bằng khoảng cách (`spacing-scale`).

## Vì sao
Người dùng tìm đúng khu vực trước rồi mới đọc chữ, nên ranh giới mờ bắt họ đọc cả trang để tìm một thứ. Màn hình làm việc như CRM, ERP có nhiều chủ đề cùng lúc; khu vực rõ giúp họ nhớ chỗ và lần sau nhìn thẳng vào đó. Menu thu gọn được thì bảng và biểu đồ rộng có thêm chỗ khi cần.

## Sai và đúng
**Sai:** Trang "Đơn hàng" có logo, menu, tên trang, hai số chính và danh sách đơn nằm chung một nền trắng, không có ranh giới nào. Menu không thu gọn được.
**Đúng:** Cùng nội dung và vị trí đó: logo và thanh đầu trang có đường kẻ ngăn, menu có viền và nút thu gọn ở giữa mép, vùng nội dung có nền xám, hai số chính và danh sách mỗi thứ một thẻ trắng.
**Tại sao khác:** Nhìn thoáng qua đã đếm được các khu vực và biết số nào thuộc tiêu đề nào, trước khi đọc chữ.

## Ngoại lệ
- Trang chỉ có một nội dung (một bảng, một form, một bài đọc): không cần bọc thẻ, vẫn tách logo, menu và thanh đầu trang.
- Trang giới thiệu, landing: chia phần bằng nền và khoảng trống lớn, không cần thẻ.
- Màn hẹp: menu theo `sidebar-app-nav`, các thẻ xếp một cột, ranh giới từng thẻ giữ nguyên.

## Cách kiểm
- Chụp màn hình rồi làm mờ tới khi không đọc được chữ: vẫn đếm đúng số khu vực.
- Chỉ vào một con số bất kỳ: thấy ngay nó thuộc thẻ nào và tiêu đề của thẻ đó.
- Đo khoảng cách giữa các thẻ: bằng nhau theo cả chiều ngang và dọc.
- Bấm nút thu gọn: menu còn cột icon, nội dung rộng ra. Tải lại trang: menu giữ trạng thái vừa chọn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type CSSProperties, type ReactNode } from "react";
import { k } from "../demo-kit";

const ICON: Record<string, string> = {
  customers: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 2.5-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M21 20c0-2.4-1.3-4-3.5-4.7",
  orders: "M7 3h10a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6",
  stock: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  reports: "M5 20V10M12 20V4M19 20v-7",
};
const MENU = [
  [{ id: "customers", label: "Khách hàng" }, { id: "orders", label: "Đơn hàng" }],
  [{ id: "stock", label: "Kho" }, { id: "reports", label: "Báo cáo" }],
];
const STATS = [
  { label: "Chờ duyệt", icon: "◷", value: "6" },
  { label: "Đang giao", icon: "→", value: "14" },
];
const ORDERS = [
  { name: "Nội thất An Phú", total: "12.000.000 ₫" },
  { name: "Vận tải Hải Đăng", total: "4.850.000 ₫" },
  { name: "Xây dựng Tân Việt", total: "3.100.000 ₫" },
];

const LINE = "1px solid color-mix(in srgb, var(--k-fg) 18%, var(--k-bg))";
/** Giữ chỗ cho viền để hai bản cùng vị trí, chỉ khác ranh giới. */
const NO_LINE = "1px solid transparent";

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[id]} />
    </svg>
  );
}

/** Hai bản cùng nội dung, cùng vị trí; `regions` bật nền, viền của từng khu vực và nút thu gọn menu. */
function OrdersPage({ regions }: { regions: boolean }) {
  const [open, setOpen] = useState(true);
  const line = regions ? LINE : NO_LINE;
  const card: CSSProperties = { minWidth: 0, background: "var(--k-bg)", border: line, borderRadius: 8, padding: "6px 10px" };
  const title = (text: ReactNode) => <h4 style={{ margin: 0, fontSize: 12, fontWeight: 600 }}>{text}</h4>;
  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: `${open ? 108 : 40}px minmax(0, 1fr)`, background: "var(--k-bg)" }}>
      <div style={{ position: "relative", borderRight: line }}>
        <a href="/" onClick={(e) => e.preventDefault()} aria-label="Tân Việt, về trang chủ"
          style={{ display: "flex", alignItems: "center", gap: 6, height: 41, boxSizing: "border-box", padding: "0 10px", borderBottom: line, color: "var(--k-fg)", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
          <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: 4, background: "var(--k-fg)", color: "var(--k-bg)", display: "grid", placeItems: "center", fontSize: 11, flex: "none" }}>T</span>
          {open && "Tân Việt"}
        </a>
        <nav id="main-menu" aria-label="Chính" style={{ padding: 6 }}>
          {MENU.map((group, i) => (
            <div key={group[0].id} style={{ display: "grid", gap: 2, ...(i > 0 && { borderTop: line, marginTop: 6, paddingTop: 6 }) }}>
              {group.map((x) => (
                <a key={x.id} href={`/${x.id}`} onClick={(e) => e.preventDefault()} aria-current={x.id === "orders" ? "page" : undefined}
                  aria-label={open ? undefined : x.label} title={open ? undefined : x.label}
                  style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 7px", borderRadius: 6, fontSize: 12, whiteSpace: "nowrap", color: "var(--k-fg)", textDecoration: "none", ...(x.id === "orders" && { fontWeight: 700, background: "var(--k-line)" }) }}>
                  <Icon id={x.id} />
                  {open && x.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
        {regions && (
          <button type="button" aria-expanded={open} aria-controls="main-menu" aria-label={open ? "Thu gọn menu" : "Mở rộng menu"} onClick={() => setOpen((v) => !v)}
            style={{ position: "absolute", top: "50%", right: -12, width: 24, height: 24, marginTop: -12, padding: 0, borderRadius: 12, border: LINE, background: "var(--k-bg)", color: "var(--k-fg)", font: "inherit", lineHeight: 1, cursor: "pointer", zIndex: 1 }}>
            <span aria-hidden="true">{open ? "‹" : "›"}</span>
          </button>
        )}
      </div>
      <div style={{ minWidth: 0, display: "grid", gridTemplateRows: "auto 1fr" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 41, boxSizing: "border-box", padding: "0 10px 0 16px", borderBottom: line }}>
          <h3 style={{ margin: 0, fontSize: 14 }}>Đơn hàng</h3>
          <button type="button" className={k.btn} style={{ padding: "7px 10px", fontSize: 12, background: "var(--k-fg)" }}>+ Tạo đơn</button>
        </header>
        <main style={{ display: "grid", gap: 8, alignContent: "start", padding: "10px 10px 10px 16px", background: regions ? "var(--k-soft)" : undefined }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
            {STATS.map((s) => (
              <section key={s.label} style={card}>
                {title(<><span aria-hidden="true">{s.icon} </span>{s.label}</>)}
                <strong style={{ fontSize: 18, fontVariantNumeric: "tabular-nums" }}>{s.value}</strong>
              </section>
            ))}
          </div>
          <section style={card}>
            {title("Đơn mới nhất")}
            {ORDERS.map((o) => (
              <div key={o.name} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12, paddingTop: 5 }}>
                <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={o.name}>{o.name}</span>
                <span style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{o.total}</span>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

/** Sai: logo, menu, đầu trang, số chính và danh sách nằm chung một nền, không có ranh giới; menu không thu gọn được. */
export function Wrong() {
  return <OrdersPage regions={false} />;
}

/** Đúng: logo và đầu trang có đường kẻ ngăn, menu có viền và nút thu gọn giữa mép, nội dung nền xám, mỗi chủ đề một thẻ trắng. */
export function Right() {
  return <OrdersPage regions />;
}
```
