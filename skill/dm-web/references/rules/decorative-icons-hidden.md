<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# decorative-icons-hidden — Icon trang trí cạnh chữ được ẩn khỏi trình đọc màn hình
Icon · Hướng dẫn sử dụng (usage guideline) · nên

> Icon, ký tự hay emoji đứng cạnh chữ cùng nghĩa (＋ Tạo bài, 📅 Lịch đăng, Xem báo cáo →) nằm trong phần tử aria-hidden="true", để tên đọc lên chỉ còn chữ. Không ẩn icon trạng thái mang nghĩa riêng, không đặt aria-hidden lên thứ focus được.

- **Liên quan:** `icon-first`, `alt-text-for-meaning`, `not-color-alone`, `recognizable-icons`, `real-brand-logos`


## Quy tắc
- Icon đứng cạnh chữ nói cùng một ý (trong nút, link, tiêu đề, nhãn, mục menu) là trang trí: bọc trong `<span aria-hidden="true">`. Áp cho mọi loại: SVG inline, font icon, ký tự Unicode (＋ ✓ ✎ → ›), emoji.
- Đặt `aria-hidden` lên **chính icon**, không lên nút hay link chứa nó: MDN cấm `aria-hidden="true"` trên phần tử focus được và trên phần tử cha của nó.
- Nút chỉ có icon: tên nằm ở `aria-label` của nút theo `icon-first` ("Sửa bài Ra mắt khoá IELTS"); icon bên trong vẫn `aria-hidden`.
- Icon mang nghĩa mà chữ bên cạnh không nói (icon trạng thái ✓ ◷ ! theo `not-color-alone`, logo nền tảng không kèm tên theo `real-brand-logos`): **không** ẩn, cho nó tên bằng `aria-label` hoặc `role="img"` + `aria-label`.
- Ảnh `<img>` trang trí dùng `alt=""` theo `alt-text-for-meaning`; quy tắc này lo icon và ký tự.
- Nghĩa của chữ không được nằm trong icon: "→ Tiếp" mà ẩn → thì chữ "Tiếp" vẫn phải đủ nghĩa.

## Vì sao
Icon đứng cạnh chữ cùng nghĩa mà không ẩn thì lọt vào tên của nút hay tiêu đề, khiến trình đọc màn hình đọc thừa hoặc gây khó hiểu. WCAG 1.1.1 (mức A) yêu cầu nội dung chỉ để trang trí phải được làm sao cho công nghệ hỗ trợ bỏ qua được, và tính cả ASCII art, emoticon là nội dung không phải chữ (kỹ thuật H86 áp cho cả emoji). MDN lấy đúng ví dụ icon cạnh chữ trong nút: thêm `aria-hidden="true"` cho icon để nó không vào tên truy cập, vì để lộ ra sẽ thừa hoặc gây khó hiểu.

## Sai và đúng
**Sai:** Bốn thứ trên thẻ "Lịch đăng": nút "＋ Tạo bài", tiêu đề "📅 Lịch đăng tuần này", link "Xem báo cáo →" và nút chỉ có ✎. Dòng "Tên truy cập" đo từ DOM cho thấy ký tự lọt vào tên: "＋ Tạo bài", "📅 Lịch đăng tuần này", "Xem báo cáo →", còn nút sửa chỉ có tên "✎".
**Đúng:** Cùng bốn thứ, trông y hệt. Icon nằm trong `aria-hidden`, nút sửa có `aria-label`. Tên truy cập còn lại: "Tạo bài", "Lịch đăng tuần này", "Xem báo cáo", "Sửa bài Ra mắt khoá IELTS".
**Tại sao khác:** Người nhìn vẫn thấy icon, người nghe chỉ nghe chữ có nghĩa. Nút chỉ có icon có tên nói rõ việc nó làm và đối tượng.

## Ngoại lệ
- Emoji là nội dung người dùng viết (bình luận, tiêu đề bài do người dùng nhập): giữ nguyên, không ẩn.
- Icon là thông tin duy nhất (trạng thái, logo không kèm tên): đặt tên, không ẩn, như trên.

