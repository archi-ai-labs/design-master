<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# skeleton-matches-layout — Skeleton đúng hình bố cục thật, không spinner che cả trang
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · nên

> Trang hoặc một phần trang đang tải hiện skeleton đúng hình nội dung sắp tới (cùng số dòng, cùng chỗ ảnh, chữ), ngay tại chỗ đó. Không dùng spinner che cả trang. Skeleton không chứa chữ hay số giả.

- **Liên quan:** `response-time-feedback`, `error-state-retry`, `no-fake-numbers`, `skeleton-shimmer`, `content-fade-in`


- **Nằm trong quy tắc gộp:** `loading-feedback`

## Quy tắc
- Phần đang tải hiện skeleton **cùng hình bố cục** với nội dung thật: cùng số dòng dự kiến, ô vuông ở chỗ logo/ảnh, thanh dài ngắn ở chỗ tiêu đề và dòng phụ.
- Skeleton nằm **đúng chỗ** nội dung sẽ hiện. Phần đã có (tiêu đề trang, thanh lọc, nút) vẫn hiện và dùng được.
- Không phủ cả trang bằng lớp mờ + spinner. Không để trang trắng chỉ có khung đầu, chân.
- Skeleton là khối xám trơn: **không chứa chữ, số, ngày giờ giả** (`no-fake-numbers`).
- Nội dung thật thay skeleton tại chỗ, không làm xô lệch bố cục.
- Vùng đang tải có `aria-busy="true"` và một dòng ẩn `role="status"` "Đang tải lịch đăng". Skeleton tự nó `aria-hidden`.
- Hiệu ứng ánh sáng chạy qua (shimmer) là tuỳ chọn, phải tắt khi người dùng bật giảm chuyển động.

## Vì sao
Skeleton đúng hình cho người dùng biết trước cái gì sắp hiện và ở đâu, nên chờ đỡ khó chịu hơn và không giật khi nội dung tới. NN/g khuyên dùng skeleton cho tải cả trang trong khoảng dưới 10 giây, và skeleton phải phản chiếu cấu trúc trang thật. Khung chỉ có đầu, chân trông như trang hỏng; spinner che cả trang chặn luôn những phần đã dùng được.

## Sai và đúng
**Sai:** Bấm "Tải lại" ở "Lịch đăng tuần này": cả khung bị một lớp phủ che kín, chỉ còn vòng "Đang tải…" ở giữa. Tiêu đề và nút cũng biến mất cho tới khi tải xong.
**Đúng:** Tiêu đề và nút "Tải lại" vẫn ở nguyên chỗ. Ba dòng bài được thay bằng ba dòng skeleton: ô vuông ở chỗ logo kênh, một thanh dài ở chỗ tên bài, một thanh ngắn ở chỗ giờ đăng. Tải xong, bài hiện đúng vào các dòng đó.
**Tại sao khác:** Người dùng vẫn thấy mình đang ở đâu và sắp thấy gì. Khi nội dung tới, mắt không phải tìm lại vì mọi thứ nằm đúng chỗ skeleton đã giữ.

## Ngoại lệ
- Tải xong trước 300 ms: không hiện skeleton, vì nháy lên rồi tắt chỉ gây rối (`min-loading-duration`).
- Một khối nhỏ đơn lẻ (một thẻ, một video): spinner nhỏ trong khối đó được dùng.
- Việc không phải tải trang (tải tệp lên, xuất tệp) và việc từ 10 giây: dùng thanh tiến độ theo `response-time-feedback`.
- Tải xong mà không có dữ liệu: hiện một dòng nói rõ chưa có gì. Tải lỗi: theo `error-state-retry`.

## Cách kiểm
- Bật giả lập mạng chậm, mở trang: skeleton hiện đúng chỗ, đúng hình (đặt ảnh chụp skeleton cạnh ảnh chụp trang thật để so).
- Trong lúc tải, thanh lọc, tiêu đề, nút đã có vẫn bấm được.
- Đọc skeleton: không có chữ hay số nào.
- Tải xong: không có phần nào nhảy vị trí.
- Bật giảm chuyển động: skeleton đứng yên.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState } from "react";
import { k } from "../demo-kit";

