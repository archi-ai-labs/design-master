<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# focus-return — Focus vào lớp phủ khi mở, về đúng chỗ khi đóng
Điều khiển & nhận biết · Mẫu giải pháp UX (pattern) · bắt buộc

> Dialog, drawer, menu mở ra thì focus vào bên trong; dialog modal giữ Tab quay vòng trong nó. Đóng thì focus về nút đã mở; nút đó không còn (mục vừa xoá) thì về chỗ hợp lý kế tiếp, không rơi về đầu trang.

- **Liên quan:** `keyboard-reachable`, `visible-focus`, `confirm-delete-and-edit`, `delete-on-item`, `detail-in-drawer`, `entry-form-in-dialog`, `unsaved-changes-guard`, `custom-dropdown`


## Quy tắc
- **Mở:** focus chuyển vào trong lớp phủ. Chỗ đặt focus đầu tiên theo quy tắc của từng loại: Huỷ (`confirm-delete-and-edit`), Ở lại (`unsaved-changes-guard`), ô đầu tiên (`entry-form-in-dialog`), drawer (`detail-in-drawer`).
- **Dialog modal** (`aria-modal="true"`, có lớp nền che): Tab ở phần tử cuối quay về phần tử đầu trong dialog, Shift+Tab ở phần tử đầu quay về phần tử cuối. Phần trang phía sau đặt `inert` để chuột và bàn phím không chạm tới.
- **Drawer không modal** (`detail-in-drawer`, danh sách phía sau vẫn dùng được): không giữ Tab bên trong; chỉ cần focus vào khi mở và về khi đóng.
- **Menu:** Esc đóng menu và trả focus về nút mở menu; Tab đi ra khỏi menu và đóng menu, không quay vòng.
- **Đóng** (Esc, Huỷ, ✕, bấm ra ngoài, hoặc sau khi xong việc): focus về đúng nút đã mở lớp phủ.
- **Nút đã mở không còn** (vừa xoá mục chứa nó, danh sách vừa lọc lại): focus tới chỗ tiếp tục làm việc hợp lý: cùng nút ở mục kế tiếp, không có thì mục trước, danh sách rỗng thì tiêu đề danh sách (`tabindex="-1"`).
- Không bao giờ để focus rơi về `<body>`: lần Tab sau sẽ bắt đầu lại từ đầu trang.
- Gọi `focus()` kèm `{ preventScroll: true }` khi trang không cần cuộn tới chỗ đó.

## Vì sao
Đóng lớp phủ mà focus không về chỗ cũ thì người dùng bàn phím và trình đọc màn hình bị đưa về đầu trang, phải Tab lại từ đầu tới chỗ đang làm. WCAG 2.4.3 (mức A) lấy đúng ví dụ dialog: mở thì focus vào trong, đóng thì focus về nút đã mở. Mẫu Dialog của WAI-ARIA APG thêm hai điều: Tab và Shift+Tab quay vòng trong dialog, và khi nút đã mở không còn thì focus về một phần tử giữ được mạch công việc. Mẫu Menu của APG cho Esc trả focus về nơi mở menu, còn Tab thì rời và đóng menu.

## Sai và đúng
**Sai:** Danh sách "Bài chờ duyệt", bấm ✕ của "Ưu đãi Black Friday" mở hộp thoại xác nhận nhưng focus vẫn ở nút ✕ phía sau lớp phủ. Bấm Huỷ: hộp thoại đóng, dòng "Focus" báo focus đã rơi về đầu trang. Xoá thật: dòng biến mất, focus cũng mất theo.
**Đúng:** Cùng thao tác. Mở hộp thoại thì focus ở Huỷ, Tab chỉ đi giữa Huỷ và Xoá. Bấm Huỷ: focus về đúng nút ✕ của "Ưu đãi Black Friday". Xoá thật: focus sang nút ✕ của dòng kế tiếp "Lịch khai giảng tháng 12".
**Tại sao khác:** Sau mỗi lần đóng, người dùng đứng đúng chỗ đang làm và nhấn tiếp được ngay. Không lần nào phải Tab lại từ đầu trang.

## Ngoại lệ
- Lớp phủ mở ra để dẫn sang trang khác (bấm một mục trong bảng lệnh rồi điều hướng): focus theo trang mới, không cần trả về.
- Thông báo tự tắt (toast, `success-fades-error-stays`): không lấy focus khi mở nên không cần trả.

## Cách kiểm
- Chỉ dùng bàn phím: Tab tới nút mở dialog, nhấn Enter: focus ở trong dialog, đúng chỗ quy tắc của loại đó nói.
- Trong dialog modal, nhấn Tab liên tục rồi Shift+Tab liên tục: focus chỉ quay vòng trong dialog, không ra trang phía sau.
- Nhấn Esc: dialog đóng, vòng focus nằm trên đúng nút đã mở.
- Mở menu, nhấn Esc: focus về nút mở menu. Mở lại, nhấn Tab: menu đóng, focus sang phần tử kế tiếp trên trang.
- Xoá một mục qua dialog: focus nằm ở mục kế tiếp (hoặc mục trước, hoặc tiêu đề danh sách), Tab tiếp không quay về đầu trang.
- Trong DevTools Console gõ `document.activeElement` sau mỗi lần đóng: không bao giờ là `<body>`.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demo-kit";

const POSTS = [
  { id: "p1", title: "Ra mắt khoá IELTS cấp tốc" },
  { id: "p2", title: "Ưu đãi Black Friday" },
  { id: "p3", title: "Lịch khai giảng tháng 12" },
];
type Post = (typeof POSTS)[number];

