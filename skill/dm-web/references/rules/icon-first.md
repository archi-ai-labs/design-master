<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# icon-first — Icon trước chữ, khi icon nhận ra ngay
Icon · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Mọi nút, mục menu, tab và tiêu đề section/card có icon, nếu icon nhận ra ngay; không có icon rõ nghĩa thì để chữ. Icon tự nói rõ thì bỏ chữ, giữ aria-label + title. CTA chính, mục menu, tab và chú giải giữ chữ.

Người dùng: “lại quên mỗi cái này phải có icon rồi”

- **Liên quan:** `recognizable-icons`, `icon-near-object`, `real-brand-logos`, `sidebar-app-nav`


- **Nằm trong quy tắc gộp:** `icon-use`

## Quy tắc
Người dùng thích nhìn icon hơn đọc chữ. Vì vậy:
- **Mọi nút và mọi tiêu đề section/card có icon**, với điều kiện icon **nhận ra ngay**. **Không có icon rõ nghĩa thì để chữ**, đừng ép một icon mơ hồ vào.
- **Mục menu và tab cũng có icon**, đứng trước chữ. Giữ cả chữ; chỉ ẩn chữ khi menu thu gọn, lúc đó mỗi mục có `aria-label` và `title`.
- **Icon tự nói rõ** (logo nền tảng, trạng thái, sửa, xoá) → có thể **bỏ chữ**, nhưng giữ tên truy cập: `aria-label` nói rõ hành động và đối tượng ("Xoá Video hậu trường"), `title` để hiện tooltip khi rê chuột.
- **Giữ chữ cho CTA chính** (icon + chữ, ví dụ "+ Tạo bài") và cho **chú giải** (legend biểu đồ, ghi chú).

## Vì sao
Icon quen thuộc được nhận ra nhanh hơn đọc chữ, nhất là khi lặp lại trên từng dòng: một cột icon bút chì và thùng rác đọc lướt nhanh hơn nhiều so với cột chữ "Sửa Xoá Sửa Xoá". Nhưng icon chỉ nhanh khi người dùng không phải đoán. CTA chính là hành động quan trọng nhất trang, nên phải không thể hiểu nhầm, và một dấu "+" đứng một mình thì không nói được "+ cái gì". Bỏ chữ mà không có `aria-label` thì trình đọc màn hình chỉ đọc được "nút".

## Sai và đúng
**Sai:** Danh sách "Bài sắp đăng" có nút chữ "Sửa", "Xoá" trên từng dòng, tiêu đề section và ba tab "Sắp đăng", "Đã đăng", "Nháp" không có icon, còn nút tạo chính lại chỉ còn dấu "+".
**Đúng:** Tiêu đề có icon lịch, mỗi tab có icon đứng trước chữ. Mỗi dòng có icon bút chì và thùng rác, mỗi nút có `aria-label` ("Sửa Ra mắt khoá học") và `title`. Nút chính là "+ Tạo bài" có cả icon lẫn chữ. "Xem tất cả" không có icon rõ nghĩa nên vẫn là chữ.
**Tại sao khác:** Hành động lặp lại trên mỗi dòng gọn thành icon nên quét nhanh, còn hành động chính của trang vẫn đọc được rõ. Chỗ nào không có icon rõ nghĩa thì vẫn để chữ.

## Ngoại lệ
- Icon mơ hồ hoặc chỉ một nhóm người dùng hiểu thì để chữ, hoặc icon + chữ. Xem `recognizable-icons`.
- Icon đứng một mình mà không rõ tác động vào đâu thì phải đặt cạnh đối tượng hoặc thêm chữ, xem `icon-near-object`.
- Nút xoá chỉ icon vẫn màu đỏ và vẫn phải qua dialog xác nhận.

