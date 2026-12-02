<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# min-loading-duration — Skeleton hiện sau một nhịp trễ và ở đủ lâu, không nháy
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Vùng nội dung đang tải chỉ hiện skeleton hay vòng xoay nếu sau khoảng 150–300 ms vẫn chưa có dữ liệu. Đã hiện thì giữ ít nhất khoảng 300–500 ms rồi mới thay bằng nội dung, để không nháy. Không áp cho nút đang gửi.

- **Liên quan:** `skeleton-matches-layout`, `response-time-feedback`, `busy-submit`, `error-state-retry`, `skeleton-shimmer`, `content-fade-in`

## Quy tắc
- Áp cho chỗ giữ chỗ **thay cho một vùng nội dung** (skeleton danh sách, thẻ, bảng; vòng xoay giữa một khối). Nút đang gửi theo `busy-submit` và `response-time-feedback`, không theo quy tắc này.
- **Trễ trước khi hiện:** bắt đầu tải thì hẹn giờ khoảng 150–300 ms. Dữ liệu về trước mốc đó: hiện thẳng nội dung, không có skeleton.
- Khoảng 150–300 ms là mức tối thiểu. Vùng thường tải xong dưới 1 giây có thể đặt trễ dài hơn, vì NN/g cho rằng dưới 1 giây thì không cần chỉ báo.
- **Giữ tối thiểu:** skeleton đã hiện thì ở ít nhất khoảng 300–500 ms, kể cả khi dữ liệu về ngay sau đó. Hết mốc mới thay bằng nội dung.
- Trong lúc chờ mốc trễ, giữ nguyên nội dung cũ (nếu có) và đặt `aria-busy="true"` trên vùng; không xoá trắng vùng.
- Skeleton đúng hình bố cục thật theo `skeleton-matches-layout`.
- Lỗi về trong lúc skeleton đang giữ: cũng chờ hết mốc rồi mới hiện lỗi theo `error-state-retry`.

## Vì sao
Chỉ báo tải hiện rồi tắt trong chớp mắt chỉ gây nháy: người dùng thấy có gì đó loé lên mà không kịp hiểu. NN/g nhận xét trang tải dưới 1 giây thì không cần skeleton hay vòng xoay, và màn hình chớp nhanh khiến người dùng thấy mình không theo kịp. Bản README của Vercel Web Interface Guidelines đặt cụ thể: trễ khoảng 150–300 ms trước khi hiện và giữ tối thiểu khoảng 300–500 ms khi đã hiện. Lần tải nhanh thì không có gì nháy, lần tải chậm thì chỉ báo đứng yên đủ lâu để đọc được.

## Sai và đúng
**Sai:** Bộ lọc "Hôm nay / Tuần này / Tháng này" của danh sách bài đăng. Bấm lọc nào, skeleton cũng hiện ngay rồi biến mất khi dữ liệu về: lần trả lời sau 120 ms chỉ còn một cái chớp, lần 380 ms là một nhịp nháy ngắn.
**Đúng:** Cùng bộ lọc và cùng tốc độ trả lời. Lần 120 ms: danh sách đổi thẳng, không có skeleton. Lần 380 ms: skeleton hiện ở mốc 200 ms và ở đủ 400 ms. Lần 1.200 ms: skeleton hiện ở mốc 200 ms cho tới khi dữ liệu về.
**Tại sao khác:** Mỗi lần tải chỉ có hai trạng thái rõ ràng: nội dung đổi ngay, hoặc một skeleton đứng yên đủ lâu. Không còn trường hợp loé lên rồi tắt.

## Ngoại lệ
- Nút đang gửi form: khoá và đổi chữ ngay lúc bấm theo `busy-submit`.
- Thanh tiến độ của việc dài (tải tệp lên, xuất báo cáo) theo `response-time-feedback`: hiện ngay, vì người dùng chủ động chờ.
- Trang mở lần đầu chưa có nội dung cũ để giữ: trong lúc trễ, vùng để trống nhưng giữ đúng kích thước (không co lại rồi bung ra), sau đó theo hai mốc như thường.

## Cách kiểm
- DevTools → Network, giữ mạng nhanh, bấm đổi bộ lọc, tab, trang: không thấy skeleton chớp lên rồi tắt.
- Đặt mạng chậm (Slow 4G hoặc tự giả lập trễ khoảng 400 ms): skeleton hiện sau một nhịp ngắn và ở đủ lâu để nhìn rõ.
- Trong lúc chờ mốc trễ: nội dung cũ vẫn còn, vùng không trắng ra; vùng có `aria-busy="true"`.
- Xem mã: có một mốc trễ trước khi hiện và một mốc tối thiểu sau khi hiện, cả hai là hằng số có tên, không rải số tay khắp nơi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useRef, useState } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [Vercel Web Interface Guidelines — README, mục Minimum loading-state duration (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/README.md) · [NN/g — Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) · [NN/g — Progress Indicators Make a Slow System Less Insufferable](https://www.nngroup.com/articles/progress-indicators/)
