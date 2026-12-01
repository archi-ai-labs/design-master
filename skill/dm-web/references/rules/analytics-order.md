<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# analytics-order — Trang phân tích sắp theo độ quan trọng
Trang & tab · Mẫu giải pháp UX (pattern) · bắt buộc

> Trang phân tích sắp từ trên xuống theo độ quan trọng: insight → số chính → biểu đồ chính → phân rã → chi tiết/bảng.

- **Liên quan:** `hide-empty-sections`, `tab-own-content`, `entry-form-in-dialog`

## Quy tắc
Mọi trang phân tích (báo cáo, tổng quan, tăng trưởng, kênh) xếp khối theo đúng thứ tự:
1. **Insight:** một câu kết luận chính, điều đáng biết nhất của giai đoạn này.
2. **Số chính:** vài chỉ số chủ chốt (KPI), mỗi số một ô.
3. **Biểu đồ chính:** một biểu đồ cho xu hướng quan trọng nhất.
4. **Phân rã:** chia số chính theo kênh, loại bài, chiến dịch.
5. **Chi tiết / bảng:** dữ liệu từng dòng, ở cuối trang.

Khối không có dữ liệu thì bỏ, thứ tự các khối còn lại giữ nguyên (xem `hide-empty-sections`).

## Vì sao
Người mở trang phân tích muốn biết "chuyện gì đang xảy ra" trước, rồi mới tới "bao nhiêu", "theo thời gian ra sao", "do đâu", và cuối cùng là từng dòng để kiểm. Thứ tự này đi từ kết luận xuống bằng chứng, nên người chỉ đọc vài giây vẫn có được ý chính, người cần đào sâu thì cuộn tiếp. Bảng chi tiết để trên đầu bắt mọi người tự rút kết luận từ dữ liệu thô, còn insight nằm cuối thì gần như không ai đọc tới.

## Sai và đúng
**Sai:** Trang "Tuần này" mở đầu bằng bảng bài đăng, rồi tỉ lệ theo kênh, biểu đồ theo ngày, ba ô số chính. Câu nhận định "Video ngắn TikTok kéo hơn nửa lượt xem" nằm cuối cùng.
**Đúng:** Cùng năm khối đó, xếp lại: câu nhận định ở đầu, ba ô số chính, biểu đồ lượt xem theo ngày, tỉ lệ theo kênh, bảng bài đăng ở cuối.
**Tại sao khác:** Câu đầu tiên mắt chạm tới là kết luận, không phải một dòng dữ liệu. Mỗi khối bên dưới giải thích khối bên trên.

## Ngoại lệ
- Trang có mục đích chính là tra cứu từng dòng (danh sách hoá đơn, nhật ký hoạt động) không phải trang phân tích: bảng là nội dung chính, đặt trên.
- Chưa đủ dữ liệu để rút ra insight: bỏ khối insight, bắt đầu từ số chính. Không viết insight chung chung cho có.

## Cách kiểm
- Mở từng trang phân tích, đọc các khối từ trên xuống: thứ tự phải khớp insight → số chính → biểu đồ chính → phân rã → bảng.
- Chỉ nhìn màn hình đầu tiên (không cuộn): phải thấy được insight và số chính.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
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
```

Nguồn: [NN/g — Inverted Pyramid: Writing for Comprehension](https://www.nngroup.com/articles/inverted-pyramid/)
