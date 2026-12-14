<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# detail-in-drawer — Xem chi tiết một mục trong drawer bên phải
Trang & tab · Mẫu giải pháp UX (pattern) · nên

> Mở chi tiết một mục từ danh sách thì dùng drawer bên phải, danh sách vẫn thấy và bấm được. Chi tiết phức tạp (nhiều tab, nhiều section) thì dùng trang riêng có URL. Không mở dialog chồng dialog, trừ alertdialog xác nhận.

- **Liên quan:** `entry-form-in-dialog`, `url-keeps-state`, `selected-is-neutral`, `unsaved-changes-guard`, `confirm-delete-and-edit`, `current-location-visible`, `drawer-slide`


## Quy tắc
- Bấm một mục trong danh sách để xem chi tiết: mở **drawer bên phải**, không chuyển trang, không mở dialog giữa màn hình.
- Drawer không có lớp nền tối che danh sách; danh sách vẫn thấy và bấm được (drawer không modal).
- Bấm mục khác trong danh sách thì drawer đổi sang mục đó. Mục đang mở được đánh dấu bằng màu trung tính (`selected-is-neutral`) và `aria-current="true"`.
- Drawer có tiêu đề là tên mục, nút ✕ "Đóng" ở góc trên. Esc đóng drawer. Mở thì focus vào drawer; đóng thì focus quay về dòng đã mở nó.
- Drawer ghi vào URL (ví dụ `?post=1042`) theo `url-keeps-state`: gửi link mở thẳng drawer; nút Quay lại đóng drawer.
- **Chi tiết phức tạp** (nhiều tab, nhiều section, cần đọc lâu hay so sánh) thì mở **trang riêng có URL**, không nhồi vào drawer. Drawer có thể có link "Mở trang đầy đủ".
- **Không chồng dialog:** từ drawer hay dialog không mở thêm drawer hay dialog khác. Việc cần thêm chỗ (sửa, xem mục liên quan) thì làm ngay trong drawer, hoặc chuyển sang trang riêng.
- Ngoại lệ duy nhất được chồng lên drawer: alertdialog xác nhận (xoá, lưu thay đổi theo `confirm-delete-and-edit`; rời khi chưa lưu theo `unsaved-changes-guard`).

## Vì sao
Người xem chi tiết thường xem nhiều mục liên tiếp, nên danh sách phải còn đó để chọn mục kế tiếp mà không mất chỗ đang đứng. NN/g nhận xét hộp thoại không modal cho người dùng tiếp tục làm việc với nội dung chính, còn sheet giữ được một phần ngữ cảnh mà trang mới làm mất. Cũng theo NN/g, nội dung phức tạp không hợp với sheet, và chồng nhiều sheet bắt người dùng nhớ mình đang ở lớp nào.

## Sai và đúng
**Sai:** Bấm dòng "Ra mắt khoá IELTS" mở dialog giữa màn hình, nền tối che hết danh sách. Muốn xem "Ưu đãi Black Friday" phải đóng dialog, tìm lại dòng, rồi mở lại.
**Đúng:** Bấm cùng dòng mở drawer bên phải; danh sách vẫn thấy, dòng đang mở có nền xám đậm hơn. Bấm "Ưu đãi Black Friday" thì drawer đổi ngay sang bài đó. ✕ hoặc Esc đóng drawer.
**Tại sao khác:** Người dùng đi qua từng mục bằng một lần bấm và luôn thấy mình đang ở đâu trong danh sách. Dialog che mất ngữ cảnh và bắt mở, đóng lại cho mỗi mục.

## Ngoại lệ
- Form nhập liệu mở từ trang phân tích theo `entry-form-in-dialog`, không theo quy tắc này.
- Màn hẹp không đủ chỗ cho cả danh sách và drawer: drawer phủ hết bề ngang như một trang con, có nút quay lại danh sách, vẫn ghi vào URL.
- Danh sách mà mỗi mục chỉ có vài thông tin ngắn: mở rộng ngay trên dòng thay cho drawer.

## Cách kiểm
- Bấm một dòng: drawer mở bên phải, danh sách vẫn thấy, không có nền tối.
- Bấm dòng khác khi drawer đang mở: drawer đổi sang mục đó, dòng được đánh dấu đổi theo.
- Esc hoặc ✕: drawer đóng, focus về đúng dòng đã mở.
- Copy URL khi drawer đang mở, mở trong tab mới: drawer mở sẵn đúng mục. Bấm Quay lại: drawer đóng.
- Trong drawer, tìm thao tác mở dialog hay drawer thứ hai: chỉ được có alertdialog xác nhận.
- Mục có nhiều tab hay nhiều section: mở bằng trang riêng có URL, không bằng drawer.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demo-kit";

type Post = { id: number; title: string; date: string; owner: string; state: "Chờ duyệt" | "Đã lên lịch" | "Nháp"; body: string };
const POSTS: Post[] = [
  { id: 1, title: "Ra mắt khoá IELTS", date: "05/12/2026 19:30", owner: "Lan", state: "Chờ duyệt", body: "Khai giảng 15/12, học thử miễn phí buổi đầu." },
  { id: 2, title: "Ưu đãi Black Friday", date: "28/11/2026 08:00", owner: "Minh", state: "Đã lên lịch", body: "Giảm học phí cho học viên đăng ký trong tuần." },
  { id: 3, title: "Học viên tiêu biểu", date: "02/12/2026 20:00", owner: "Lan", state: "Nháp", body: "Chân dung ba học viên đạt 7.5 IELTS." },
  { id: 4, title: "Lịch khai giảng tháng 1", date: "10/12/2026 09:00", owner: "Hà", state: "Nháp", body: "Bốn lớp mới, ca tối và cuối tuần." },
];

