<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# scroll-margin-anchor — Nhảy tới mục bằng link neo thì tiêu đề không nằm dưới header dính
Thứ bậc & định hướng · Hướng dẫn sử dụng (usage guideline) · nên

> Trang có header dính thì mục được nhảy tới bằng link #neo (mục lục, link chia sẻ tới một phần) dừng ngay dưới header: đặt scroll-margin-top trên tiêu đề đích, hoặc scroll-padding-top trên khung cuộn, bằng chiều cao header cộng một khoảng nhỏ.

- **Liên quan:** `visible-focus`, `skip-to-content`, `headings-in-order`, `url-keeps-state`, `sticky-table-header`

## Quy tắc
- Mục có thể là đích của link neo (`<h2 id="schedule">` trong mục lục, link "Sao chép liên kết tới phần này") phải hiện **trọn vẹn ngay dưới header dính** khi nhảy tới, không khuất sau header.
- Cách gọn, dùng chung với `visible-focus`: đặt `scroll-padding-top` trên khung cuộn (thường là `html`) bằng chiều cao header. Một chỗ lo cả focus bàn phím lẫn link neo.
- Khi đích cần khoảng riêng (khung cuộn khác, tiêu đề cần thêm khoảng thở): đặt `scroll-margin-top` trên chính tiêu đề, ví dụ `scroll-margin-top: calc(var(--header-h) + 8px)`.
- Lấy chiều cao header từ một biến CSS (`--header-h`), không gõ số riêng ở nhiều chỗ. Header đổi cao theo cỡ màn hình thì biến đổi theo.

## Vì sao
Bấm mục lục mà tiêu đề đích nằm khuất sau header dính thì người dùng tưởng nhảy sai chỗ và phải cuộn ngược lên tìm. Đặc tả CSS Scroll Snap của W3C ghi rằng khi nhảy tới một phần tử theo neo, trình duyệt dùng vùng có tính `scroll-margin` của phần tử đó, kể cả khi không dùng snap. Cũng theo đặc tả, `scroll-padding` dùng để loại khỏi khung nhìn phần bị thanh công cụ cố định che. WCAG 2.4.11 nêu header dính là thứ hay che mất phần tử đang focus, và kỹ thuật C43 dùng `scroll-padding` để sửa.

## Sai và đúng
**Sai:** Trang "Hướng dẫn đăng bài" có header dính chứa mục lục "Chuẩn bị · Lên lịch · Duyệt bài". Bấm "Lên lịch": khung cuộn nhảy tới, nhưng tiêu đề "Lên lịch" và dòng đầu của đoạn văn nằm khuất sau header.
**Đúng:** Cùng trang, tiêu đề có `scroll-margin-top` bằng chiều cao header cộng 8 px. Bấm "Lên lịch" hay "Duyệt bài": tiêu đề dừng ngay dưới header, đọc được trọn.
**Tại sao khác:** Trình duyệt trừ sẵn phần bị header che khi tính chỗ dừng. Người dùng thấy ngay mình đã tới đúng mục.

## Ngoại lệ
- Trang không có header dính hay thanh cố định ở trên: không cần.
- Header tự ẩn khi cuộn xuống: vẫn đặt khoảng, vì header có thể hiện lại đúng lúc nhảy.

## Cách kiểm
- Mở trang có mục lục, bấm từng mục: tiêu đề đích hiện trọn ngay dưới header, không bị che chữ nào.
- Mở thẳng URL có `#neo` trong tab mới: tiêu đề đích cũng không bị header che.
- Đổi sang cỡ mobile (header thường cao khác): lặp lại hai bước trên.
- Nhấn Tab qua các link trong nội dung khi đã cuộn: phần tử đang focus không nằm dưới header (dùng chung khoảng với `visible-focus`).

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useRef, type CSSProperties } from "react";

const HEADER_H = 64; // chiều cao header dính (px)
const GAP = 8;

const SECTIONS = [
  { key: "prepare", title: "Chuẩn bị", text: "Viết tiêu đề ngắn, chọn ảnh bìa ngang và gắn đúng nhãn khoá học. Kiểm lại chính tả trước khi gửi duyệt." },
  { key: "schedule", title: "Lên lịch", text: "Chọn kênh và giờ đăng. Bài cho phụ huynh nên đăng buổi tối; bài cho học viên đăng trước giờ học." },
  { key: "review", title: "Duyệt bài", text: "Trưởng nhóm xem bản nháp, bấm Duyệt hoặc Yêu cầu sửa kèm ghi chú. Bài đã duyệt tự đăng đúng giờ." },
];

/**
 * Nhảy tới neo bên trong khung cuộn của demo (không đổi hash, không cuộn trang gallery).
 * Đọc scroll-margin-top đã tính của đích, đúng như trình duyệt làm khi theo link #neo.
 */
function jump(scroller: HTMLElement, target: HTMLElement) {
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - margin;
  scroller.scrollTo({ top });
}

function Doc({ headingStyle }: { headingStyle: CSSProperties }) {
  const base = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const id = (key: string) => `${base}-${key}`;
  return (
    <div ref={scroller} style={{ height: "100%", overflowY: "auto", background: "var(--k-bg)" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 1, height: HEADER_H, boxSizing: "border-box", padding: "8px 12px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", boxShadow: "0 2px 6px rgb(16 24 40 / .08)" }}>
        <strong style={{ fontSize: 14 }}>Hướng dẫn đăng bài</strong>
        <nav aria-label="Mục lục">
          <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0, display: "flex", gap: 14 }}>
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <a href={`#${id(s.key)}`} style={{ fontSize: 13, color: "var(--k-accent)" }}
                  onClick={(e) => {
                    e.preventDefault();
                    const t = document.getElementById(id(s.key));
                    if (scroller.current && t) jump(scroller.current, t);
                  }}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div style={{ padding: "4px 12px 180px" }}>
        {SECTIONS.map((s) => (
          <section key={s.key}>
            <h2 id={id(s.key)} style={{ fontSize: 14, margin: "14px 0 4px", ...headingStyle }}>{s.title}</h2>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>{s.text}</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.5, color: "var(--k-muted)" }}>Xem thêm mẫu bài ở thư viện chung của nhóm.</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Sai: tiêu đề đích không có scroll-margin-top → nhảy tới thì nằm khuất sau header dính. */
export function Wrong() {
  return <Doc headingStyle={{}} />;
}

/** Đúng: scroll-margin-top = chiều cao header + 8px → tiêu đề dừng ngay dưới header. */
export function Right() {
  return <Doc headingStyle={{ scrollMarginTop: HEADER_H + GAP }} />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [W3C — CSS Scroll Snap Module Level 1 (scroll-margin, scroll-padding)](https://www.w3.org/TR/css-scroll-snap-1/) · [MDN — scroll-margin-top](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top) · [WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
