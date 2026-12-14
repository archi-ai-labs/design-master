<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# selected-is-neutral — Mục đang chọn nhấn trung tính
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Mục đang chọn (menu, tab) nhấn bằng màu trung tính: nền đậm hơn một bậc, icon và chữ đậm hơn. Không tô màu accent chói.

- **Liên quan:** `red-means-danger`, `mostly-neutral-color`, `home-link-distinct`, `tab-indicator-shared`


- **Nằm trong quy tắc gộp:** `current-item`

## Quy tắc
Mục đang chọn trong sidebar, tab hay segmented control được nhấn bằng **màu trung tính**:
- nền đậm hơn các mục khác một bậc (xám nhạt trên nền trắng, hoặc ngược lại trên nền tối);
- icon và chữ chuyển sang màu chữ chính, chữ đậm hơn;
- mục chưa chọn giữ icon xám.

Không tô mục đang chọn bằng màu accent chói (xanh, đỏ, tím…). Báo cho trình đọc màn hình bằng `aria-current="page"` (link) hoặc `aria-selected` (tab), không chỉ bằng màu.

## Vì sao
Mục đang chọn là thứ người dùng nhìn thấy suốt thời gian ở trang đó. Tô nó bằng màu accent chói thì khối màu đó lấn át nội dung trang và giành mắt với những chỗ thật sự cần chú ý (việc chờ duyệt, lỗi, nút tạo). Người dùng chỉ cần biết "mình đang ở đây", và nền đậm hơn một bậc cùng icon đậm là đủ để thấy điều đó.

## Sai và đúng
**Sai:** Sidebar có 5 mục, mục "Lịch đăng" đang chọn là khối xanh accent, chữ trắng. Khối xanh là thứ nổi nhất màn hình.
**Đúng:** Cùng sidebar, "Lịch đăng" có nền xám đậm hơn, icon và chữ màu mực, chữ đậm. Các mục khác icon xám. Màn hình không có khối màu nào.
**Tại sao khác:** Vẫn thấy ngay mình đang ở đâu, nhưng mắt không bị kéo về sidebar. Màu accent còn dành cho chỗ thật sự cần nó.

## Ngoại lệ
- Sidebar nền tối (màu mực): mục đang chọn có thể là nền sáng (ví dụ tab thư mục màu nền trang). Vẫn là trung tính, không phải accent.
- Link home/workspace cấp cao nhất có màu riêng, xem `home-link-distinct`. Đó không phải trạng thái chọn.

## Cách kiểm
- Mở từng trang: mục đang chọn trên menu và tab không dùng màu accent hay đỏ, cam, xanh lá làm nền hoặc chữ.
- Tắt màu (chế độ xám của trình duyệt hoặc ảnh chụp đen trắng): vẫn nhận ra mục đang chọn nhờ nền và độ đậm.
- Kiểm code: mục đang chọn có `aria-current="page"` hoặc `aria-selected="true"`.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";

const ICON: Record<string, string> = {
  home: "M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  post: "M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v4h4M9 12h6M9 16h6",
  channel: "M4 10v4h3l6 4V6l-6 4zM17 9a4 4 0 0 1 0 6",
  chart: "M5 20V11M11 20V5M17 20v-6M3 20h18",
};
const MENU = [
  { label: "Tổng quan", icon: "home" },
  { label: "Lịch đăng", icon: "calendar" },
  { label: "Bài viết", icon: "post" },
  { label: "Kênh", icon: "channel" },
  { label: "Báo cáo", icon: "chart" },
];
const CURRENT = 1;

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[d]} />
    </svg>
  );
}

function Sidebar({ selected }: { selected: (on: boolean) => { item: CSSProperties; icon: CSSProperties } }) {
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <nav aria-label="Điều hướng chính" style={{ width: 168, background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", padding: "14px 10px" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
          {MENU.map((m, i) => {
            const s = selected(i === CURRENT);
            return (
              <li key={m.label}>
                <a href="#" onClick={(e) => e.preventDefault()} aria-current={i === CURRENT ? "page" : undefined}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, fontSize: 14, textDecoration: "none", ...s.item }}>
                  <span style={{ display: "inline-flex", ...s.icon }}><Icon d={m.icon} /></span>
                  {m.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div style={{ flex: 1, padding: 16 }}>
        <strong style={{ fontSize: 15 }}>Lịch đăng</strong>
        <p className="k-muted">Tuần 48 · 6 bài</p>
      </div>
    </div>
  );
}

/** Sai: mục đang chọn là khối xanh accent, chữ trắng — thứ nổi nhất màn hình. */
export function Wrong() {
  return (
    <Sidebar selected={(on) => on
      ? { item: { background: "var(--k-accent)", color: "#fff", fontWeight: 600 }, icon: { color: "#fff" } }
      : { item: { color: "var(--k-fg)" }, icon: { color: "var(--k-muted)" } }} />
  );
}

/** Đúng: mục đang chọn nền xám đậm hơn một bậc, icon + chữ màu mực, chữ đậm. Báo bằng aria-current. */
export function Right() {
  return (
    <Sidebar selected={(on) => on
      ? { item: { background: "var(--k-line)", color: "var(--k-fg)", fontWeight: 600 }, icon: { color: "var(--k-fg)" } }
      : { item: { color: "var(--k-fg)" }, icon: { color: "var(--k-muted)" } }} />
  );
}
```
