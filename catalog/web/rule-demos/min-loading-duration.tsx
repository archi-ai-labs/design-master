import { useEffect, useRef, useState } from "react";
import { k } from "../demos/_kit";

/** Mốc của quy tắc (README Vercel: trễ ~150–300 ms, giữ tối thiểu ~300–500 ms). */
const SHOW_DELAY = 200;
const MIN_VISIBLE = 400;

type Range = "today" | "week" | "month";
const LABEL: Record<Range, string> = { today: "Hôm nay", week: "Tuần này", month: "Tháng này" };
/** Thời gian máy chủ trả lời (mô phỏng). */
const LATENCY: Record<Range, number> = { today: 120, week: 380, month: 1200 };
const POSTS: Record<Range, { title: string; channel: string }[]> = {
  today: [
    { title: "Ra mắt khoá IELTS cấp tốc", channel: "Facebook" },
    { title: "Video hậu trường lớp Canva", channel: "TikTok" },
    { title: "Nhắc lịch học bù thứ 7", channel: "Zalo" },
  ],
  week: [
    { title: "Ưu đãi học phí Black Friday", channel: "Facebook" },
    { title: "Lịch khai giảng tháng 12", channel: "Zalo" },
    { title: "Gặp gỡ giáo viên bản ngữ mới", channel: "YouTube" },
  ],
  month: [
    { title: "Tổng kết học kỳ 1", channel: "Facebook" },
    { title: "5 mẹo luyện nghe IELTS mỗi ngày", channel: "YouTube" },
    { title: "Học viên chia sẻ bí quyết thi nói", channel: "TikTok" },
  ],
};
const ms = new Intl.NumberFormat("vi-VN");

function useTimers() {
  const ids = useRef<number[]>([]);
  const clear = () => { ids.current.forEach((t) => window.clearTimeout(t)); ids.current = []; };
  useEffect(() => clear, []);
  return { clear, after: (wait: number, fn: () => void) => { ids.current.push(window.setTimeout(fn, wait)); } };
}

/** Sai: skeleton hiện ngay khi bắt đầu tải, tắt ngay khi dữ liệu về. */
function useLoadImmediate() {
  const [shown, setShown] = useState<Range>("today");
  const [skeleton, setSkeleton] = useState(false);
  const timers = useTimers();
  const load = (r: Range) => {
    timers.clear();
    setSkeleton(true);
    timers.after(LATENCY[r], () => { setShown(r); setSkeleton(false); });
  };
  return { shown, skeleton, busy: skeleton, load };
}

/** Đúng: chỉ hiện skeleton nếu quá SHOW_DELAY; đã hiện thì giữ ít nhất MIN_VISIBLE; trong lúc trễ giữ nội dung cũ. */
function useLoadDelayed() {
  const [shown, setShown] = useState<Range>("today");
  const [skeleton, setSkeleton] = useState(false);
  const [busy, setBusy] = useState(false);
  const shownAt = useRef<number | null>(null); // lúc skeleton bắt đầu hiện; giữ qua các lần tải chồng nhau
  const timers = useTimers();
  const load = (r: Range) => {
    timers.clear();
    setBusy(true);
    const finish = () => { timers.clear(); shownAt.current = null; setShown(r); setSkeleton(false); setBusy(false); };
    // Skeleton đang hiện (lần tải trước chưa xong) thì không hẹn lại: mốc tối thiểu tính từ lúc nó đã hiện.
    if (shownAt.current === null) timers.after(SHOW_DELAY, () => { shownAt.current = performance.now(); setSkeleton(true); });
    timers.after(LATENCY[r], () => {
      if (shownAt.current === null) return finish();
      timers.after(Math.max(0, shownAt.current + MIN_VISIBLE - performance.now()), finish);
    });
  };
  return { shown, skeleton, busy, load };
}

function Panel({ state }: { state: ReturnType<typeof useLoadImmediate> }) {
  const [active, setActive] = useState<Range>("today");
  const { shown, skeleton, busy, load } = state;
  return (
    <div style={{ padding: 12, display: "grid", gap: 8 }}>
      <div role="group" aria-label="Khoảng thời gian" style={{ display: "flex", gap: 6 }}>
        {(Object.keys(LABEL) as Range[]).map((r) => (
          <button key={r} type="button" className={k.chip} aria-pressed={active === r}
            onClick={() => { setActive(r); load(r); }}
            style={{ fontSize: 13, padding: "5px 10px", background: active === r ? "var(--k-line)" : "var(--k-bg)", fontWeight: active === r ? 600 : 400 }}>
            {LABEL[r]}
          </button>
        ))}
      </div>
      <section className={k.card} aria-label="Bài đăng" aria-busy={busy} style={{ position: "relative", padding: "4px 12px", minHeight: 3 * 40 }}>
        {skeleton ? (
          <ul aria-hidden="true" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {[70, 55, 62].map((w, i) => (
              <li key={i} style={{ height: 40, display: "flex", alignItems: "center", gap: 10, borderBottom: i < 2 ? "1px solid var(--k-line)" : 0 }}>
                <span style={{ width: `${w}%`, height: 10, borderRadius: 4, background: "var(--k-line)" }} />
                <span style={{ marginLeft: "auto", width: 52, height: 10, borderRadius: 4, background: "var(--k-line)" }} />
              </li>
            ))}
          </ul>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {POSTS[shown].map((p, i) => (
              <li key={p.title} style={{ height: 40, display: "flex", alignItems: "center", gap: 10, fontSize: 13, borderBottom: i < 2 ? "1px solid var(--k-line)" : 0 }}>
                <span style={{ flex: 1, minWidth: 0 }}>{p.title}</span>
                <span style={{ color: "var(--k-muted)", fontSize: 12 }}>{p.channel}</span>
              </li>
            ))}
          </ul>
        )}
        <span role="status" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{busy ? "Đang tải bài đăng" : ""}</span>
      </section>
      <p className={k.muted} aria-hidden="true" style={{ margin: 0 }}>
        Mô phỏng: máy chủ trả lời sau {ms.format(LATENCY[active])} ms
      </p>
    </div>
  );
}

/** Sai: skeleton hiện ngay và tắt ngay → lần tải nhanh thành một cái chớp. */
export function Wrong() {
  return <Panel state={useLoadImmediate()} />;
}

/** Đúng: trễ 200 ms trước khi hiện, giữ tối thiểu 400 ms; lần tải nhanh đổi thẳng nội dung. */
export function Right() {
  return <Panel state={useLoadDelayed()} />;
}
