<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# long-list-keeps-place — Danh sách dài dùng "Xem thêm", quay lại đúng chỗ
Bảng & số liệu · Mẫu giải pháp UX (pattern) · nên

> Danh sách dài trên trang có footer, hoặc người dùng sẽ mở từng mục rồi quay lại, dùng nút "Xem thêm" hoặc phân trang thay cho cuộn vô hạn. Mở một mục rồi Back thì danh sách còn đủ số mục đã tải và đúng chỗ đã cuộn.

- **Liên quan:** `url-keeps-state`, `no-dead-ends`, `response-time-feedback`, `skeleton-matches-layout`


- **Nằm trong quy tắc gộp:** `long-lists`

## Quy tắc
- Danh sách việc cần tìm, so sánh hay mở từng mục (bài đăng, hoá đơn, học viên): dùng nút **"Xem thêm"** cuối danh sách hoặc phân trang. Không tự tải thêm khi cuộn tới đáy.
- Trang có footer (liên hệ, điều khoản, chính sách): không dùng cuộn vô hạn, vì footer bị đẩy đi mãi.
- Nút "Xem thêm" ghi rõ đã xem bao nhiêu: "Xem thêm · 6/18 bài". Hết mục thì bỏ nút, ghi "Đã hiện đủ 18 bài".
- Bấm "Xem thêm": mục mới nối vào dưới, chỗ đang đọc đứng yên, focus chuyển tới mục mới đầu tiên.
- Mở một mục rồi Back: danh sách còn **đủ số mục đã tải** (không chỉ trang đầu) và **đúng chỗ đã cuộn**. Mục vừa mở nằm trong tầm nhìn.
- Cách làm: lưu số mục đã tải và vị trí cuộn vào `history.state` (hoặc bộ nhớ đệm theo URL). Danh sách tải dữ liệu không đồng bộ thì đặt `history.scrollRestoration = "manual"` và tự cuộn lại sau khi đã dựng đủ mục.
- Số trang trong URL là việc của `url-keeps-state`; quy tắc này lo số mục đã tải bằng "Xem thêm" và vị trí cuộn.

## Vì sao
Cuộn vô hạn dễ làm người dùng mất chỗ đang xem khi mở một mục rồi quay lại, và có thể chặn họ tới footer. NN/g ghi rằng nhiều trang không giữ chỗ trong danh sách, người dùng quay lại thì thấy mình ở đầu danh sách; nút Load More thì cho tới được footer. NN/g cũng nói không có kiểu nào hợp mọi trang, nên quy tắc chỉ áp cho danh sách để tìm và mở từng mục.

## Sai và đúng
**Sai:** Danh sách "Bài đã đăng" tự tải thêm khi cuộn tới đáy, dòng "Liên hệ · Điều khoản" bị đẩy xuống mãi. Mở bài thứ 7 rồi bấm "Quay lại": danh sách về đầu, chỉ còn 6 bài đầu.
**Đúng:** Cuối danh sách có nút "Xem thêm · 6/18 bài" và footer ngay dưới. Bấm Xem thêm, mở bài thứ 7, bấm "Quay lại": vẫn đủ 12 bài, đúng chỗ đã cuộn, bài thứ 7 được đánh dấu.
**Tại sao khác:** Người dùng quyết định khi nào tải thêm và luôn tới được footer. Quay lại từ chi tiết không phải cuộn lại từ đầu để tìm chỗ cũ.

## Ngoại lệ
- Dòng nội dung đồng loại để lướt không có đích cụ thể (bảng tin, gợi ý cảm hứng), trang không có footer: cuộn vô hạn được, nhưng vẫn phải giữ chỗ khi Back.
- Danh sách ngắn (vừa một hai màn hình): hiện hết, không cần Xem thêm hay phân trang.
- Danh sách cần nhảy tới trang cụ thể hoặc chia sẻ đúng trang: dùng phân trang có số trang trong URL (`url-keeps-state`).

## Cách kiểm
- Cuộn tới cuối danh sách: thấy nút "Xem thêm" kèm số đã xem, và footer ngay dưới.
- Bấm Xem thêm hai lần, cuộn xuống giữa, mở một mục.
- Bấm Back của trình duyệt: danh sách còn đủ mục đã tải, mục vừa mở nằm trong tầm nhìn.
- Làm lại với mạng chậm (DevTools › Slow 4G): vị trí vẫn đúng sau khi dữ liệu tải xong.
- Dùng Tab sau khi bấm Xem thêm: focus đang ở mục mới đầu tiên.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useLayoutEffect, useRef, useState, type ReactNode, type UIEvent } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [NN/g — Infinite Scrolling: When to Use It, When to Avoid It](https://www.nngroup.com/articles/infinite-scrolling-tips/) · [MDN — History: scrollRestoration](https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration)