const LOAD_MS = 1800;
const POSTS = [
  { title: "Ra mắt khoá IELTS", when: "Thứ 2 · 19:30", mark: "f", color: "#1877f2" },
  { title: "Video hậu trường lớp học", when: "Thứ 4 · 20:00", mark: "▶", color: "#ff0033" },
  { title: "Mẹo luyện nghe mỗi ngày", when: "Thứ 6 · 12:00", mark: "♪", color: "#111" },
];
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const rowStyle = { padding: "8px 12px", display: "flex", alignItems: "center", gap: 10, minHeight: 50, boxSizing: "border-box" } as const;

function useReload() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), LOAD_MS);
    return () => clearTimeout(t);
  }, [loading]);
  return { loading, reload: () => setLoading(true) };
}

function Header({ id, onReload }: { id: string; onReload: () => void }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Lịch đăng tuần này</h2>
      <button type="button" className={k.btnGhost} style={{ padding: "6px 12px", fontSize: 13 }} onClick={onReload}>↻ Tải lại</button>
    </div>
  );
}

function Post({ p }: { p: (typeof POSTS)[number] }) {
  return (
    <li className={k.card} style={rowStyle}>
      <span aria-hidden="true" style={{ width: 24, height: 24, borderRadius: 6, background: p.color, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flex: "none" }}>{p.mark}</span>
      <span style={{ display: "grid" }}><span>{p.title}</span><span style={{ fontSize: 12, color: "var(--k-muted)" }}>{p.when}</span></span>
    </li>
  );
}

/** Skeleton cùng hình một dòng bài: ô vuông logo + thanh tên bài + thanh giờ. Không có chữ hay số. */
function SkeletonRow({ w }: { w: number }) {
  const bar = { display: "block", borderRadius: 4, background: "#dcdfe5" } as const;
  return (
    <li className={k.card} style={rowStyle} aria-hidden="true">
      <span style={{ ...bar, width: 24, height: 24, borderRadius: 6, flex: "none" }} />
      <span style={{ display: "grid", gap: 6 }}><span style={{ ...bar, width: w, height: 11 }} /><span style={{ ...bar, width: 84, height: 9 }} /></span>
    </li>
  );
}

const wrap = { padding: 14, display: "grid", gap: 10, alignContent: "start", position: "relative", height: "100%", boxSizing: "border-box" } as const;

/** Sai: lớp phủ trắng + vòng "Đang tải…" che cả khung, tiêu đề và nút cũng mất. */
export function Wrong() {
  const id = useId();
  const { loading, reload } = useReload();
  return (
    <section aria-labelledby={id} style={wrap}>
      <Header id={id} onReload={reload} />
      <ul className={k.list}>{POSTS.map((p) => <Post key={p.title} p={p} />)}</ul>
      {loading && (
        <div role="status" style={{ position: "absolute", inset: 0, background: "var(--k-soft)", display: "grid", placeItems: "center", color: "var(--k-muted)", zIndex: 2 }}>
          ⟳ Đang tải…
        </div>
      )}
    </section>
  );
}

/** Đúng: tiêu đề + nút giữ nguyên; danh sách thay bằng skeleton cùng hình; aria-busy + status ẩn. */
export function Right() {
  const id = useId();
  const { loading, reload } = useReload();
  return (
    <section aria-labelledby={id} style={wrap}>
      <Header id={id} onReload={reload} />
      <ul className={k.list} aria-busy={loading}>
        {loading ? [150, 190, 170].map((w, i) => <SkeletonRow key={i} w={w} />) : POSTS.map((p) => <Post key={p.title} p={p} />)}
      </ul>
      <span role="status" style={hidden}>{loading ? "Đang tải lịch đăng" : ""}</span>
    </section>
  );
}
```

Nguồn: [NN/g — Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) · [NN/g — Progress Indicators Make a Slow System Less Insufferable](https://www.nngroup.com/articles/progress-indicators/)
