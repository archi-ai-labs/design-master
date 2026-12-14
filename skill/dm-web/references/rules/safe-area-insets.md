<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# safe-area-insets — Thanh và nút cố định tránh tai thỏ, thanh home
Di động & chạm · Hướng dẫn sử dụng (usage guideline) · nên

> Trang dùng viewport-fit=cover thì mọi thứ dính mép màn hình (header, thanh dưới, nút nổi, toast) cộng thêm env(safe-area-inset-*) vào padding hoặc vị trí, để tai thỏ, góc bo và thanh home không che chữ hay nút.

- **Liên quan:** `thumb-zone-actions`, `touch-target-size`, `consistent-placement`, `overscroll-contain`


## Quy tắc
- Áp khi trang tràn kín màn hình bằng `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. MDN khuyên rõ: dùng `cover` thì phải dùng biến safe area.
- Header dính trên: `padding-top: calc(12px + env(safe-area-inset-top))`.
- Thanh dưới cố định, nút nổi, toast ở đáy: cộng `env(safe-area-inset-bottom)` vào `padding-bottom` hoặc `bottom`. Phần chừa chỗ cho nội dung cuối trang theo `thumb-zone-actions`.
- Thanh, nút, drawer dính mép trái phải: cộng `env(safe-area-inset-left)` / `env(safe-area-inset-right)`, cần khi xoay ngang.
- Nền của thanh vẫn tràn tới mép màn; chỉ chữ và nút lùi vào vùng an toàn.
- Luôn cộng, không thay: giữ khoảng đệm thường của thanh rồi cộng thêm inset, vì trên máy tính inset bằng 0.

## Vì sao
Màn hình có tai thỏ, góc bo và thanh home thì chữ và nút dính sát mép bị che hoặc khó chạm, dù trên máy giả lập vuông vức trông vẫn đẹp. MDN định nghĩa `safe-area-inset-*` là khoảng cách từ mép màn tới vùng chắc chắn không bị hình dạng màn hình cắt, bằng 0 khi màn hình là hình chữ nhật. WebKit lấy đúng thanh điều hướng dưới làm ví dụ: không lùi vào thì "rất khó dùng".

## Sai và đúng
**Sai:** Trang "Lịch đăng" tràn kín iPhone. Chữ "Lịch đăng" ở header nằm sát mép trên, bị tai thỏ che một phần. Nút "＋ Tạo bài" ở thanh dưới đè lên thanh home của máy.
**Đúng:** Cùng trang. Nền header và thanh dưới vẫn tràn tới mép, nhưng chữ "Lịch đăng" lùi xuống dưới tai thỏ và nút "＋ Tạo bài" nằm trên thanh home. Viền chấm cho thấy phần đệm `env(safe-area-inset-*)` được cộng thêm.
**Tại sao khác:** Chữ đọc trọn, nút bấm được mà không vướng cử chỉ vuốt về màn hình chính. Viền chấm chỉ để minh hoạ.

## Ngoại lệ
- Trang không đặt `viewport-fit=cover`: Safari tự chừa vùng an toàn, không cần cộng inset.
- Nội dung cuộn thường (đoạn văn, danh sách giữa trang) không cần inset trên, dưới; chỉ thứ dính mép mới cần.

## Cách kiểm
- Tìm `viewport-fit=cover` trong `<head>`; nếu có, kiểm tiếp các bước dưới.
- Tìm mọi phần tử `position: fixed` hoặc `sticky` dính mép: mỗi cái có `env(safe-area-inset-…)` ở cạnh dính mép.
- Mở trên iPhone có tai thỏ (hoặc Simulator): chữ header không bị che, nút ở thanh dưới không chạm thanh home.
- Xoay ngang máy: nút và chữ không bị tai thỏ che ở mép trái hay phải.
- Mở trên máy tính: thanh trông như cũ, không có khoảng trống thừa.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

/** Inset của máy mô phỏng (px trong khung): tai thỏ ở trên, thanh home ở dưới. */
const INSET = { top: 26, bottom: 18 };
const POSTS = ["08:00 · Ra mắt IELTS", "11:30 · Hậu trường", "19:30 · Lịch thi thử"];

/** Viền chấm minh hoạ phần đệm safe-area được cộng thêm (chỉ để xem). */
const insetMark = { outline: "1.5px dashed var(--k-accent)", outlineOffset: -2 } as const;

function Device({ safe }: { safe: boolean }) {
  const top = safe ? INSET.top : 0;
  const bottom = safe ? INSET.bottom : 0;
  return (
    <div style={{ display: "grid", placeItems: "center", height: "100%" }}>
      <div style={{ position: "relative", width: 176, height: 240, borderRadius: 28, border: "6px solid var(--k-fg)", background: "var(--k-soft)", overflow: "hidden" }}>
        {/* Header dính trên: nền tràn tới mép, chữ lùi theo safe-area-inset-top */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", paddingTop: 6 + top, paddingBottom: 6, paddingLeft: 12 }}>
          {safe && <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: top, ...insetMark }} />}
          <h3 style={{ margin: 0, fontSize: 14 }}>Lịch đăng</h3>
        </div>

        <ul className={k.list} style={{ position: "absolute", top: 34 + INSET.top, left: 10, right: 10, gap: 4 }}>
          {POSTS.map((p) => <li key={p} className={k.card} style={{ padding: "5px 8px", fontSize: 12 }}>{p}</li>)}
        </ul>

        {/* Thanh dưới cố định: nền tràn tới mép, nút lùi theo safe-area-inset-bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "var(--k-bg)", borderTop: "1px solid var(--k-line)", padding: `6px 10px ${6 + bottom}px` }}>
          {safe && <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: bottom, ...insetMark }} />}
          <button type="button" className={k.btn} style={{ width: "100%", padding: "7px 10px", fontSize: 13, background: "var(--k-fg)" }}>＋ Tạo bài</button>
        </div>

        {/* Phần cứng của máy: tai thỏ và thanh home (vẽ trên cùng, như màn hình thật) */}
        <div aria-hidden="true" style={{ position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)", width: 64, height: 18, borderRadius: 10, background: "#000" }} />
        <div aria-hidden="true" style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 70, height: 5, borderRadius: 3, background: "#9aa0ab" }} />
      </div>
    </div>
  );
}

/** Sai: viewport-fit=cover nhưng không cộng safe-area — tai thỏ che tiêu đề, nút đè thanh home. */
export function Wrong() {
  return <Device safe={false} />;
}

/** Đúng: header và thanh dưới cộng env(safe-area-inset-top/bottom). */
export function Right() {
  return <Device safe />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — env()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env) · [MDN — Viewport meta element (viewport-fit)](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element) · [WebKit — Designing Websites for iPhone X](https://webkit.org/blog/7929/designing-websites-for-iphone-x/)