## Cách kiểm
- Đi qua mọi nút, mục menu, tab và tiêu đề section/card: có icon chưa? Nếu không, có phải vì không có icon rõ nghĩa không?
- Mọi nút chỉ có icon có `aria-label` (nói rõ hành động + đối tượng) và `title`.
- CTA chính của mỗi trang có chữ. Chú giải biểu đồ có chữ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const PLATFORM = {
  facebook: { label: "Facebook", mark: "f", color: "#1877f2" },
  tiktok: { label: "TikTok", mark: "♪", color: "#111" },
  youtube: { label: "YouTube", mark: "▶", color: "#ff0033" },
};
const POSTS = [
  { title: "Ra mắt khoá học", when: "T2 09:00", platform: PLATFORM.facebook },
  { title: "Video hậu trường", when: "T3 19:30", platform: PLATFORM.tiktok },
  { title: "Lịch khai giảng", when: "T5 12:00", platform: PLATFORM.youtube },
];
const ICON = {
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  edit: "M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  plus: "M12 5v14M5 12h14",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  check: "M5 12l5 5 9-10",
  file: "M7 3h7l4 4v14H7zM14 3v4h4",
};
const TABS = [
  { id: "scheduled", label: "Sắp đăng", icon: ICON.clock },
  { id: "published", label: "Đã đăng", icon: ICON.check },
  { id: "drafts", label: "Nháp", icon: ICON.file },
];

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={d} />
    </svg>
  );
}

function Mark({ p }: { p: (typeof POSTS)[number]["platform"] }) {
  return <span role="img" aria-label={p.label} title={p.label} style={{ width: 20, height: 20, borderRadius: 5, background: p.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700, flex: "none" }}>{p.mark}</span>;
}

const ghost = { border: 0, background: "none", cursor: "pointer", font: "inherit", padding: 4, borderRadius: 6, display: "inline-flex", alignItems: "center" } as const;

function Screen({ iconFirst }: { iconFirst: boolean }) {
  return (
    <div style={{ padding: 12, display: "grid", gap: 6, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {iconFirst && <Icon d={ICON.calendar} />}
        <strong style={{ fontSize: 15 }}>Bài sắp đăng</strong>
        {/* Không có icon rõ nghĩa cho "Xem tất cả" → cả hai bản đều để chữ */}
        <a href="#" onClick={(e) => e.preventDefault()} style={{ marginLeft: "auto", fontSize: 13, color: "var(--k-fg)" }}>Xem tất cả</a>
      </div>
      {/* Tab: icon đứng trước chữ, giữ cả chữ */}
      <div role="tablist" aria-label="Trạng thái bài" style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--k-line)" }}>
        {TABS.map((t, i) => (
          <button key={t.id} type="button" role="tab" aria-selected={i === 0}
            style={{ ...ghost, gap: 5, padding: "4px 8px", borderRadius: 0, fontSize: 13, color: "var(--k-fg)", fontWeight: i === 0 ? 700 : 400, borderBottom: `2px solid ${i === 0 ? "var(--k-fg)" : "transparent"}`, marginBottom: -1 }}>
            {iconFirst && <Icon d={t.icon} size={14} />}
            {t.label}
          </button>
        ))}
      </div>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px 6px 12px" }}>
            <Mark p={p.platform} />
            <span style={{ flex: 1, minWidth: 0 }}>{p.title}</span>
            <span className={k.muted} style={{ margin: 0 }}>{p.when}</span>
            {iconFirst ? (
              <>
                <button type="button" aria-label={`Sửa ${p.title}`} title="Sửa" style={{ ...ghost, color: "var(--k-fg)" }}><Icon d={ICON.edit} /></button>
                <button type="button" aria-label={`Xoá ${p.title}`} title="Xoá" style={{ ...ghost, color: "var(--k-danger)" }}><Icon d={ICON.trash} /></button>
              </>
            ) : (
              <>
                <button type="button" style={{ ...ghost, color: "var(--k-fg)", fontSize: 13 }}>Sửa</button>
                <button type="button" style={{ ...ghost, color: "var(--k-danger)", fontSize: 13 }}>Xoá</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {iconFirst ? (
        <button type="button" className={k.btn} style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 6, background: "var(--k-fg)", fontSize: 13 }}>
          <Icon d={ICON.plus} size={14} /> Tạo bài
        </button>
      ) : (
        <button type="button" className={k.btn} aria-label="Tạo bài" title="Tạo bài" style={{ justifySelf: "start", display: "inline-flex", padding: 8, background: "var(--k-fg)" }}>
          <Icon d={ICON.plus} size={16} />
        </button>
      )}
    </div>
  );
}

/** Sai: ngược chỗ — sửa/xoá vốn có icon rõ lại để chữ, còn CTA chính lại chỉ còn icon "+". Tiêu đề section không icon. */
export function Wrong() {
  return <Screen iconFirst={false} />;
}

/** Đúng: tiêu đề có icon; sửa/xoá chỉ icon kèm aria-label + title; CTA chính giữ icon + chữ; "Xem tất cả" không có icon rõ nên để chữ. */
export function Right() {
  return <Screen iconFirst />;
}
```