## Cách kiểm
- Mở DevTools → Accessibility (hoặc cây trợ năng đầy đủ), chọn từng nút, link, tiêu đề có icon: tên (Name) chỉ chứa chữ, không có ký tự icon hay emoji.
- Chọn từng nút chỉ có icon: tên là hành động và đối tượng, không phải tên ký tự hay rỗng.
- Tìm trong mã `aria-hidden="true"`: không có cái nào nằm trên `<button>`, `<a href>`, ô nhập hay phần tử cha của chúng.
- Icon trạng thái ✓ ◷ ! vẫn có tên đọc được.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

/**
 * Tên truy cập rút gọn, đo từ DOM: aria-label nếu có, không thì chữ của các nút con,
 * bỏ qua mọi nhánh aria-hidden="true". Đủ cho nút, link, tiêu đề trong demo này.
 */
function accessibleName(el: Element): string {
  const label = el.getAttribute("aria-label");
  if (label) return label;
  const walk = (n: Node): string => {
    if (n.nodeType === Node.TEXT_NODE) return n.textContent ?? "";
    if (n instanceof Element && n.getAttribute("aria-hidden") === "true") return "";
    return [...n.childNodes].map(walk).join("");
  };
  return walk(el).replace(/\s+/g, " ").trim();
}

/** Bọc một phần tử, đo tên truy cập của phần tử con đầu tiên và in ra bên dưới. */
function Measured({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  useLayoutEffect(() => {
    const el = box.current?.firstElementChild;
    if (el) setName(accessibleName(el));
  }, []);
  return (
    <li style={{ display: "grid", gap: 2, padding: "4px 0", borderBottom: "1px solid var(--k-line)" }}>
      <div ref={box}>{children}</div>
      <span aria-hidden="true" style={{ fontSize: 12, color: "var(--k-muted)" }}>
        Tên truy cập: <code style={{ color: "var(--k-fg)", background: "var(--k-soft)", padding: "1px 5px", borderRadius: 4 }}>“{name}”</code>
      </span>
    </li>
  );
}

const btn = { padding: "6px 10px", fontSize: 13 } as const;
const iconBtn = { ...btn, padding: "4px 9px", fontSize: 14 } as const;
const link = { fontSize: 13, color: "var(--k-accent)" } as const;

/** Sai: icon nằm trong chữ, nút sửa chỉ có ký tự ✎ → ký tự lọt vào tên truy cập. */
export function Wrong() {
  return (
    <div style={{ padding: 12 }}>
      <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "2px 12px" }}>
        <Measured><button type="button" className={k.btn} style={btn}>＋ Tạo bài</button></Measured>
        <Measured><h2 style={{ margin: 0, fontSize: 14 }}>📅 Lịch đăng tuần này</h2></Measured>
        <Measured><a href="#report" onClick={(e) => e.preventDefault()} style={link}>Xem báo cáo →</a></Measured>
        <Measured><button type="button" className={k.btnGhost} style={iconBtn}>✎</button></Measured>
      </ul>
    </div>
  );
}

/** Đúng: icon trong span aria-hidden; nút chỉ có icon đặt tên bằng aria-label + title (icon-first). */
export function Right() {
  return (
    <div style={{ padding: 12 }}>
      <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "2px 12px" }}>
        <Measured><button type="button" className={k.btn} style={btn}><span aria-hidden="true">＋ </span>Tạo bài</button></Measured>
        <Measured><h2 style={{ margin: 0, fontSize: 14 }}><span aria-hidden="true">📅 </span>Lịch đăng tuần này</h2></Measured>
        <Measured><a href="#report" onClick={(e) => e.preventDefault()} style={link}>Xem báo cáo<span aria-hidden="true"> →</span></a></Measured>
        <Measured>
          <button type="button" className={k.btnGhost} style={iconBtn} aria-label="Sửa bài Ra mắt khoá IELTS" title="Sửa bài Ra mắt khoá IELTS">
            <span aria-hidden="true">✎</span>
          </button>
        </Measured>
      </ul>
    </div>
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WCAG 2.2 Understanding 1.1.1 Non-text Content (A)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) · [MDN — aria-hidden](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden)
