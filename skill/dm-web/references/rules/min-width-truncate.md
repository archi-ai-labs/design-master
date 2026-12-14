<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# min-width-truncate — Cột chữ trong flex/grid có min-width 0 để chữ dài co lại được
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Phần tử con của flex hay grid chứa chữ dài (tên, đường dẫn, email) đặt min-width: 0, cột grid dùng minmax(0, 1fr), để chữ xuống dòng hay cắt được. Thiếu nó, chữ dài đẩy nút và cột bên cạnh ra khỏi khung.

- **Liên quan:** `truncate-with-full-text`, `reflow-320`, `resilient-content-length`, `equal-height-cards`


- **Nằm trong quy tắc gộp:** `text-fits`

## Quy tắc
- Trong hàng flex, phần tử co giãn chứa chữ (`flex: 1`) luôn kèm `min-width: 0`. Cột flex dọc thì cùng lý với `min-height: 0` khi cần cuộn bên trong.
- Trong grid, cột chứa chữ dài dùng `minmax(0, 1fr)` thay cho `1fr`, hoặc đặt `min-width: 0` trên ô.
- Đặt ở **mọi tầng** flex/grid lồng nhau từ khung ngoài tới chữ; thiếu một tầng là chữ vẫn đẩy được bố cục.
- `min-width: 0` chỉ cho phép co. Chữ co ra sao vẫn theo các quy tắc sẵn có: xuống tối đa 2 dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; chuỗi không có khoảng trắng (đường dẫn, email, mã) ngắt bằng `overflow-wrap` theo `reflow-320`.
- Nút, icon, số liệu bên cạnh đặt `flex: none` để giữ nguyên kích thước.

## Vì sao
Thiếu `min-width: 0`, một đường dẫn hay cái tên dài là đủ đẩy nút bên cạnh ra khỏi thẻ, và lỗi chỉ lộ ra với dữ liệu thật. MDN ghi rằng với flex item và grid item, giá trị mặc định `auto` của `min-width` thường bằng cỡ `min-content` của nội dung, tức không co nhỏ hơn chuỗi dài nhất không ngắt được. Vì vậy `text-overflow: ellipsis` trên một dòng hay `overflow-wrap: break-word` đặt bên trong không có tác dụng tới khi phần tử được phép co về 0.

## Sai và đúng
**Sai:** Thẻ "Link sự kiện Black Friday" có hai dòng Facebook và Zalo: logo, cột chữ gồm tên kênh và đường dẫn, nút ⧉ sao chép. Đường dẫn Facebook dài không có chỗ ngắt nên cột chữ không co, đẩy nút sao chép ra ngoài mép thẻ, mất hẳn khỏi khung nhìn.
**Đúng:** Cùng thẻ, cùng CSS ngắt chữ, chỉ thêm `min-width: 0` cho cột chữ. Đường dẫn xuống dòng trong cột của nó, nút sao chép đứng yên ở mép phải trên cả hai dòng.
**Tại sao khác:** Cột chữ được phép co về nhỏ hơn chuỗi dài nhất, nên phần ngắt dòng bên trong mới có chỗ chạy. Bố cục giữ nguyên dù dữ liệu dài tới đâu.

## Ngoại lệ
- Phần tử là khung cuộn (`overflow: auto` hay `hidden`): mức tối thiểu tự động đã là 0 theo MDN, không cần thêm.
- Phần tử không được phép co (nút, icon, ô số): đặt `flex: none`, không đặt `min-width: 0`.

## Cách kiểm
- Thay dữ liệu bằng chuỗi dài không có khoảng trắng (đường dẫn, email dài) và tên rất dài.
- Thu hẹp khung tới 320 px: nút và cột bên cạnh vẫn nằm trong thẻ, không có thanh cuộn ngang.
- DevTools → chọn phần tử co giãn chứa chữ: `min-width` đã tính là `0px`, không phải `auto`.
- Lưới: `grid-template-columns` dùng `minmax(0, 1fr)` cho cột chữ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const LINKS = [
  { mark: "f", color: "#1877f2", channel: "Facebook", url: "https://www.facebook.com/events/1873465029384756?ref=newsfeed" },
  { mark: "Z", color: "#0068ff", channel: "Zalo", url: "https://zalo.me/g/qkxbvw482910" },
];

/** Cùng markup, cùng CSS ngắt chữ (overflow-wrap: break-word); chỉ khác min-width của cột chữ. */
function Card({ textColumnMinWidth }: { textColumnMinWidth?: 0 }) {
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card}>
        <h2 style={{ margin: "0 0 10px", fontSize: 14 }}>Link sự kiện Black Friday</h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          {LINKS.map((l) => (
            <li key={l.channel} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span aria-hidden="true" style={{ flex: "none", width: 24, height: 24, borderRadius: 6, background: l.color, color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 }}>{l.mark}</span>
              <div style={{ flex: 1, minWidth: textColumnMinWidth }}>
                <div style={{ fontSize: 12, color: "var(--k-muted)" }}>{l.channel}</div>
                <div style={{ fontSize: 13, overflowWrap: "break-word" }}>{l.url}</div>
              </div>
              <button type="button" className={k.btnGhost} aria-label={`Sao chép đường dẫn ${l.channel}`} title={`Sao chép đường dẫn ${l.channel}`}
                style={{ flex: "none", padding: "6px 9px", fontSize: 14 }}>
                <span aria-hidden="true">⧉</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/** Sai: cột chữ flex: 1 nhưng min-width mặc định (auto = min-content) → đường dẫn dài đẩy nút ra ngoài thẻ. */
export function Wrong() {
  return <Card />;
}

/** Đúng: thêm min-width: 0 cho cột chữ → đường dẫn xuống dòng trong cột, nút đứng yên. */
export function Right() {
  return <Card textColumnMinWidth={0} />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — min-width (giá trị auto của flex item và grid item)](https://developer.mozilla.org/en-US/docs/Web/CSS/min-width)
