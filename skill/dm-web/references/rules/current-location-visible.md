<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# current-location-visible — Menu luôn cho biết mình đang ở đâu
Thứ bậc & định hướng · Mẫu giải pháp UX (pattern) · nên

> Ở mọi trang, kể cả trang con và trang chi tiết, menu điều hướng đánh dấu đúng một mục: mục của trang này hoặc mục cha chứa nó. Đánh dấu bằng hình (theo selected-is-neutral) và aria-current.

- **Liên quan:** `selected-is-neutral`, `home-link-distinct`, `clear-breadcrumb`, `page-title-matches-nav`, `tab-indicator-shared`


- **Nằm trong quy tắc gộp:** `current-item`

## Quy tắc
- Mọi trang có đúng **một** mục menu được đánh dấu "đang ở đây", ở mỗi cấp menu.
- Trang khớp đúng một mục menu: mục đó có `aria-current="page"`.
- Trang con, trang chi tiết (vd. `/campaigns/lunar-new-year-2026`): đánh dấu mục cha "Chiến dịch" với `aria-current="true"`. So khớp theo tiền tố đường dẫn, không so khớp tuyệt đối.
- Cách nhấn mạnh (nền, độ đậm, màu) theo `selected-is-neutral`; quy tắc này chỉ yêu cầu dấu đó luôn có mặt.
- Mục đang chọn vẫn là link bấm được (về trang gốc của mục đó).

## Vì sao
Người dùng hay vào thẳng trang con từ link chia sẻ, thông báo hay kết quả tìm kiếm, và việc đầu tiên họ cần là biết mình đang ở khu nào. Menu không sáng mục nào ở trang chi tiết làm họ mất phương hướng, chính lúc họ ở sâu nhất. Trình đọc màn hình chỉ biết mục hiện tại khi có `aria-current`.

## Sai và đúng
**Sai:** Đang xem trang con "Chiến dịch Tết 2026". Code chỉ đánh dấu khi đường dẫn khớp tuyệt đối, nên sidebar không có mục nào được nhấn.
**Đúng:** Cùng trang. Mục "Chiến dịch" có nền xám đậm hơn một bậc, icon và chữ đậm, mang `aria-current="true"`.
**Tại sao khác:** Nhìn sidebar là biết ngay mình đang trong khu Chiến dịch, và bấm vào đó là về danh sách chiến dịch. Bản Sai bỏ người dùng lơ lửng ở đúng trang sâu nhất.

## Ngoại lệ
- Trang không thuộc mục menu nào (trang lỗi, trang đăng nhập): không đánh dấu mục nào là đúng.
- Link về trang chủ / workspace cấp cao nhất theo `home-link-distinct`, không tính là một mục menu thường.
- Tab trong trang dùng `aria-selected`, không dùng `aria-current`.

## Cách kiểm
- Mở từng mục menu: mục đó được nhấn, có `aria-current="page"`.
- Mở một trang chi tiết bằng cách dán thẳng URL: mục cha vẫn được nhấn, có `aria-current="true"`.
- Trên mỗi trang, đếm mục có `aria-current` trong mỗi menu: đúng một.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const ICON: Record<string, string> = {
  home: "M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  flag: "M5 21V4M5 4h11l-2 4 2 4H5",
  channel: "M4 10v4h3l6 4V6l-6 4zM17 9a4 4 0 0 1 0 6",
};
const MENU = [
  { label: "Tổng quan", icon: "home", href: "/" },
  { label: "Lịch đăng", icon: "calendar", href: "/schedule" },
  { label: "Chiến dịch", icon: "flag", href: "/campaigns" },
  { label: "Kênh", icon: "channel", href: "/channel" },
];
/** Trang đang mở là trang CON của mục "Chiến dịch" */
const PATH = "/campaigns/lunar-new-year-2026";

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[d]} />
    </svg>
  );
}

/** match: cách code quyết định mục nào là "đang ở đây" */
function Screen({ match }: { match: (href: string) => "page" | "true" | undefined }) {
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <nav aria-label="Điều hướng chính" style={{ width: 140, background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", padding: "14px 8px" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
          {MENU.map((m) => {
            const cur = match(m.href);
            return (
              <li key={m.label}>
                <a href={m.href} onClick={(e) => e.preventDefault()} aria-current={cur}
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, fontSize: 14, textDecoration: "none", color: "var(--k-fg)",
                    ...(cur ? { background: "var(--k-line)", fontWeight: 600 } : {}) }}>
                  <span style={{ display: "inline-flex", color: cur ? "var(--k-fg)" : "var(--k-muted)" }}><Icon d={m.icon} /></span>
                  {m.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div style={{ flex: 1, padding: 16, display: "grid", gap: 6, alignContent: "start" }}>
        <h1 style={{ margin: 0, fontSize: 16 }}>Chiến dịch Tết 2026</h1>
        <div className={k.card} style={{ display: "grid", gap: 4, padding: "10px 12px" }}>
          <h2 style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>Bài ra mắt khoá học</h2>
          <span className={k.muted}>Facebook · 9:00 thứ Hai</span>
        </div>
      </div>
    </div>
  );
}

/** Sai: chỉ đánh dấu khi đường dẫn khớp tuyệt đối. Vào trang con /campaigns/lunar-new-year-2026 thì menu không mục nào sáng. */
export function Wrong() {
  return <Screen match={(href) => (href === PATH ? "page" : undefined)} />;
}

/** Đúng: trang con vẫn đánh dấu mục cha "Chiến dịch" (aria-current="true"), nhấn trung tính như selected-is-neutral. */
export function Right() {
  return <Screen match={(href) => (href === PATH ? "page" : href !== "/" && PATH.startsWith(href + "/") ? "true" : undefined)} />;
}
```

Nguồn: [NN/g — Navigation: You Are Here](https://www.nngroup.com/articles/navigation-you-are-here/) · [W3C WAI Tutorials — Menu Structure: indicate the current item](https://www.w3.org/WAI/tutorials/menus/structure/) · [MDN — aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current)
