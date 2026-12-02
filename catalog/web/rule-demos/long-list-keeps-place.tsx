import { useLayoutEffect, useRef, useState, type ReactNode, type UIEvent } from "react";
import { k } from "../demos/_kit";

const POSTS = [
  "Mẹo Canva cho giáo viên", "Lịch khai giảng tháng 12", "5 lỗi khi thiết kế slide", "Học viên tiêu biểu tuần 47",
  "Ưu đãi Black Friday", "Hỏi đáp: học phí kỳ II", "Ra mắt khoá Canva nâng cao", "Tổng kết học kỳ I",
  "Video: dựng poster 10 phút", "Góc phụ huynh tháng 11", "Bộ mẫu thiệp 20/11", "Lịch nghỉ Tết 2027",
  "Thử thách thiết kế tuần 48", "Giới thiệu giảng viên mới", "Cảm nhận học viên khoá 3", "Mẹo phối màu cơ bản",
  "Tuyển cộng tác viên", "Nhìn lại năm 2026",
].map((title, i) => ({ n: i + 1, title, date: `${String(28 - i).padStart(2, "0")}/11/2026` }));
const BATCH = 6;

const top = { position: "absolute", top: 0, left: 0, right: 0, height: 40, display: "flex", alignItems: "center", gap: 8, padding: "0 14px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", fontSize: 14, fontWeight: 600 } as const;
const rowLink = { display: "flex", alignItems: "baseline", gap: 8, padding: "8px 10px", borderRadius: 8, color: "var(--k-fg)", textDecoration: "none", fontSize: 13, background: "var(--k-bg)", border: "1px solid var(--k-line)" } as const;
const footer = { margin: "10px 0 0", paddingTop: 8, borderTop: "1px solid var(--k-line)", fontSize: 12, color: "var(--k-muted)", textAlign: "center" } as const;

function Row({ p, onOpen, marked }: { p: (typeof POSTS)[number]; onOpen: (n: number) => void; marked?: boolean }) {
  return (
    <li>
      <a href={`#post-${p.n}`} data-row={p.n} onClick={(e) => { e.preventDefault(); onOpen(p.n); }}
        style={{ ...rowLink, ...(marked ? { borderColor: "var(--k-fg)", background: "var(--k-soft)" } : {}) }}>
        <span style={{ color: "var(--k-muted)", fontSize: 12, width: 18, fontVariantNumeric: "tabular-nums" }}>{p.n}</span>
        <span style={{ flex: 1 }}>{p.title}</span>
        <span style={{ color: "var(--k-muted)", fontSize: 12, fontVariantNumeric: "tabular-nums" }}>{p.date}</span>
      </a>
    </li>
  );
}

function Detail({ n, onBack }: { n: number; onBack: () => void }) {
  const p = POSTS[n - 1];
  return (
    <>
      <div style={top}>
        <button type="button" className={k.btnGhost} onClick={onBack} style={{ padding: "6px 10px", fontSize: 13 }}>← Quay lại</button>
      </div>
      <div style={{ position: "absolute", top: 40, left: 0, right: 0, bottom: 0, padding: 16 }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 15 }}>{p.title}</h3>
        <p className={k.muted} style={{ margin: 0 }}>Đã đăng {p.date} · Facebook</p>
      </div>
    </>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return <div style={{ position: "absolute", inset: 0 }}>{children}</div>;
}

/** Sai: cuộn tới đáy là tự tải thêm, footer bị đẩy đi; mở một bài rồi quay lại thì về đầu, chỉ còn 6 bài đầu. */
export function Wrong() {
  const [count, setCount] = useState(BATCH);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (loading || count >= POSTS.length || el.scrollTop + el.clientHeight < el.scrollHeight - 8) return;
    setLoading(true);
    setTimeout(() => { setCount((c) => Math.min(POSTS.length, c + BATCH)); setLoading(false); }, 400);
  };

  if (open) return <Shell><Detail n={open} onBack={() => { setOpen(null); setCount(BATCH); }} /></Shell>;
  return (
    <Shell>
      <div style={top}>Bài đã đăng</div>
      <div className={k.scroller} onScroll={onScroll} style={{ top: 40, padding: 10 }}>
        <ul className={k.list} style={{ gap: 4 }}>{POSTS.slice(0, count).map((p) => <Row key={p.n} p={p} onOpen={setOpen} />)}</ul>
        {loading && <p role="status" className={k.muted} style={{ textAlign: "center", margin: "8px 0 0" }}>Đang tải…</p>}
        <p style={footer}>Liên hệ · Điều khoản</p>
      </div>
    </Shell>
  );
}

/** Đúng: nút "Xem thêm" có số đã xem, footer luôn tới được; quay lại từ chi tiết giữ đủ số bài đã tải và vị trí cuộn. */
export function Right() {
  const [count, setCount] = useState(BATCH);
  const [open, setOpen] = useState<number | null>(null);
  const [marked, setMarked] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  // App thật: lưu {count, scrollTop} vào history.state; ở đây giữ trong ref
  const saved = useRef<{ scrollTop: number; focusN: number } | null>(null);
  const focusAfterMore = useRef<number | null>(null);

  const openPost = (n: number) => {
    saved.current = { scrollTop: scroller.current?.scrollTop ?? 0, focusN: n };
    setOpen(n);
  };

  useLayoutEffect(() => {
    if (open !== null) return;
    const s = saved.current;
    if (s && scroller.current) {
      scroller.current.scrollTop = s.scrollTop;
      list.current?.querySelector<HTMLElement>(`[data-row="${s.focusN}"]`)?.focus({ preventScroll: true });
      setMarked(s.focusN);
      saved.current = null;
    }
    const n = focusAfterMore.current;
    if (n) {
      list.current?.querySelector<HTMLElement>(`[data-row="${n}"]`)?.focus({ preventScroll: true });
      focusAfterMore.current = null;
    }
  }, [open, count]);

  if (open) return <Shell><Detail n={open} onBack={() => setOpen(null)} /></Shell>;
  const done = count >= POSTS.length;
  return (
    <Shell>
      <div style={top}>Bài đã đăng</div>
      <div ref={scroller} className={k.scroller} style={{ top: 40, padding: 10 }}>
        <ul ref={list} className={k.list} style={{ gap: 4 }}>
          {POSTS.slice(0, count).map((p) => <Row key={p.n} p={p} onOpen={openPost} marked={p.n === marked} />)}
        </ul>
        {done ? (
          <p className={k.muted} style={{ textAlign: "center", margin: "8px 0 0" }}>Đã hiện đủ {POSTS.length} bài</p>
        ) : (
          <button type="button" className={k.btnGhost}
            onClick={() => { focusAfterMore.current = count + 1; setCount((c) => Math.min(POSTS.length, c + BATCH)); }}
            style={{ display: "block", width: "100%", marginTop: 6, padding: "9px 12px", fontSize: 13, background: "var(--k-bg)" }}>
            Xem thêm · {count}/{POSTS.length} bài
          </button>
        )}
        <p style={footer}>Liên hệ · Điều khoản</p>
      </div>
    </Shell>
  );
}
