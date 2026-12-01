import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demos/_kit";

/**
 * Danh sách bài nháp: vuốt dòng sang trái để lưu trữ. Cả hai bản đều vuốt được.
 * Sai: vuốt là đường duy nhất. Đúng: mỗi dòng có thêm nút "Lưu trữ" bấm được, Tab tới được, cho cùng kết quả.
 */
const POSTS = [
  { id: 1, title: "Ưu đãi tháng 12", meta: "Sửa 2 giờ trước" },
  { id: 2, title: "Ra mắt khoá IELTS", meta: "Sửa hôm qua" },
  { id: 3, title: "Câu chuyện học viên", meta: "Sửa 3 ngày trước" },
];
type Post = (typeof POSTS)[number];

/** Quãng lộ ra của lớp "Lưu trữ" dưới dòng; kéo quá nửa là lưu trữ. */
const REVEAL = 88;
/** Lực cản khi kéo quá giới hạn (giống dragElastic của Motion) */
const ELASTIC = 0.15;

/**
 * Vuốt ngang tự viết bằng pointer events trên chính dòng (setPointerCapture), không nghe trên window:
 * hai khung demo được diễn cùng lúc nên mỗi dòng chỉ nhận cử chỉ của chính nó.
 */
function useSwipe(onCommit: () => void) {
  const x = useMotionValue(0);
  const reduce = useReduced();
  const start = useRef<number | null>(null);
  const clamp = (dx: number) => (dx > 0 ? dx * ELASTIC : dx < -REVEAL ? -REVEAL + (dx + REVEAL) * ELASTIC : dx);
  const end = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (dx < -REVEAL / 2) onCommit();
    else animate(x, 0, reduce ? { duration: dur.xs, ease: ease.standard } : spring.smooth);
  };
  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || (e.target as Element).closest("button")) return; // bấm nút trên dòng không tính là vuốt
      start.current = e.clientX;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* pointer giả lập */ }
    },
    onPointerMove: (e: PointerEvent) => { if (start.current !== null) x.set(clamp(e.clientX - start.current)); },
    onPointerUp: end,
    onPointerCancel: end,
  };
  return { x, handlers };
}

function Row({ post, button, onArchive }: { post: Post; button: boolean; onArchive: () => void }) {
  const { x, handlers } = useSwipe(onArchive);
  return (
    <motion.li layout style={{ position: "relative" }} transition={spring.snappy}
      exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}>
      {/* Lớp dưới dòng chỉ là gợi ý thấy khi vuốt (không phải nút): Sai không có cách bấm nào */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 2, borderRadius: 8, background: "var(--k-fg)", color: "#fff", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: 14, fontSize: 12, fontWeight: 600 }}>
        Lưu trữ
      </div>
      {/* touchAction pan-y: vẫn cuộn dọc được, chỉ bắt vuốt ngang */}
      <motion.div className={k.card} {...handlers}
        style={{ x, touchAction: "pan-y", userSelect: "none", position: "relative", display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 14px", cursor: "grab" }}>
        <span style={{ flex: 1, minWidth: 0, display: "grid" }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{post.title}</span>
          <span className={k.muted} style={{ margin: 0 }}>{post.meta}</span>
        </span>
        {button && (
          // Cách thay thế không cần kéo (WCAG 2.5.7): một lần bấm, Tab + Enter cũng được
          <button type="button" className={k.btnGhost} aria-label={`Lưu trữ ${post.title}`} onClick={onArchive}
            style={{ padding: "6px 10px", fontSize: 12 }}>
            Lưu trữ
          </button>
        )}
      </motion.div>
    </motion.li>
  );
}

function Drafts({ button }: { button: boolean }) {
  const [posts, setPosts] = useState(POSTS);
  const [last, setLast] = useState<string | null>(null);
  const archive = (p: Post) => { setPosts((xs) => xs.filter((x) => x.id !== p.id)); setLast(p.title); };
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <strong style={{ fontSize: 14 }}>Bài nháp</strong>
        <span className={k.muted} style={{ margin: 0 }}>Vuốt trái để lưu trữ</span>
      </div>
      <ul className={k.list}>
        <AnimatePresence initial={false}>
          {posts.map((p) => <Row key={p.id} post={p} button={button} onArchive={() => archive(p)} />)}
        </AnimatePresence>
      </ul>
      <p role="status" style={{ margin: 0, minHeight: 18, fontSize: 12, fontWeight: 600, color: "var(--k-ok)" }}>
        {last && `✓ Đã lưu trữ “${last}”`}
      </p>
    </div>
  );
}

/** Sai: chỉ lưu trữ được bằng cách vuốt dòng sang trái; không nút, không đường bàn phím. */
export function Wrong() {
  return <Drafts button={false} />;
}

/** Đúng: vẫn vuốt được, và mỗi dòng có nút "Lưu trữ" (bấm một lần, Tab tới được) cho cùng kết quả. */
export function Right() {
  return <Drafts button />;
}
