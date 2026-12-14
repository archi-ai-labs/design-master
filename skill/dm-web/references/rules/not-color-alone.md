<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# not-color-alone — Không dùng màu làm dấu hiệu duy nhất
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Màu không được là dấu hiệu duy nhất. Trạng thái dùng icon màu, mỗi trạng thái một hình (✓, !, ◷, ✕), gọn như chấm màu; nghĩa của nó giải thích khi rê chuột/focus hoặc trong chú giải. Không bắt buộc nhãn chữ.

- **Liên quan:** `contrast-aa`, `attention-is-warm`, `red-means-danger`, `required-mark-warm`


## Quy tắc
- Trạng thái (đã đăng, chờ duyệt, lỗi) dùng **icon màu, mỗi trạng thái một hình**: ✓ xong, ◷ đang chờ, ! lỗi, ✕ huỷ. Icon cỡ bằng chấm màu, giữ dòng gọn.
- Nghĩa của icon có lời giải thích: tooltip khi rê chuột **và** khi focus bằng bàn phím, hoặc một dòng chú giải gọn. Màn cảm ứng không có rê chuột: dùng chú giải, hoặc chạm để mở giải thích.
- Không bắt buộc nhãn chữ cạnh icon. Có chỗ và nhãn ngắn thì thêm cũng được.
- Icon có `aria-label` nói trạng thái (và lý do nếu có), để trình đọc màn hình đọc được.
- Chấm màu trơn, các trạng thái chỉ khác nhau về màu: không đạt.
- Ô lỗi trong form: viền đỏ kèm icon và dòng nói lỗi gì, không chỉ đổi viền. Link giữa đoạn văn: có gạch chân. Biểu đồ nhiều chuỗi: khác nét, hoa văn hoặc nhãn trực tiếp.
- Màu vẫn giữ nghĩa theo các quy tắc màu (cam = chờ, đỏ = lỗi); quy tắc này chỉ yêu cầu thêm hình dạng khác nhau.

## Vì sao
Người phân biệt đỏ–xanh kém thấy chấm xanh và chấm đỏ gần như giống hệt, nên màu một mình không truyền được nghĩa. Icon khác hình giữ được sự gọn của chấm màu mà bỏ màu đi vẫn phân biệt được; đây là thông tin không chỉ dựa vào màu theo WCAG 1.4.1. Nhãn chữ thì dài ngắn không đều và chiếm chỗ, nên để phần giải thích hiện khi cần.

## Sai và đúng
**Sai:** Ba bài trong "Bài tuần này", trạng thái chỉ là một chấm tròn xanh, cam, đỏ ở cuối dòng. Rê chuột vào chấm cũng không có giải thích gì.
**Đúng:** Cùng ba bài, cùng cỡ và màu, nhưng mỗi chấm mang một hình: ✓, ◷, !. Rê chuột hoặc Tab vào icon hiện giải thích, ví dụ "Lỗi đăng: kênh YouTube mất kết nối".
**Tại sao khác:** Dòng vẫn gọn như chấm màu, nhưng bỏ màu đi vẫn phân biệt được trạng thái nhờ hình icon, và ai chưa hiểu icon thì có lời giải thích ngay tại chỗ.

## Ngoại lệ
- Khác biệt giữa link đã xem và chưa xem chỉ bằng màu được miễn.
- Link trong menu, thanh điều hướng, danh sách link: vị trí đã cho biết đó là link, không bắt buộc gạch chân.
- Màu chỉ để trang trí, không mang nghĩa (màu nhận diện của từng dự án): không cần icon.

## Cách kiểm
- Chụp màn hình rồi chuyển sang đen trắng (hoặc bật bộ lọc mù màu trong DevTools › Rendering): các trạng thái vẫn phân biệt được nhờ hình.
- Rê chuột vào từng icon trạng thái: có giải thích. Bấm Tab tới icon: giải thích cũng hiện, Esc tắt được.
- Đọc bằng trình đọc màn hình: icon đọc ra tên trạng thái, không im lặng.
- Gây một lỗi form: có icon và dòng chữ, không chỉ viền đỏ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type ReactNode } from "react";
import { k } from "../demo-kit";

