import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const ICON: Record<string, string> = {
  roadmap: "M5 21V4M5 4h11l-2 4 2 4H5",
  documents: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  schedule: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  notifications: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  account: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6",
};
const NAV = [
  { id: "roadmap", label: "Lộ trình" },
  { id: "documents", label: "Tài liệu" },
  { id: "schedule", label: "Lịch học" },
  { id: "notifications", label: "Thông báo" },
  { id: "account", label: "Tài khoản" },
];
const CURRENT = "roadmap";
const WEEKS = ["Tuần 1: Làm quen bảng mạch", "Tuần 2: Đèn và cảm biến", "Tuần 3: Xe dò đường"];

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={ICON[id]} />
    </svg>
  );
}

const link: CSSProperties = { textDecoration: "none", color: "var(--k-fg)", fontSize: 12, whiteSpace: "nowrap" };

/** Hai bản cùng năm mục, cùng nội dung; chỉ khác menu nằm ngang trên đầu hay dọc bên trái. */
function MemberArea({ side }: { side: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: side ? "row" : "column", background: "var(--k-bg)" }}>
      <nav aria-label="Chính" style={side
        ? { width: 76, flex: "none", boxSizing: "border-box", padding: "6px 4px", borderRight: "1px solid var(--k-line)", display: "grid", gap: 2, alignContent: "start" }
        : { padding: "8px 12px", borderBottom: "1px solid var(--k-line)", display: "flex", flexWrap: "wrap", gap: "6px 14px" }}>
        {NAV.map((n) => {
          const on = n.id === CURRENT;
          return (
            <a key={n.id} href={`/${n.id}`} onClick={(e) => e.preventDefault()} aria-current={on ? "page" : undefined}
              style={{ ...link, fontWeight: on ? 700 : 400, ...(side
                ? { display: "grid", justifyItems: "center", gap: 1, padding: "3px 2px", lineHeight: "16px" }
                : { display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 8px", borderRadius: 6, background: on ? "var(--k-line)" : undefined }) }}>
              {side
                ? <span style={{ display: "inline-grid", placeItems: "center", width: 40, height: 22, borderRadius: 11, background: on ? "var(--k-line)" : undefined }}><Icon id={n.id} /></span>
                : <Icon id={n.id} />}
              {n.label}
            </a>
          );
        })}
      </nav>
      <main style={{ flex: 1, minWidth: 0, padding: 12, display: "grid", gap: 6, alignContent: "start" }}>
        <h3 style={{ margin: 0, fontSize: 15 }}>Lộ trình</h3>
        <ul className={k.list}>
          {WEEKS.map((w) => <li key={w} className={k.card} style={{ padding: "7px 10px", fontSize: 13 }}>{w}</li>)}
        </ul>
      </main>
    </div>
  );
}

/** Sai: menu chính dàn thành hàng ngang trên đầu, tràn xuống dòng thứ hai và đẩy nội dung xuống. */
export function Wrong() {
  return <MemberArea side={false} />;
}

/** Đúng: cùng các mục đó thành cột hẹp bên trái, icon trên, nhãn ngắn dưới; nội dung bắt đầu từ đầu trang. */
export function Right() {
  return <MemberArea side />;
}
