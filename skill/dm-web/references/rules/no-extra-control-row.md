<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-extra-control-row — Không thêm hàng chỉ để chứa điều khiển
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · bắt buộc

> Không thêm một hàng chỉ để chứa điều khiển khi phần tử sẵn có làm được việc đó. Ví dụ: tên dự án chính là nút đổi dự án, chevron ngay sau chữ.

- **Liên quan:** `control-beside-target`, `custom-dropdown`, `key-control-prominent`


- **Nằm trong quy tắc gộp:** `control-placement`

## Quy tắc
Trước khi thêm một hàng mới chỉ để đặt một điều khiển, xem phần tử đang hiển thị thứ đó có tự làm điều khiển được không.
- **Tên dự án / workspace** ở đầu trang chính là nút đổi dự án: chevron ▾ đặt **ngay sau chữ**, bấm vào mở danh sách dự án.
- Nút đó vẫn là nút thật: `aria-haspopup`, `aria-expanded`, tên truy cập nói rõ cả giá trị lẫn việc nó làm ("Chiến dịch Tết, đổi dự án"). Menu mở ra đi được bằng ↑↓, Enter chọn, Esc đóng và trả focus về nút.
- Không đặt thêm hàng "Dự án: [dropdown]" phía trên hay dưới tiêu đề lặp lại đúng cái tên đó.

## Vì sao
Một hàng chỉ chứa điều khiển vừa tốn chỗ theo chiều dọc vừa lặp thông tin: tên dự án xuất hiện hai lần, một lần ở tiêu đề, một lần trong dropdown. Người dùng phải tự hiểu hai thứ đó là một. Khi chính tiêu đề là nút, thứ người dùng đang nhìn (tên dự án) cũng là chỗ để đổi nó. Không phải tìm thêm điều khiển nào.

## Sai và đúng
**Sai:** Trên tiêu đề "Chiến dịch Tết" có thêm hàng "Dự án: [Chiến dịch Tết ▾]". Tên dự án hiện hai lần, nội dung bị đẩy xuống một hàng.
**Đúng:** Tiêu đề "Chiến dịch Tết ▾" là nút. Bấm vào mở danh sách dự án, chọn xong tiêu đề đổi theo. Không có hàng thừa.
**Tại sao khác:** Một chỗ hiển thị, một chỗ điều khiển, và đó là cùng một chỗ. Màn hình gọn hơn một hàng, tên không bị lặp.

## Ngoại lệ
- Điều khiển cần nhiều lựa chọn cùng lúc (thanh lọc nhiều tiêu chí) thì một thanh riêng là hợp lý, xem `compact-filter-bar`.
- Điều khiển quan trọng nhất trang (ví dụ trạng thái duyệt) cần nổi bật và có nhãn riêng, xem `key-control-prominent`. Không nhét nó vào chữ thường.

## Cách kiểm
- Tìm các hàng chỉ có một nhãn + một điều khiển. Giá trị của điều khiển đó đã hiện ở đâu đó trên màn hình chưa? Nếu có, gộp điều khiển vào chỗ đó.
- Tiêu đề kiêm nút: có chevron ngay sau chữ, có trạng thái hover/focus, đọc được bằng trình đọc màn hình là một nút mở menu.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { k } from "../demo-kit";

const PROJECTS = [
  { name: "Chiến dịch Tết", meta: "12 bài · 3 kênh" },
  { name: "Khai giảng IELTS", meta: "8 bài · 2 kênh" },
  { name: "Tuyển sinh hè", meta: "4 bài · 1 kênh" },
];
const POSTS = ["Bài ra mắt khoá học", "Video hậu trường"];

/** Nút + menu chọn dự án. `children` là phần hiển thị của nút. */
function ProjectMenu({ value, onChange, label, children, style }: { value: number; onChange: (i: number) => void; label: string; children: ReactNode; style: CSSProperties }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(value);
  const btn = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => { if (open) items.current[active]?.focus({ preventScroll: true }); }, [open, active]);
  const close = () => { setOpen(false); btn.current?.focus({ preventScroll: true }); };
  const choose = (i: number) => { onChange(i); close(); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % PROJECTS.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + PROJECTS.length) % PROJECTS.length); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(PROJECTS.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape" || e.key === "Tab") close();
  };

  return (
    <span style={{ position: "relative", display: "inline-block" }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={`${id}-m`} aria-label={label}
        onClick={() => { setActive(value); setOpen((o) => !o); }}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setActive(value); setOpen(true); } }}
        style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", font: "inherit", color: "var(--k-fg)", ...style }}>
        {children}
      </button>
      {open && (
        <ul id={`${id}-m`} role="menu" aria-label="Chọn dự án" className={k.panel} onKeyDown={onKey}
          style={{ position: "absolute", left: 0, top: "calc(100% + 4px)", width: 200, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {PROJECTS.map((p, i) => (
            <li key={p.name} ref={(el) => { items.current[i] = el; }} role="menuitemradio" aria-checked={i === value} tabIndex={-1}
              onClick={() => choose(i)} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", justifyContent: "space-between", padding: "7px 8px", borderRadius: 6, fontSize: 14, fontWeight: 400, cursor: "pointer", outline: "none", background: i === active ? "var(--k-soft)" : undefined }}>
              {p.name}
              <span aria-hidden="true">{i === value ? "✓" : ""}</span>
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}

const Chevron = () => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
);

function Posts() {
  return (
    <ul className={k.list}>
      {POSTS.map((t) => <li key={t} className={k.card} style={{ padding: "9px 12px" }}>{t}</li>)}
    </ul>
  );
}

/** Sai: tiêu đề dự án là chữ thường, thêm hẳn một hàng "Dự án: [ ▾ ]" chỉ để đổi dự án. */
export function Wrong() {
  const [p, setP] = useState(0);
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
        <span className="k-muted" style={{ margin: 0 }}>Dự án:</span>
        <ProjectMenu value={p} onChange={setP} label={`Đổi dự án, đang chọn ${PROJECTS[p].name}`}
          style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid var(--k-line)", background: "var(--k-bg)", fontSize: 13 }}>
          {PROJECTS[p].name} <Chevron />
        </ProjectMenu>
      </div>
      <div>
        <strong style={{ fontSize: 18 }}>{PROJECTS[p].name}</strong>
        <p className={k.muted}>{PROJECTS[p].meta}</p>
      </div>
      <Posts />
    </div>
  );
}

/** Đúng: tên dự án chính là nút đổi dự án, chevron ngay sau chữ. Không thêm hàng nào. */
export function Right() {
  const [p, setP] = useState(0);
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <div>
        <ProjectMenu value={p} onChange={setP} label={`${PROJECTS[p].name}, đổi dự án`}
          style={{ padding: "2px 6px", margin: "0 -6px", borderRadius: 6, border: 0, background: "none", fontSize: 18, fontWeight: 700 }}>
          {PROJECTS[p].name} <Chevron />
        </ProjectMenu>
        <p className={k.muted}>{PROJECTS[p].meta}</p>
      </div>
      <Posts />
    </div>
  );
}
```

Nguồn: [WAI-ARIA APG — Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