/**
 * Vòng focus trong demo vẽ theo state `focus` (data-demo-focus) để thấy được cả khi khung không có focus thật
 * và để hai khung Sai/Đúng không giành focus của trang. Bản Đúng vẫn gọi focus() thật như code dùng thật.
 */
function List({ manage }: { manage: boolean }) {
  const titleId = useId();
  const [posts, setPosts] = useState(POSTS);
  const [target, setTarget] = useState<Post | null>(null);
  const [focus, setFocus] = useState<string>("none");
  const refs = useRef(new Map<string, HTMLElement | null>());
  const reg = (key: string) => (el: HTMLElement | null) => { refs.current.set(key, el); };
  const ring = (key: string) => (focus === key ? { "data-demo-focus": "" } : {});

  useEffect(() => {
    if (manage) refs.current.get(focus)?.focus({ preventScroll: true });
  }, [focus, manage]);

  const open = (p: Post) => { setTarget(p); setFocus(manage ? "cancel" : `del-${p.id}`); };
  const cancel = () => {
    if (!target) return;
    setTarget(null);
    setFocus(manage ? `del-${target.id}` : "lost");
  };
  const confirm = () => {
    if (!target) return;
    const i = posts.findIndex((p) => p.id === target.id);
    const next = posts[i + 1] ?? posts[i - 1];
    setPosts(posts.filter((p) => p.id !== target.id));
    setTarget(null);
    setFocus(manage ? (next ? `del-${next.id}` : "heading") : "lost");
  };
  // Dialog modal: Tab / Shift+Tab quay vòng giữa Huỷ và Xoá; Esc = Huỷ.
  const onDialogKey = (e: KeyboardEvent) => {
    if (!manage) return;
    if (e.key === "Escape") { e.preventDefault(); cancel(); }
    if (e.key === "Tab") { e.preventDefault(); setFocus(focus === "cancel" ? "confirm" : "cancel"); }
  };

  const where = (() => {
    if (focus === "lost") return { text: "không còn ở đâu, rơi về đầu trang", bad: true };
    if (focus === "cancel") return { text: "nút Huỷ trong hộp thoại", bad: false };
    if (focus === "heading") return { text: "tiêu đề danh sách", bad: false };
    const p = POSTS.find((x) => `del-${x.id}` === focus);
    if (p) return { text: `nút ✕ của "${p.title}"${target ? " (sau lớp phủ)" : ""}`, bad: !!target };
    return { text: "—", bad: false };
  })();

  return (
    <div className="focus-demo" style={{ position: "relative", height: "100%", display: "grid", gridTemplateRows: "1fr auto" }}>
      <style>{`.focus-demo [data-demo-focus] { outline: 2px solid var(--k-accent); outline-offset: 2px; }`}</style>
      <div inert={!!target} style={{ padding: 12 }}>
        <h2 ref={reg("heading")} tabIndex={-1} {...ring("heading")} style={{ margin: "0 0 6px", fontSize: 14 }}>Bài chờ duyệt</h2>
        <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "0 10px" }}>
          {posts.map((p, n) => (
            <li key={p.id} style={{ display: "flex", alignItems: "center", gap: 6, height: 38, fontSize: 13, borderTop: n ? "1px solid var(--k-line)" : 0 }}>
              <span style={{ flex: 1, minWidth: 0 }}>{p.title}</span>
              <button type="button" className={k.btnGhost} aria-label={`Sửa bài ${p.title}`} title={`Sửa bài ${p.title}`} style={{ padding: "4px 8px", fontSize: 13 }}>
                <span aria-hidden="true">✎</span>
              </button>
              <button type="button" ref={reg(`del-${p.id}`)} {...ring(`del-${p.id}`)} className={k.btnGhost} onClick={() => open(p)}
                aria-label={`Xoá bài ${p.title}`} title={`Xoá bài ${p.title}`} style={{ padding: "4px 8px", fontSize: 13, color: "var(--k-danger)" }}>
                <span aria-hidden="true">✕</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p aria-hidden="true" style={{ margin: 0, padding: "8px 12px", fontSize: 12, borderTop: "1px solid var(--k-line)", background: "var(--k-bg)" }}>
        Focus: <b style={{ color: where.bad ? "var(--k-warn)" : "var(--k-fg)" }}>{where.text}</b>
      </p>
      {target && (
        <>
          <div className={k.backdrop} />
          <div className={k.surface} role="alertdialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onDialogKey}>
            <strong id={titleId} style={{ fontSize: 14 }}>Xoá bài "{target.title}"?</strong>
            <p className={k.muted} style={{ margin: "0 0 8px" }}>Bài sẽ bị gỡ khỏi lịch đăng. Không hoàn tác được.</p>
            <div className={k.row}>
              <button type="button" ref={reg("cancel")} {...ring("cancel")} className={k.btnGhost} onClick={cancel} style={{ padding: "7px 12px", fontSize: 13 }}>Huỷ</button>
              <button type="button" ref={reg("confirm")} {...ring("confirm")} data-confirm="" className={k.btn} onClick={confirm} style={{ padding: "7px 12px", fontSize: 13, background: "var(--k-danger)" }}>Xoá</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Sai: mở dialog không chuyển focus vào; đóng hay xoá xong thì focus rơi về đầu trang. */
export function Wrong() {
  return <List manage={false} />;
}

/** Đúng: mở → focus ở Huỷ, Tab quay vòng trong dialog, trang sau inert; Huỷ → về nút ✕ đã mở; xoá → nút ✕ của dòng kế tiếp. */
export function Right() {
  return <List manage />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [WAI-ARIA APG — Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [WAI-ARIA APG — Menu and Menubar Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) · [WCAG 2.2 Understanding 2.4.3 Focus Order (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
