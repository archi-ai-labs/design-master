import type { CSSProperties, ReactNode } from "react";

const NAV = ["Tổng quan", "Lịch đăng", "Kênh"];
const NAV_HREF = ["/overview", "/schedule", "/channels"];
const LINK = "https://www.tiktok.com/@beecenter.ielts/video/course-launch-december";

/** Khung mô phỏng màn hình rộng 320 CSS px (bằng trình duyệt 1280 px phóng 400%). */
function Viewport({ children, scroll }: { children: ReactNode; scroll: boolean }) {
  return (
    <div style={{ padding: "10px 20px", display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Khung rộng 320 px{scroll ? " · nội dung rộng 540 px" : ""}</span>
      <div style={{ width: 320, height: 196, boxSizing: "border-box", border: "1px solid var(--k-line)", borderRadius: 10, background: "var(--k-bg)", overflowX: scroll ? "auto" : "hidden", overflowY: "auto" }}>
        {children}
      </div>
      {/* Thanh cuộn ngang vẽ lại cho thấy rõ (thanh cuộn hệ thống có thể ẩn): khung 320 / nội dung 540 */}
      {scroll && (
        <div aria-hidden="true" style={{ width: 320, height: 6, borderRadius: 6, background: "var(--k-line)" }}>
          <div style={{ width: `${(320 / 540) * 100}%`, height: "100%", borderRadius: 6, background: "var(--k-muted)" }} />
        </div>
      )}
    </div>
  );
}

const navLink: CSSProperties = { color: "var(--k-fg)", textDecoration: "none", fontSize: 13, padding: "4px 8px", borderRadius: 6 };

/** Sai: bố cục cố định 540 px — sidebar luôn nằm cạnh, đường dẫn dài không xuống dòng; phải cuộn ngang mới đọc hết. */
export function Wrong() {
  return (
    <Viewport scroll>
      <div style={{ width: 540, display: "flex" }}>
        <nav aria-label="Chính" style={{ width: 130, flex: "none", borderRight: "1px solid var(--k-line)", padding: 10, display: "grid", gap: 2, alignContent: "start" }}>
          {NAV.map((n, i) => <a key={n} href={NAV_HREF[i]} onClick={(e) => e.preventDefault()} style={navLink}>{n}</a>)}
        </nav>
        <main style={{ padding: 12, display: "grid", gap: 6, alignContent: "start" }}>
          <strong style={{ fontSize: 15 }}>Kênh TikTok</strong>
          <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>Đã kết nối ngày 01/12. Bài mới tự đăng theo lịch.</span>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13, whiteSpace: "nowrap" }}>{LINK}</a>
        </main>
      </div>
    </Viewport>
  );
}

/** Đúng: menu xếp thành một hàng trên cùng, nội dung một cột, đường dẫn dài tự ngắt dòng; chỉ cuộn dọc. */
export function Right() {
  return (
    <Viewport scroll={false}>
      <nav aria-label="Chính" style={{ display: "flex", flexWrap: "wrap", gap: 2, padding: 8, borderBottom: "1px solid var(--k-line)" }}>
        {NAV.map((n, i) => <a key={n} href={NAV_HREF[i]} onClick={(e) => e.preventDefault()} style={navLink}>{n}</a>)}
      </nav>
      <main style={{ padding: 12, display: "grid", gap: 6, minWidth: 0 }}>
        <strong style={{ fontSize: 15 }}>Kênh TikTok</strong>
        <span style={{ fontSize: 13 }}>Đã kết nối ngày 01/12. Bài mới tự đăng theo lịch.</span>
        <a href={LINK} onClick={(e) => e.preventDefault()} style={{ fontSize: 13, overflowWrap: "anywhere" }}>{LINK}</a>
      </main>
    </Viewport>
  );
}