const stateStyle = (s: Post["state"]) =>
  s === "Chờ duyệt" ? { background: "var(--k-warn-soft)", color: "var(--k-warn)" } : { background: "var(--k-soft)", color: "var(--k-fg)" };

function List({ current, narrow, onOpen }: { current?: number; narrow?: boolean; onOpen: (p: Post, el: HTMLButtonElement) => void }) {
  return (
    <ul className={k.list} style={{ padding: 12, width: narrow ? 164 : "100%", boxSizing: "border-box" }}>
      {POSTS.map((p) => {
        const on = p.id === current;
        return (
          <li key={p.id}>
            <button type="button" data-row={p.id} aria-current={on ? "true" : undefined} onClick={(e) => onOpen(p, e.currentTarget)}
              className={k.card}
              style={{ width: "100%", display: "flex", justifyContent: "space-between", gap: 8, padding: "9px 12px", cursor: "pointer", font: "inherit", fontSize: 13, color: "var(--k-fg)", textAlign: "left",
                background: on ? "var(--k-line)" : "var(--k-bg)", fontWeight: on ? 600 : 400 }}>
              <span>{p.title}</span>
              {!narrow && <span className={k.muted} style={{ margin: 0 }}>{p.date.slice(0, 5)}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Detail({ post, headingId }: { post: Post; headingId: string }) {
  return (
    <>
      <strong id={headingId} style={{ fontSize: 14, paddingRight: 24 }}>{post.title}</strong>
      <span style={{ ...stateStyle(post.state), justifySelf: "start", fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 999 }}>{post.state}</span>
      <dl style={{ margin: "4px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 8px", fontSize: 12 }}>
        <dt className={k.muted} style={{ margin: 0 }}>Ngày đăng</dt><dd style={{ margin: 0 }}>{post.date}</dd>
        <dt className={k.muted} style={{ margin: 0 }}>Phụ trách</dt><dd style={{ margin: 0 }}>{post.owner}</dd>
      </dl>
      <p style={{ margin: "4px 0 0", fontSize: 12 }}>{post.body}</p>
    </>
  );
}

const closeBtn = { position: "absolute", top: 8, right: 8, border: 0, background: "none", cursor: "pointer", fontSize: 16, padding: 4, color: "var(--k-fg)" } as const;

/** Sai: chi tiết mở trong dialog giữa màn hình, nền tối che danh sách; muốn xem mục khác phải đóng rồi mở lại. */
export function Wrong() {
  const id = useId();
  const [post, setPost] = useState<Post | null>(null);
  return (
    <>
      <List onOpen={(p) => { if (!post) setPost(p); /* nền tối chặn bấm danh sách */ }} />
      {post && (
        <>
          <div className={k.backdrop} onClick={() => setPost(null)} />
          <div className={k.surface} role="dialog" aria-modal="true" aria-labelledby={`${id}-h`} style={{ display: "grid", gap: 6 }}>
            <button type="button" aria-label="Đóng" title="Đóng" onClick={() => setPost(null)} style={closeBtn}>✕</button>
            <Detail post={post} headingId={`${id}-h`} />
          </div>
        </>
      )}
    </>
  );
}

/** Đúng: drawer bên phải, không nền tối; danh sách vẫn bấm được, bấm dòng khác thì drawer đổi theo. Esc/✕ đóng, focus về dòng. */
export function Right() {
  const id = useId();
  const [post, setPost] = useState<Post | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => { if (post) panel.current?.focus({ preventScroll: true }); }, [post]);
  const close = () => { setPost(null); opener.current?.focus({ preventScroll: true }); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  return (
    <>
      <List current={post?.id} narrow={!!post} onOpen={(p, el) => { opener.current = el; setPost(p); }} />
      {post && (
        <aside ref={panel} tabIndex={-1} role="dialog" aria-labelledby={`${id}-h`} onKeyDown={onKey}
          style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 196, boxSizing: "border-box", background: "var(--k-bg)", borderLeft: "1px solid var(--k-line)",
            boxShadow: "-8px 0 24px rgb(16 24 40 / .10)", padding: 14, display: "grid", alignContent: "start", gap: 6, outline: "none" }}>
          <button type="button" aria-label="Đóng" title="Đóng" onClick={close} style={closeBtn}>✕</button>
          <Detail post={post} headingId={`${id}-h`} />
        </aside>
      )}
    </>
  );
}
```

Nguồn: [NN/g — Modal & Nonmodal Dialogs: When (& When Not) to Use Them](https://www.nngroup.com/articles/modal-nonmodal-dialog/) · [NN/g — Bottom Sheets (về sheet: không chồng sheet, nội dung phức tạp, nút Quay lại)](https://www.nngroup.com/articles/bottom-sheet/) · [WAI-ARIA APG — Dialog (modal): focus khi mở, Esc, trả focus](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
