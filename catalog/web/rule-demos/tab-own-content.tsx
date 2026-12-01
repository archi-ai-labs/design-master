import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { k } from "../demos/_kit";

const CHANNELS = [
  { name: "Facebook", mark: "f", color: "#1877f2", followers: "12.400", posts: 18 },
  { name: "TikTok", mark: "♪", color: "#111", followers: "8.150", posts: 24 },
  { name: "YouTube", mark: "▶", color: "#ff0033", followers: "3.020", posts: 6 },
];
const WEEKS = [
  { w: "T45", v: 180 },
  { w: "T46", v: 210 },
  { w: "T47", v: 260 },
  { w: "T48", v: 320 },
];
const TABS = ["Kênh", "Tăng trưởng"] as const;

function Tabs({ panels }: { panels: Record<(typeof TABS)[number], ReactNode> }) {
  const id = useId();
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (sel + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setSel(n);
    refs.current[n]?.focus({ preventScroll: true });
  };
  return (
    <div style={{ padding: 14, display: "grid", gap: 10 }}>
      <div role="tablist" aria-label="Phân tích" onKeyDown={onKey} style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--k-line)" }}>
        {TABS.map((t, i) => (
          <button key={t} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-selected={sel === i} aria-controls={`${id}-p${i}`} tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            style={{ border: 0, background: "none", font: "inherit", fontSize: 13, fontWeight: sel === i ? 700 : 500, color: sel === i ? "var(--k-fg)" : "var(--k-muted)", padding: "6px 10px", marginBottom: -1, borderBottom: `2px solid ${sel === i ? "var(--k-fg)" : "transparent"}`, cursor: "pointer" }}>
            {t}
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div key={t} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} tabIndex={0} hidden={sel !== i}>{panels[t]}</div>
      ))}
    </div>
  );
}

function ChannelTable() {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      {CHANNELS.map((c) => (
        <div key={c.name} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
          <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: c.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{c.mark}</span>
          <span style={{ flex: 1 }}>{c.name}</span>
          <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{c.followers}</span>
          <span className={k.muted} style={{ margin: 0, width: 52, textAlign: "right" }}>{c.posts} bài</span>
        </div>
      ))}
    </div>
  );
}

function Growth() {
  const max = Math.max(...WEEKS.map((x) => x.v));
  return (
    <div className={k.card} style={{ display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 13 }}>Tuần này +320 người theo dõi, cao nhất 4 tuần</strong>
      <div role="img" aria-label="Người theo dõi mới theo tuần: T45 180, T46 210, T47 260, T48 320" style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 90, paddingTop: 4 }}>
        {WEEKS.map((x, i) => (
          <div key={x.w} aria-hidden="true" style={{ flex: 1, display: "grid", justifyItems: "center", gap: 3, alignSelf: "stretch", alignContent: "end" }}>
            <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums" }}>+{x.v}</span>
            <span style={{ width: "100%", height: (x.v / max) * 60, borderRadius: 4, background: i === WEEKS.length - 1 ? "var(--k-fg)" : "var(--k-line)" }} />
            <span className={k.muted} style={{ margin: 0 }}>{x.w}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Sai: tab "Tăng trưởng" hiện lại đúng bảng kênh — bấm qua lại màn hình gần như không đổi. */
export function Wrong() {
  return <Tabs panels={{ "Kênh": <ChannelTable />, "Tăng trưởng": <ChannelTable /> }} />;
}

/** Đúng: "Kênh" = từng kênh; "Tăng trưởng" = nhận định + biểu đồ theo tuần. Không khối nào lặp. */
export function Right() {
  return <Tabs panels={{ "Kênh": <ChannelTable />, "Tăng trưởng": <Growth /> }} />;
}
