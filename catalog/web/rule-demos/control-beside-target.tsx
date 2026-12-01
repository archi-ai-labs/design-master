import { useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

const DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
/** Số bài theo ngày, lặp theo tuần cho đơn giản */
const POSTS = [[1, 0, 2, 0, 1, 0, 0], [0, 1, 0, 1, 0, 2, 0], [2, 0, 0, 1, 0, 0, 1]];
const MONDAY = new Date(2026, 10, 30); // tuần chứa hôm nay

function week(offset: number) {
  const days = DAYS.map((d, i) => { const t = new Date(MONDAY); t.setDate(MONDAY.getDate() + offset * 7 + i); return { d, date: t.getDate(), month: t.getMonth() + 1 }; });
  return { days, label: `Tuần ${49 + offset}`, range: `${days[0].date}/${days[0].month} – ${days[6].date}/${days[6].month}`, posts: POSTS[((offset % 3) + 3) % 3] };
}

const Arrow = ({ d }: { d: string }) => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const iconBtn = { width: 28, height: 28, display: "grid", placeItems: "center", padding: 0, border: "1px solid var(--k-line)", borderRadius: 8, background: "var(--k-bg)", color: "var(--k-fg)", cursor: "pointer" } as const;

function WeekNav({ setOffset }: { setOffset: (f: (o: number) => number) => void }) {
  return (
    <div role="group" aria-label="Chọn tuần" style={{ display: "flex", gap: 4, alignItems: "center" }}>
      <button type="button" aria-label="Tuần trước" title="Tuần trước" style={iconBtn} onClick={() => setOffset((o) => o - 1)}><Arrow d="M15 6l-6 6 6 6" /></button>
      <button type="button" style={{ ...iconBtn, width: "auto", padding: "0 10px", fontSize: 13, fontWeight: 600 }} onClick={() => setOffset(() => 0)}>Hôm nay</button>
      <button type="button" aria-label="Tuần sau" title="Tuần sau" style={iconBtn} onClick={() => setOffset((o) => o + 1)}><Arrow d="M9 6l6 6-6 6" /></button>
    </div>
  );
}

function Page({ heroExtra, calendarExtra, offset }: { heroExtra?: ReactNode; calendarExtra?: ReactNode; offset: number }) {
  const w = week(offset);
  return (
    <div style={{ padding: 16, display: "grid", gap: 12, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <strong style={{ fontSize: 17 }}>Lịch đăng</strong>
        {heroExtra}
        <button type="button" className={k.btn} style={{ marginLeft: "auto", background: "var(--k-fg)", padding: "8px 12px", fontSize: 13 }}>+ Tạo bài</button>
      </div>
      <section aria-label="Lịch tuần" className={k.card} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 14 }} aria-live="polite">{w.label}</strong>
          <span className={k.muted} style={{ margin: 0 }}>{w.range}</span>
          {calendarExtra && <span style={{ marginLeft: "auto" }}>{calendarExtra}</span>}
        </div>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, textAlign: "center" }}>
          {w.days.map((d, i) => {
            const today = offset === 0 && i === 0;
            return (
              <li key={d.d} aria-label={`${d.d} ${d.date}/${d.month}: ${w.posts[i]} bài`} style={{ display: "grid", gap: 2, padding: "6px 0", borderRadius: 8, background: today ? "var(--k-line)" : undefined }}>
                <span className={k.muted} style={{ margin: 0 }}>{d.d}</span>
                <span style={{ fontWeight: today ? 700 : 500 }}>{d.date}</span>
                <span aria-hidden="true" style={{ height: 6, display: "flex", gap: 3, justifyContent: "center" }}>
                  {Array.from({ length: w.posts[i] }, (_, j) => <span key={j} style={{ width: 6, height: 6, borderRadius: 999, background: "var(--k-fg)" }} />)}
                </span>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/** Sai: ‹ Hôm nay › nằm ở hero cạnh tiêu đề trang, xa cái lịch mà nó điều khiển. */
export function Wrong() {
  const [offset, setOffset] = useState(0);
  return <Page offset={offset} heroExtra={<WeekNav setOffset={setOffset} />} />;
}

/** Đúng: ‹ Hôm nay › ở ngay header của lịch, cạnh nhãn tuần. Hero chỉ còn nút tạo chính. */
export function Right() {
  const [offset, setOffset] = useState(0);
  return <Page offset={offset} calendarExtra={<WeekNav setOffset={setOffset} />} />;
}
