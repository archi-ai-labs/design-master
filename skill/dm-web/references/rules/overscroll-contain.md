<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# overscroll-contain — Cuộn trong dialog, drawer không kéo trang phía sau
Di động & chạm · Hướng dẫn sử dụng (usage guideline) · nên

> Vùng cuộn bên trong dialog, drawer, bottom sheet, menu thả xuống đặt overscroll-behavior: contain, để cuộn tới cuối vùng đó không làm trang phía sau cuộn theo.

- **Liên quan:** `detail-in-drawer`, `entry-form-in-dialog`, `custom-dropdown`, `long-list-keeps-place`, `bottom-sheet-drag`, `drawer-slide`, `pull-to-refresh`


## Quy tắc
- Phần tử cuộn bên trong lớp phủ (dialog, drawer, bottom sheet, menu dropdown dài, danh sách gợi ý) đặt `overscroll-behavior: contain`.
- Đặt trên chính phần tử có `overflow: auto` của lớp phủ, không đặt trên `html` hay `body` của trang.
- Quy tắc này chỉ chặn cuộn **lan ra** khi chạm cuối vùng; không khoá cuộn của trang. Drawer không modal theo `detail-in-drawer` vẫn để danh sách phía sau cuộn được khi con trỏ ở danh sách.
- Danh sách tự viết kéo để tải lại (`pull-to-refresh`) cũng dùng `overscroll-behavior-y: contain` để tắt kéo tải lại của trình duyệt.
- Không dùng `none` khi chỉ cần chặn lan: `contain` vẫn giữ hiệu ứng nảy quen thuộc ở mép.

## Vì sao
Cuộn hết danh sách trong drawer rồi cuộn tiếp thì trang phía sau trượt đi, nên đóng drawer xong người dùng mất chỗ đang xem. MDN gọi hiện tượng này là cuộn lan (scroll chaining): vùng cuộn trong dialog chạm mép thì trang bên dưới bắt đầu cuộn. Với `contain`, cuộn dừng ở mép vùng đó, trang phía sau đứng yên.

## Sai và đúng
**Sai:** Trang "Lịch đăng" mở bottom sheet "Chọn lớp học" có danh sách 8 lớp. Cuộn danh sách tới lớp cuối rồi cuộn tiếp: danh sách bài phía sau trượt theo, dòng "Trang phía sau đã cuộn theo" hiện ra.
**Đúng:** Cùng sheet, danh sách đặt `overscroll-behavior: contain`. Cuộn tới lớp cuối rồi cuộn tiếp: chỉ danh sách lớp dừng ở cuối, danh sách bài phía sau đứng yên.
**Tại sao khác:** Đóng sheet là thấy lại đúng chỗ đang xem. Bản Sai trong demo mô phỏng cuộn lan khi danh sách chạm cuối; cuộn bằng chuột hay ngón tay thật cho cùng kết quả.

## Ngoại lệ
- Vùng cuộn nằm giữa trang mà người dùng muốn cuộn liền mạch (bảng dài có thanh cuộn ngang): giữ mặc định.

## Cách kiểm
- Mở từng dialog, drawer, sheet, menu dài; cuộn tới cuối danh sách bên trong rồi cuộn tiếp: trang phía sau không nhúc nhích.
- Làm lại trên điện thoại thật bằng ngón tay: không bị tải lại trang khi kéo xuống ở đầu danh sách.
- DevTools: phần tử cuộn của lớp phủ có `overscroll-behavior: contain`.
- Đóng lớp phủ: trang phía sau ở đúng vị trí như trước khi mở.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useRef, useState, type UIEvent } from "react";
import { k } from "../demo-kit";

const POSTS = ["Ra mắt khoá IELTS", "Video hậu trường", "Lịch thi thử tháng 12", "Tuyển giáo viên", "Học bổng mùa xuân", "Ngày hội phụ huynh", "Lớp hè 2027"];
const CLASSES = ["IELTS 5.5 · tối 2-4-6", "IELTS 6.5 · tối 3-5-7", "IELTS 7.0 · cuối tuần", "Giao tiếp · sáng 2-4", "Giao tiếp · tối 3-5", "Tiếng Anh trẻ em · chiều", "Luyện đề · chủ nhật", "Phát âm · tối thứ 6"];

function Screen({ contain }: { contain: boolean }) {
  const id = useId();
  const pageRef = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  // Sai: mô phỏng cuộn lan — danh sách trong sheet chạm cuối thì trang phía sau cuộn theo
  // (cuộn bằng con lăn thật cũng lan ra vì không có overscroll-behavior).
  const onListScroll = (e: UIEvent<HTMLUListElement>) => {
    if (atEnd) return;
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) {
      if (!contain && pageRef.current) pageRef.current.scrollTop = 90;
      setAtEnd(true);
    }
  };

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", height: "100%", boxSizing: "border-box" }}>
      <div style={{ position: "relative", width: 176, height: 236, borderRadius: 22, border: "6px solid var(--k-fg)", overflow: "hidden", flex: "none", background: "var(--k-bg)" }}>
        {/* Trang phía sau */}
        <div ref={pageRef} style={{ position: "absolute", inset: 0, overflowY: "auto", padding: 8 }}>
          <p style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 700 }}>Lịch đăng</p>
          <ul className={k.list} style={{ gap: 4 }}>
            {POSTS.map((p) => <li key={p} className={k.card} style={{ padding: "8px", fontSize: 12 }}>{p}</li>)}
          </ul>
        </div>
        <div aria-hidden="true" className={k.backdrop} />
        {/* Bottom sheet */}
        <div role="dialog" aria-modal="true" aria-labelledby={`${id}-t`}
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, zIndex: 2, background: "var(--k-bg)", borderRadius: "14px 14px 0 0", display: "flex", flexDirection: "column" }}>
          <p id={`${id}-t`} style={{ margin: 0, padding: "8px 10px 4px", fontSize: 13, fontWeight: 700 }}>Chọn lớp học</p>
          <ul data-sheet-list className={k.list} onScroll={onListScroll}
            style={{ gap: 0, overflowY: "auto", flex: 1, padding: "0 6px 6px", ...(contain ? { overscrollBehavior: "contain" } : {}) }}>
            {CLASSES.map((c) => (
              <li key={c}><button type="button" style={{ all: "unset", boxSizing: "border-box", width: "100%", padding: "6px 6px", fontSize: 12, cursor: "pointer", borderBottom: "1px solid var(--k-line)" }}>{c}</button></li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <code style={{ fontSize: 12, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 6, padding: "4px 6px" }}>
          {contain ? "overscroll-behavior: contain" : "(mặc định: auto)"}
        </code>
        <p role="status" style={{ margin: 0, minHeight: 34, fontSize: 12, color: "var(--k-muted)" }}>
          {atEnd ? (contain ? "Trang phía sau đứng yên" : "Trang phía sau đã cuộn theo") : "Cuộn danh sách lớp tới cuối"}
        </p>
      </div>
    </div>
  );
}

/** Sai: danh sách trong sheet không chặn cuộn lan — chạm cuối thì trang phía sau trượt theo. */
export function Wrong() {
  return <Screen contain={false} />;
}

/** Đúng: overscroll-behavior: contain — cuộn dừng ở cuối danh sách, trang phía sau đứng yên. */
export function Right() {
  return <Screen contain />;
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)
