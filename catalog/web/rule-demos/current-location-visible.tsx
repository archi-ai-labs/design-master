import { k } from "../demos/_kit";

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