type State = "ok" | "wait" | "fail";
const POSTS: { title: string; channel: string; state: State; why: string }[] = [
  { title: "Bài ra mắt khoá học", channel: "Facebook", state: "ok", why: "Đã đăng lúc 9:00 thứ Hai" },
  { title: "Video hậu trường", channel: "TikTok", state: "wait", why: "Chờ duyệt: chị Lan đang xem" },
  { title: "Livestream tư vấn", channel: "YouTube", state: "fail", why: "Lỗi đăng: kênh YouTube mất kết nối" },
];
const COLOR: Record<State, string> = { ok: "var(--k-ok)", wait: "var(--k-warn)", fail: "var(--k-danger)" };
const SIZE = 18; // Sai và Đúng cùng cỡ: icon gọn như chấm màu

/** Mỗi trạng thái một hình (✓, ◷, !), vẽ bằng SVG để không bị đổi thành emoji màu. */
const GLYPH: Record<State, ReactNode> = {
  ok: <path d="M3.2 6.3 5.2 8.3 8.9 4.2" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  wait: (
    <g fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="6" cy="6" r="3.6" /><path d="M6 4.1v2.1l1.4 1" />
    </g>
  ),
  fail: (
    <g fill="#fff">
      <rect x="5.2" y="2.6" width="1.6" height="4.6" rx=".8" /><circle cx="6" cy="9" r=".95" />
    </g>
  ),
};

function List({ mark }: { mark: (p: (typeof POSTS)[number]) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <h2 style={{ margin: 0, fontSize: 13 }}>Bài tuần này</h2>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
            <span style={{ flex: 1, display: "grid" }}>
              <span style={{ fontWeight: 600 }}>{p.title}</span>
              <span className={k.muted}>{p.channel}</span>
            </span>
            {mark(p)}
          </li>
        ))}
      </ul>
    </div>
  );
}

const dot = (s: State) => ({ width: SIZE, height: SIZE, borderRadius: 999, background: COLOR[s], flex: "none", display: "inline-grid", placeItems: "center" }) as const;

/** Icon trạng thái: rê chuột hoặc focus thì hiện giải thích (tooltip), Esc tắt. Rê sang tooltip vẫn giữ nó mở. */
function StatusIcon({ state, why }: { state: State; why: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span data-state={state} style={{ position: "relative", display: "inline-flex", flex: "none" }}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span role="img" aria-label={why} tabIndex={0} style={{ ...dot(state), outlineOffset: 2 }}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">{GLYPH[state]}</svg>
      </span>
      {open && (
        <span aria-hidden="true" style={{ position: "absolute", right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)", whiteSpace: "nowrap", background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "5px 9px", borderRadius: 6, boxShadow: "0 4px 12px rgb(0 0 0 / .18)", pointerEvents: "auto" }}>
          {why}
        </span>
      )}
    </span>
  );
}

/** Sai: trạng thái chỉ là chấm màu xanh / cam / đỏ, rê chuột cũng không có giải thích. Người mù màu đỏ–xanh thấy ba chấm gần giống nhau. */
export function Wrong() {
  return <List mark={(p) => <span data-state={p.state} style={dot(p.state)} />} />;
}

/** Đúng: cùng cỡ, cùng màu, mỗi trạng thái một hình icon; rê chuột hoặc Tab vào icon hiện lời giải thích. Không cần nhãn chữ dài. */
export function Right() {
  return <List mark={(p) => <StatusIcon state={p.state} why={p.why} />} />;
}
```

Nguồn: [WCAG 2.2 Understanding 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) · [WCAG 2.2 Understanding 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
