import { useId, useRef, useState, type UIEvent } from "react";
import { k } from "../demos/_kit";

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
