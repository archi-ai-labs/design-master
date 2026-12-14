<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# one-accent-per-view — Một màu nhấn cho mọi thứ bấm được
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Mọi thứ bấm được trên một màn hình (nút chính, link, công tắc đang bật, vòng focus) dùng chung một màu nhấn. Không thêm màu nhấn thứ hai, ngoài màu trạng thái có nghĩa cố định.

- **Liên quan:** `mostly-neutral-color`, `selected-is-neutral`, `red-means-danger`, `attention-is-warm`, `home-link-distinct`, `gradient-for-depth`


- **Nằm trong quy tắc gộp:** `color-budget`

## Quy tắc
- Dự án chọn **một** màu nhấn (accent) cho thứ bấm được: nút chính, link, công tắc và ô chọn đang bật, vòng focus.
- Màu nhấn có thể là màu thương hiệu hoặc màu mực (nút chính màu mực cũng là một màu nhấn).
- Trên một màn hình không có màu nhấn thứ hai: link không tím khi nút xanh, công tắc không xanh ngọc khi link xanh dương.
- Màu nhấn không dùng cho mục đang chọn của menu, tab (`selected-is-neutral`) và không dùng làm màu trang trí, trừ gradient ở hero, banner, thẻ nổi bật (`gradient-for-depth`).
- Các màu trạng thái (đỏ lỗi, cam chờ, xanh lá thành công) không tính là màu nhấn và giữ nguyên nghĩa của chúng.

## Vì sao
Khi mỗi loại điều khiển một màu, người dùng phải học lại "màu nào bấm được" ở từng chỗ, và màu mất nghĩa. Bộ quy tắc baseline-ui khuyên giới hạn màu nhấn ở một màu cho mỗi màn hình. Apple HIG dặn không dùng cùng một màu cho nhiều nghĩa khác nhau, và mô tả màu nhấn của app là một màu áp cho nút và điều khiển. Quy tắc này bổ sung cho `mostly-neutral-color`: quy tắc đó lo màu chiếm bao nhiêu diện tích, quy tắc này lo phần màu còn lại cho thứ bấm được chỉ là một màu.

## Sai và đúng
**Sai:** Thẻ "Kênh đăng bài": link "Xem tất cả" màu tím, công tắc "Tự đăng" đang bật màu xanh ngọc, nút "+ Thêm kênh" màu xanh dương. Ba màu cho cùng một nghĩa "bấm được".
**Đúng:** Cùng thẻ, cùng điều khiển. Link, công tắc đang bật và nút "+ Thêm kênh" cùng một màu xanh dương; phần còn lại trung tính.
**Tại sao khác:** Nhìn một lần là biết chỗ nào bấm được: chỗ có màu xanh. Không có màu nào khiến người dùng tự hỏi nó mang nghĩa gì khác.

## Ngoại lệ
- Màu trạng thái có nghĩa cố định: đỏ cho lỗi và xoá (`red-means-danger`), cam cho chờ xử lý (`attention-is-warm`), xanh lá cho thành công.
- Link home/workspace có màu riêng theo `home-link-distinct`.
- Logo nền tảng và biểu đồ nhiều chuỗi giữ màu riêng (xem ngoại lệ của `mostly-neutral-color`).

## Cách kiểm
- Liệt kê màu của mọi nút chính, link, công tắc, ô chọn, vòng focus trên màn hình: chỉ được một màu (không tính màu trạng thái).
- Tìm trong CSS các màu không phải token: mỗi màu nhấn mới phải bỏ hoặc thay bằng token màu nhấn.
- Chụp màn hình, che phần chữ: mọi chỗ có màu nhấn đều là thứ bấm được.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState } from "react";
import { k } from "../demo-kit";

const CHANNELS = [
  { name: "Facebook", meta: "12 bài tháng này", on: true },
  { name: "TikTok", meta: "8 video tháng này", on: true },
  { name: "YouTube", meta: "Chưa đăng bài", on: false },
];

type Hues = { link: string; switchOn: string; button: string };

function Switch({ label, on, hue, onToggle }: { label: string; on: boolean; hue: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      style={{ appearance: "none", border: 0, padding: 2, width: 36, height: 20, borderRadius: 999, background: on ? hue : "var(--k-field)", cursor: "pointer", display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}
    >
      <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 999, background: "#fff" }} />
    </button>
  );
}

function Channels({ hues }: { hues: Hues }) {
  const id = useId();
  const [on, setOn] = useState(CHANNELS.map((c) => c.on));
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 10, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Kênh đăng bài</h2>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: hues.link, fontSize: 13, fontWeight: 600 }}>Xem tất cả</a>
        </div>
        <ul className={k.list} style={{ gap: 8 }}>
          {CHANNELS.map((c, i) => (
            <li key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ display: "grid" }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                <span className={k.muted} style={{ margin: 0 }}>{c.meta}</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={k.muted} style={{ margin: 0 }} aria-hidden="true">Tự đăng</span>
                <Switch label={`Tự đăng lên ${c.name}`} on={on[i]} hue={hues.switchOn} onToggle={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))} />
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className={k.btn} style={{ justifySelf: "start", padding: "8px 12px", fontSize: 13, background: hues.button }}>+ Thêm kênh</button>
      </section>
    </div>
  );
}

/** Sai: ba màu nhấn cho cùng nghĩa "bấm được": link tím, công tắc xanh ngọc, nút xanh dương. */
export function Wrong() {
  return <Channels hues={{ link: "#7a3fd1", switchOn: "#0f8f84", button: "var(--k-accent)" }} />;
}

/** Đúng: link, công tắc đang bật và nút chính cùng một màu nhấn. */
export function Right() {
  return <Channels hues={{ link: "var(--k-accent)", switchOn: "var(--k-accent)", button: "var(--k-accent)" }} />;
}
```

Nguồn: [ibelick/skills — baseline-ui (Design: one accent per view)](https://github.com/ibelick/skills/blob/d6b14c379c5b5450d2a2584e27ee722a799d30fb/skills/baseline-ui/SKILL.md) · [Apple HIG — Color](https://developer.apple.com/design/human-interface-guidelines/color)
