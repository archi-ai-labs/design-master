<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# image-dimensions — Ảnh và video giữ chỗ sẵn, trang không nhảy khi tải xong
Hiệu năng & tải trang · Hướng dẫn sử dụng (usage guideline) · nên

> Mọi <img> và <video> khai width và height (hoặc khung có aspect-ratio) để trình duyệt giữ đúng chỗ trước khi tải xong. Chữ và nút bên dưới không bị đẩy đi khi ảnh hiện ra.

- **Liên quan:** `lazy-below-fold`, `skeleton-matches-layout`, `alt-text-for-meaning`, `reflow-320`


- **Nằm trong quy tắc gộp:** `image-loading`

## Quy tắc
- `<img>` và `<video>` luôn có thuộc tính `width` và `height` bằng số pixel gốc của tệp (số nguyên, không đơn vị). CSS vẫn co ảnh theo khung: `width: 100%; height: auto`.
- Ảnh có nhiều cỡ (`srcset`): `width`/`height` theo tỉ lệ của ảnh lớn nhất.
- Không biết trước kích thước (ảnh người dùng tải lên, ảnh từ CMS): đặt ảnh trong khung có `aspect-ratio` cố định và `object-fit: cover`, hoặc lưu kích thước khi tải lên rồi trả về cùng URL.
- Khung đang chờ ảnh là khối nền xám trơn, không chữ (theo `skeleton-matches-layout`).
- Ảnh tải chậm (`loading="lazy"`, xem `lazy-below-fold`) càng phải có kích thước: tải muộn thì nhảy đúng lúc người dùng đang đọc.
- Nhúng ngoài (video YouTube, bản đồ, iframe quảng cáo) cũng giữ chỗ bằng `aspect-ratio` hoặc chiều cao tối thiểu.

## Vì sao
Ảnh tải xong sau chữ mà không có chỗ dành sẵn sẽ đẩy chữ và nút xuống, người dùng đọc mất dòng hoặc bấm nhầm. web.dev khuyên luôn khai `width` và `height` cho ảnh và video để trình duyệt dành đúng chỗ trong lúc tải, và đặt mục tiêu điểm dịch chuyển bố cục (CLS) từ 0,1 trở xuống. MDN ghi rõ: có hai thuộc tính này, trình duyệt tính được tỉ lệ khung trước khi ảnh về.

## Sai và đúng
**Sai:** Thẻ bài "Ra mắt khoá IELTS cấp tốc" hiện chữ và nút "Duyệt bài" trước. Hơn một giây sau ảnh bìa về, chèn vào giữa, đẩy đoạn mô tả và nút xuống cả trăm pixel. Bấm "Tải lại ảnh" để xem lại cú nhảy.
**Đúng:** Cùng thẻ, khung ảnh có sẵn đúng tỉ lệ, nền xám trong lúc chờ. Ảnh về thì lấp vào khung; chữ và nút "Duyệt bài" đứng yên từ đầu.
**Tại sao khác:** Trình duyệt biết trước ảnh chiếm bao nhiêu chỗ nên bố cục cuối cùng có ngay từ lần vẽ đầu. Thứ người dùng đang nhìn hay sắp bấm không bị dời đi.

## Ngoại lệ
- Icon và ảnh nhỏ trong dòng chữ có kích thước cố định bằng CSS (ví dụ 16×16) thì không cần thêm thuộc tính, miễn chỗ đã cố định trước khi tải.
- Ảnh nền bằng CSS (`background-image`) không đẩy bố cục, vì khối chứa đã có kích thước riêng.

## Cách kiểm
- Mở DevTools → Network, chọn mạng chậm, tải lại trang: chữ và nút không dịch chuyển khi từng ảnh hiện ra.
- Tìm trong mã mọi `<img` và `<video`: mỗi cái có `width` và `height`, hoặc nằm trong khung có `aspect-ratio`.
- Chạy Lighthouse hoặc xem Performance → Layout shifts: CLS từ 0,1 trở xuống, không có dịch chuyển nào do ảnh.
- Thử ảnh người dùng tải lên có tỉ lệ lạ (rất dọc, rất ngang): khung vẫn giữ nguyên tỉ lệ đã đặt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

/** Ảnh bìa minh hoạ (SVG trừu tượng, 640×200). */
const COVER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="200" viewBox="0 0 640 200"><rect width="640" height="200" fill="#dfe7fb"/><circle cx="530" cy="62" r="30" fill="#f6c35b"/><path d="M0 170 L150 92 L290 160 L420 100 L640 180 V200 H0Z" fill="#7d97e0"/></svg>',
)}`;
const W = 640, H = 200;
const LOAD_MS = 1200; // mô phỏng ảnh về chậm hơn chữ

/** Mô phỏng mạng: ảnh "về" sau LOAD_MS; bấm Tải lại thì chạy lại. */
function useCoverLoaded() {
  const [round, setRound] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(false);
    const t = setTimeout(() => setLoaded(true), LOAD_MS);
    return () => clearTimeout(t);
  }, [round]);
  return { loaded, reload: () => setRound((r) => r + 1) };
}

function Post({ cover, onReload }: { cover: ReactNode; onReload: () => void }) {
  return (
    <div style={{ padding: 12 }}>
      <article className={k.card} style={{ display: "grid", gap: 8, padding: 12 }}>
        <h2 style={{ margin: 0, fontSize: 14 }}>Ra mắt khoá IELTS cấp tốc</h2>
        {cover}
        <p style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Khai giảng 05/12, tối thứ 3, 5, 7 ở Cầu Giấy.</p>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "7px 10px", fontSize: 12 }} onClick={onReload}>↻ Tải lại ảnh</button>
          <button type="button" className={k.btn} style={{ padding: "7px 12px", fontSize: 13 }}>Duyệt bài</button>
        </div>
      </article>
    </div>
  );
}

const ALT = "Ảnh bìa khoá IELTS cấp tốc";

/** Sai: <img> không có width/height. Trước khi ảnh về, nó cao 0 px; ảnh về thì đẩy chữ và nút xuống. */
export function Wrong() {
  const { loaded, reload } = useCoverLoaded();
  return (
    <Post onReload={reload} cover={loaded && <img src={COVER} alt={ALT} style={{ width: "100%", height: "auto", display: "block", borderRadius: 6 }} />} />
  );
}

/** Đúng: width/height khai sẵn + khung aspect-ratio nền xám; ảnh về lấp vào khung, không gì dịch chuyển. */
export function Right() {
  const { loaded, reload } = useCoverLoaded();
  return (
    <Post onReload={reload} cover={
      <div style={{ aspectRatio: `${W} / ${H}`, background: "var(--k-soft)", borderRadius: 6, overflow: "hidden" }}>
        {loaded && <img src={COVER} alt={ALT} width={W} height={H} style={{ width: "100%", height: "auto", display: "block" }} />}
      </div>
    } />
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [web.dev — Optimize Cumulative Layout Shift](https://web.dev/articles/optimize-cls) · [web.dev — Cumulative Layout Shift (CLS)](https://web.dev/articles/cls) · [MDN — <img>: width, height và tỉ lệ khung](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)
