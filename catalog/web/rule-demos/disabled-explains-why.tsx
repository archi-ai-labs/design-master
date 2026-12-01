import { useEffect, useId, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { k } from "../demos/_kit";

const small = { padding: "7px 12px", fontSize: 13 } as const;

function PostCard({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-label="Bài Ra mắt khoá IELTS" style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <strong style={{ fontSize: 14 }}>Ra mắt khoá IELTS</strong>
          <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", color: "var(--k-warn)" }}>Chờ duyệt</span>
        </div>
        <span className={k.muted} style={{ margin: 0 }}>Đăng 05/12/2026 19:30 · Lan phụ trách</span>
        {children}
      </section>
    </div>
  );
}

const editBtn = <button type="button" className={k.btnGhost} style={small}>✎ Sửa</button>;

/** Sai: nút xám dùng disabled, không nói vì sao; rê chuột không có gì, Tab bỏ qua nó. */
export function Wrong() {
  return (
    <PostCard>
      <div style={{ display: "flex", gap: 8 }}>
        {editBtn}
        <button type="button" data-publish disabled className={k.btn} style={{ ...small, background: "var(--k-line)", color: "#b4b8c2", cursor: "not-allowed" }}>Đăng ngay</button>
      </div>
    </PostCard>
  );
}

/**
 * Đúng: aria-disabled (vẫn nhận focus). Rê chuột hoặc focus thì bong bóng giải thích hiện ngay dưới nút,
 * nối bằng aria-describedby; Esc tắt; rê sang bong bóng không làm nó biến mất. Màn cảm ứng: bấm nút để mở bong bóng.
 * Hàm xử lý tự chặn bấm, Enter, Space.
 */
export function Right() {
  const id = useId();
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const locked = true; // bài chưa được duyệt
  const open = locked && (hover || focused || pinned) && !dismissed;

  // WCAG 1.4.13: Esc tắt bong bóng mà không cần dời chuột hay focus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setDismissed(true); setPinned(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const block = (e: MouseEvent | KeyboardEvent) => {
    if (!locked) return;
    const key = (e as KeyboardEvent).key;
    if (e.type === "click" || key === "Enter" || key === " ") {
      e.preventDefault();
      if (e.type === "click") { setPinned((p) => !p); setDismissed(false); } // chạm trên màn cảm ứng mở lời giải thích
    }
  };

  return (
    <PostCard>
      <div style={{ display: "flex", gap: 8 }}>
        {editBtn}
        <span style={{ position: "relative", display: "inline-flex" }}
          onMouseEnter={() => { setHover(true); setDismissed(false); }} onMouseLeave={() => setHover(false)}>
          <button type="button" data-publish className={k.btn} aria-disabled={locked} aria-describedby={`${id}-why`}
            onClick={block} onKeyDown={block}
            onFocus={() => { setFocused(true); setDismissed(false); }} onBlur={() => { setFocused(false); setPinned(false); }}
            style={{ ...small, background: "#c9ccd3", color: "#4a4f5a", cursor: "not-allowed",
              outline: focused ? "2px solid var(--k-accent)" : "none", outlineOffset: 2 }}>
            Đăng ngay
          </button>
          <span role="tooltip" id={`${id}-why`} style={{ position: "absolute", left: 0, top: "100%", paddingTop: 8, zIndex: 2, visibility: open ? "visible" : "hidden" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: 22, top: 4, width: 8, height: 8, background: "var(--k-fg)", transform: "rotate(45deg)" }} />
            <span style={{ display: "block", width: 220, background: "var(--k-fg)", color: "#fff", fontSize: 12, lineHeight: 1.4, padding: "7px 10px", borderRadius: 6, boxShadow: "0 4px 12px rgb(16 24 40 / .18)" }}>
              Bài cần được duyệt trước khi đăng. Nhờ chị Lan (quản lý) duyệt.
            </span>
          </span>
        </span>
      </div>
    </PostCard>
  );
}
