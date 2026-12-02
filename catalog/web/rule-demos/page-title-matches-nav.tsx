import { useState, type MouseEvent } from "react";
import { k } from "../demos/_kit";

const MENU = [
  { label: "Lịch đăng", href: "/schedule", other: "Kế hoạch nội dung", desc: "Các bài sẽ đăng tuần này" },
  { label: "Kênh", href: "/channel", other: "Quản lý tài khoản", desc: "Các trang và tài khoản đã kết nối" },
  { label: "Báo cáo", href: "/bao-cao", other: "Tổng hợp hiệu suất", desc: "Kết quả các bài đã đăng" },
];
const APP = "Bee Studio";

/** heading: tiêu đề trang ứng với mục menu; tabTitle: <title> hiện trên tab trình duyệt */
function Screen({ heading, tabTitle }: { heading: (i: number) => string; tabTitle: (i: number) => string }) {
  const [cur, setCur] = useState(0);
  const go = (i: number) => (e: MouseEvent) => { e.preventDefault(); setCur(i); };
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      {/* Mô phỏng tab trình duyệt để thấy <title>. Code thật: document.title */}
      <div aria-hidden="true" style={{ padding: "6px 10px 0", background: "var(--k-line)" }}>
        <span style={{ display: "inline-block", maxWidth: 220, padding: "4px 10px", borderRadius: "6px 6px 0 0", background: "var(--k-bg)", fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tabTitle(cur)}</span>
      </div>
      <div style={{ display: "flex", background: "var(--k-bg)" }}>
        <nav aria-label="Điều hướng chính" style={{ width: 118, borderRight: "1px solid var(--k-line)", padding: "12px 8px" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
            {MENU.map((m, i) => (
              <li key={m.href}>
                <a href={m.href} onClick={go(i)} aria-current={i === cur ? "page" : undefined}
                  style={{ display: "block", padding: "8px 10px", borderRadius: 8, fontSize: 14, textDecoration: "none", color: "var(--k-fg)", ...(i === cur ? { background: "var(--k-line)", fontWeight: 600 } : {}) }}>
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ flex: 1, padding: 16, display: "grid", gap: 4, alignContent: "start" }}>
          <h1 style={{ margin: 0, fontSize: 18 }}>{heading(cur)}</h1>
          <p className={k.muted} style={{ margin: 0 }}>{MENU[cur].desc}</p>
        </div>
      </div>
    </div>
  );
}

/** Sai: bấm "Báo cáo" mà trang tên "Tổng hợp hiệu suất"; tab trình duyệt luôn chỉ ghi tên app. */
export function Wrong() {
  return <Screen heading={(i) => MENU[i].other} tabTitle={() => APP} />;
}

/** Đúng: tiêu đề trang và <title> dùng đúng chữ của mục menu vừa bấm. */
export function Right() {
  return <Screen heading={(i) => MENU[i].label} tabTitle={(i) => `${MENU[i].label} · ${APP}`} />;
}
