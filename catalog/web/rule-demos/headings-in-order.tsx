import { createElement, type CSSProperties } from "react";
import { k } from "../demos/_kit";

/** Thẻ phần tử thật của từng tiêu đề, hiện bên trái như công cụ xem "bản đồ tiêu đề". Chỉ để minh hoạ. */
type Tag = "h1" | "h2" | "h3" | "h4" | "div" | "b";
type Plan = { page: Tag; section: Tag; card: Tag; notes: Tag };

const look: Record<keyof Plan, CSSProperties> = {
  page: { fontSize: 18, fontWeight: 700 },
  section: { fontSize: 14, fontWeight: 700 },
  card: { fontSize: 13, fontWeight: 600 },
  notes: { fontSize: 14, fontWeight: 700 },
};

function Heading({ as, kind, text }: { as: Tag; kind: keyof Plan; text: string }) {
  const real = /^h\d$/.test(as);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <code aria-hidden="true" style={{ minWidth: 26, padding: "1px 4px", borderRadius: 4, fontSize: 12, textAlign: "center", fontFamily: "ui-monospace, Menlo, monospace",
        background: real ? "var(--k-fg)" : "var(--k-bg)", color: real ? "#fff" : "var(--k-danger)", border: real ? 0 : "1px solid var(--k-danger)" }}>{as}</code>
      {createElement(as, { style: { margin: 0, ...look[kind] } }, text)}
    </div>
  );
}

function Page({ plan }: { plan: Plan }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <Heading as={plan.page} kind="page" text="Chiến dịch Tết 2026" />
      <Heading as={plan.section} kind="section" text="Bài sắp đăng" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[["Bài ra mắt khoá học", "Thứ Hai, 9:00"], ["Video hậu trường", "Thứ Tư, 19:30"]].map(([t, when]) => (
          <div key={t} className={k.card} style={{ padding: "8px 10px", display: "grid", gap: 4 }}>
            <Heading as={plan.card} kind="card" text={t} />
            <span className={k.muted}>{when}</span>
          </div>
        ))}
      </div>
      <Heading as={plan.notes} kind="notes" text="Ghi chú" />
      <span style={{ fontSize: 13 }}>Đăng cùng giờ trên mọi kênh.</span>
    </div>
  );
}

/** Sai: tiêu đề trang là <div> chữ to, cấp tiêu đề chọn theo cỡ chữ mặc định (h4 rồi h2), "Ghi chú" chỉ là <b>. */
export function Wrong() {
  return <Page plan={{ page: "div", section: "h4", card: "h2", notes: "b" }} />;
}

/** Đúng: cùng giao diện. Một h1 cho trang, h2 cho từng phần, h3 cho thẻ trong phần; cỡ chữ đặt bằng CSS. */
export function Right() {
  return <Page plan={{ page: "h1", section: "h2", card: "h3", notes: "h2" }} />;
}
