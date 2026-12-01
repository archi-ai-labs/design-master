<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# equal-height-cards — Card cùng hàng cao bằng nhau
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Card hoặc tag cùng hàng, cùng lưới phải cao bằng nhau, số liệu canh đáy, bất kể nội dung dài hay ngắn.

- **Liên quan:** `aligned-form-grid`, `hide-empty-sections`

## Quy tắc
- Card (và tag, chip) nằm cùng một hàng hoặc cùng một lưới **cao bằng nhau**, theo phần tử cao nhất.
- Số liệu, nút hay dòng cuối của card **canh đáy**, thẳng hàng giữa các card, dù phần mô tả phía trên dài ngắn khác nhau.
- Làm bằng bố cục, không bằng chiều cao cố định:
  - lưới để `align-items: stretch` (mặc định);
  - card là flex cột;
  - dòng cuối `margin-top: auto`.
- Lưới nhiều hàng: mọi hàng cao bằng nhau (ví dụ `grid-auto-rows: 1fr`).

## Vì sao
Card lệch chiều cao làm hàng trông lởm chởm và cẩu thả. Khi số liệu nằm ở các độ cao khác nhau, mắt phải nhảy lên xuống để so sánh, trong khi so sánh là lý do các card được đặt cạnh nhau. Chiều cao đều và số liệu thẳng hàng cho phép đọc ngang một lượt.

## Sai và đúng
**Sai:** Ba card kênh Facebook, TikTok, YouTube. Card TikTok có mô tả dài nên cao hơn hẳn hai card kia. Số "12 bài", "8 video", "5 video" nằm ở ba độ cao khác nhau.
**Đúng:** Cùng ba card, cùng nội dung. Cả ba cao bằng card TikTok, đường kẻ và số liệu cuối card nằm trên một đường thẳng.
**Tại sao khác:** Hàng card thành một khối gọn. Ba con số đọc được trong một lần lướt ngang.

## Ngoại lệ
- Màn hẹp xếp card thành một cột: mỗi card cao theo nội dung, vì không còn card nào đứng cạnh để so.

## Cách kiểm
- Đổi mô tả của một card thành rất dài: các card cùng hàng phải cao theo, số liệu vẫn thẳng hàng.
- Tìm `height:` cố định trên card: không dùng để ép chiều cao bằng nhau (nội dung dài sẽ tràn hoặc bị cắt).
- Tìm `align-items: start` / `items-start` trên lưới card: thường là nguyên nhân card lệch.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

const CHANNELS = [
  { name: "Facebook", mark: "f", color: "#1877f2", note: "Bài ảnh kèm chữ dài", count: "12 bài" },
  { name: "TikTok", mark: "♪", color: "#111", note: "Video dọc dưới 60 giây, nhạc thịnh hành, phụ đề tiếng Việt", count: "8 video" },
  { name: "YouTube", mark: "▶", color: "#ff0033", note: "Video dài", count: "5 video" },
];

function Mark({ c }: { c: (typeof CHANNELS)[number] }) {
  return <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: c.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 700, flex: "none" }}>{c.mark}</span>;
}

function Grid({ equal }: { equal: boolean }) {
  // Đúng: lưới kéo giãn mọi card bằng card cao nhất, số liệu đẩy xuống đáy bằng margin-top: auto
  const grid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, alignItems: equal ? "stretch" : "start", padding: 14 };
  return (
    <div style={{ height: "100%", display: "grid", alignContent: "center" }}>
      <ul style={{ ...grid, listStyle: "none", margin: 0 }} aria-label="Kênh đăng">
        {CHANNELS.map((c) => (
          <li key={c.name} className={k.card} style={{ padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            <strong style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><Mark c={c} />{c.name}</strong>
            <span className={k.muted} style={{ margin: 0 }}>{c.note}</span>
            <span style={{ marginTop: equal ? "auto" : 4, paddingTop: 6, borderTop: "1px solid var(--k-line)", fontWeight: 600, fontSize: 13 }}>{c.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: card cao theo nội dung, số liệu mỗi card một độ cao. */
export function Wrong() {
  return <Grid equal={false} />;
}

/** Đúng: card cùng hàng cao bằng nhau, số liệu canh đáy. */
export function Right() {
  return <Grid equal />;
}
```

Nguồn: [MDN — align-items (stretch trong grid và flex)](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items)
