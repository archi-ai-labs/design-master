<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# gesture-has-alternative — Kéo, vuốt luôn có cách bấm thay thế
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Mọi thao tác kéo, vuốt, chụm đều làm được bằng một lần bấm (nút, menu) và bằng bàn phím. Cử chỉ chỉ là lối tắt, không phải đường duy nhất.

- **Liên quan:** `keyboard-reachable`, `control-beside-target`, `delete-on-item`, `touch-target-size`, `motion-has-purpose-and-respects-reduced`, `swipe-actions`, `drag-reorder`, `carousel-snap-drag`, `bottom-sheet-drag`, `pull-to-refresh`

## Quy tắc
- Việc làm bằng kéo (sắp xếp lại, vuốt dòng để xoá, kéo carousel, kéo sheet, kéo thanh trượt) phải làm được bằng **một con trỏ, không kéo**: bấm nút, chọn trong menu (WCAG 2.5.7, mức AA).
- Cử chỉ nhiều ngón hoặc theo đường (chụm để phóng to, vuốt hai ngón) có cách làm bằng một lần chạm: nút +/−, nút mũi tên (WCAG 2.5.1, mức A).
- Việc đó cũng làm được bằng bàn phím theo `keyboard-reachable`: Tab tới, rồi Enter, Space hoặc phím mũi tên.
- Nút thay thế nằm ngay trên đối tượng (`control-beside-target`):
  - dòng kéo được có menu ⋯ với "Chuyển lên", "Chuyển xuống", "Xoá";
  - carousel có nút ‹ ›;
  - sheet có nút đóng, nút mở rộng.
- Tay cầm ⋮⋮, mép kéo chỉ là gợi ý có thể kéo; không giấu nút thay thế sau cử chỉ.

## Vì sao
Người run tay, người trỏ bằng đầu hay bằng giọng nói, và người chỉ dùng bàn phím không kéo giữ chính xác được. WCAG 2.5.7 vì vậy yêu cầu mọi chức năng kéo có cách làm bằng một con trỏ không kéo. Cử chỉ còn vô hình: người không biết có thể vuốt sẽ không bao giờ tìm ra việc đó, còn nút thì nhìn thấy.

## Sai và đúng
**Sai:** Danh sách "Bài nháp" ghi "Vuốt trái để lưu trữ". Vuốt dòng là cách duy nhất: không có nút nào trên dòng, Tab không tới được việc lưu trữ.
**Đúng:** Cùng danh sách, vuốt trái vẫn lưu trữ được. Mỗi dòng có thêm nút "Lưu trữ": bấm một lần (hoặc Tab tới rồi Enter) cho đúng kết quả như vuốt, kèm dòng "✓ Đã lưu trữ".
**Tại sao khác:** Người vuốt được vẫn dùng lối tắt nhanh. Người không kéo được, chỉ dùng bàn phím, hoặc không biết có thể vuốt vẫn làm được cùng việc bằng một lần bấm.

## Ngoại lệ
- Việc mà đường kéo là chính nội dung (vẽ tay, ký tên, chỉnh đường cong): WCAG 2.5.7 không đòi cách thay thế.
- Cử chỉ của hệ điều hành, trình duyệt (vuốt mép để quay lại) không thuộc quy tắc này.
- Kéo để cuộn trang hay cuộn danh sách: thanh cuộn và phím cuộn đã là cách thay thế.

## Cách kiểm
- Liệt kê mọi chỗ có kéo, vuốt, chụm trên màn hình (`drag`, `onPan`, `Reorder`, thư viện swipe).
- Làm lại từng việc chỉ bằng các lần bấm chuột đơn, không giữ kéo.
- Làm lại lần nữa chỉ bằng bàn phím.
- Bật trình đọc màn hình: nút thay thế có tên rõ ("Chuyển xuống", "Xoá Hoá đơn #1042").

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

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
```

Nguồn: [WCAG 2.2 Understanding 2.5.7: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [WCAG 2.2 Understanding 2.5.1: Pointer Gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) · [WCAG 2.2 Understanding 2.1.1: Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
