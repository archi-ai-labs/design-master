import type { CSSProperties, ReactNode } from "react";

/** Năm khối của trang phân tích "Tuần này". Hai bản dùng đúng các khối này, chỉ khác thứ tự. */
type Block = "insight" | "kpi" | "chart" | "breakdown" | "table";

const KPIS = [
  { label: "Lượt xem", value: "12,4K" },
  { label: "Tương tác", value: "1,8K" },
  { label: "Bài đã đăng", value: "9" },
];
const DAYS = [
  { d: "T2", h: 12 }, { d: "T3", h: 18 }, { d: "T4", h: 15 }, { d: "T5", h: 23 },
  { d: "T6", h: 28 }, { d: "T7", h: 21 }, { d: "CN", h: 17 },
];
const CHANNELS = [
  { name: "TikTok", mark: "♪", color: "#111", share: 52 },
  { name: "Facebook", mark: "f", color: "#1877f2", share: 33 },
  { name: "YouTube", mark: "▶", color: "#ff0033", share: 15 },
];
const ROWS = [
  { title: "Video hậu trường lớp thử", channel: "TikTok", views: "4,1K" },
  { title: "Bài ra mắt khoá học", channel: "Facebook", views: "2,7K" },
];

const box = { background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 8, padding: "6px 10px" } as const;
const small = { fontSize: 12, color: "var(--k-muted)" } as const;

function Panel({ label, children, style }: { label: string; children: ReactNode; style?: CSSProperties }) {
  return <section aria-label={label} style={{ ...box, ...style }}>{children}</section>;
}

const BLOCKS: Record<Block, () => ReactNode> = {
  insight: () => (
    <Panel label="Nhận định chính" style={{ borderLeft: "3px solid var(--k-accent)", fontSize: 13 }}>
      <span aria-hidden="true">↗ </span>Video ngắn TikTok kéo hơn nửa lượt xem.
    </Panel>
  ),
  kpi: () => (
    <div role="list" aria-label="Số chính" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
      {KPIS.map((x) => (
        <div role="listitem" key={x.label} style={{ ...box, padding: "3px 10px" }}>
          <div style={small}>{x.label}</div>
          <strong style={{ fontSize: 14, fontVariantNumeric: "tabular-nums" }}>{x.value}</strong>
        </div>
      ))}
    </div>
  ),
  chart: () => (
    <Panel label="Lượt xem theo ngày" style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
      <span style={{ ...small, alignSelf: "flex-start", width: 64 }}>Theo ngày</span>
      <div role="img" aria-label="Biểu đồ cột lượt xem theo ngày, cao nhất thứ Sáu" style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 6, height: 28 }}>
        {DAYS.map((x) => <span key={x.d} title={x.d} style={{ flex: 1, height: x.h, borderRadius: 3, background: x.d === "T6" ? "var(--k-fg)" : "var(--k-line)" }} />)}
      </div>
    </Panel>
  ),
  breakdown: () => (
    <Panel label="Theo kênh" style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ ...small, width: 64 }}>Theo kênh</span>
      <div role="img" aria-label={CHANNELS.map((c) => `${c.name} ${c.share}%`).join(", ")} style={{ flex: 1, display: "flex", height: 16, borderRadius: 4, overflow: "hidden" }}>
        {CHANNELS.map((c) => <span key={c.name} title={c.name} style={{ width: `${c.share}%`, background: c.color, color: "#fff", fontSize: 12, display: "grid", placeItems: "center" }} aria-hidden="true">{c.mark}</span>)}
      </div>
    </Panel>
  ),
  table: () => (
    <Panel label="Chi tiết bài" style={{ padding: "4px 10px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead><tr style={small}><th style={{ textAlign: "left", fontWeight: 500 }}>Bài</th><th style={{ textAlign: "left", fontWeight: 500 }}>Kênh</th><th style={{ textAlign: "right", fontWeight: 500 }}>Lượt xem</th></tr></thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.title}><td>{r.title}</td><td>{r.channel}</td><td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{r.views}</td></tr>
          ))}
        </tbody>
      </table>
    </Panel>
  ),
};

function Page({ order }: { order: Block[] }) {
  return <div style={{ padding: 10, display: "grid", gap: 4, alignContent: "start" }}>{order.map((b) => <div key={b}>{BLOCKS[b]()}</div>)}</div>;
}

/** Sai: bảng chi tiết lên đầu, nhận định chính rơi xuống cuối trang. */
export function Wrong() {
  return <Page order={["table", "breakdown", "chart", "kpi", "insight"]} />;
}

/** Đúng: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng. */
export function Right() {
  return <Page order={["insight", "kpi", "chart", "breakdown", "table"]} />;
}
