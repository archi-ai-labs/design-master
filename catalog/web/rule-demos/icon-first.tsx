import { k } from "../demos/_kit";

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
