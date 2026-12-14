import { useId } from "react";
import { k } from "../demos/_kit";

const FIGURES = ["Chờ duyệt", "Đã lên lịch", "Đã đăng"];
const POSTS = [
  { title: "Khai giảng lớp hè", status: "Chờ duyệt", waiting: true },
  { title: "Mẹo học từ vựng", status: "Đã đăng", waiting: false },
];

const wrap = { padding: 12, display: "grid", gap: 10, alignContent: "start", height: "100%", boxSizing: "border-box", overflow: "hidden" } as const;
/** Thanh xám đứng thay cho con số: demo không hiện số trông như dữ liệu thật. */
const bar = { display: "block", width: 36, height: 10, borderRadius: 4, background: "var(--k-line)" } as const;

function Figures({ tall }: { tall: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {FIGURES.map((label) => (
        <div key={label} className={k.card} style={{ display: "grid", gap: 6, alignContent: "start", padding: "8px 10px", minHeight: tall ? 72 : 0, boxSizing: "border-box" }}>
          <span className={k.muted} style={{ fontSize: 12 }}>{label}</span>
          <span aria-hidden="true" style={bar} />
        </div>
      ))}
    </div>
  );
}

function Posts() {
  return (
    <ul className={k.list}>
      {POSTS.map((p) => (
        <li key={p.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 12px" }}>
          <span style={{ fontSize: 13 }}>{p.title}</span>
          <span className={k.badge} style={{ fontSize: 12, height: 22, padding: "0 8px", ...(p.waiting ? { background: "var(--k-warn-soft)", color: "var(--k-fg)" } : { background: "var(--k-soft)", color: "var(--k-muted)" }) }}>{p.status}</span>
        </li>
      ))}
    </ul>
  );
}

/** Sai: lời chào, ba ô số liệu cao chỉ có nhãn, danh sách; bài chờ duyệt lẫn trong danh sách. */
export function Wrong() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <h2 id={id} style={{ margin: 0, fontSize: 18 }}>Chào buổi sáng, Lan</h2>
      <Figures tall />
      <Posts />
    </section>
  );
}

/** Đúng: thẻ việc nên làm (lý do + nút "Duyệt") trên cùng, rồi hàng số liệu thấp, rồi danh sách. */
export function Right() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <div className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "10px 12px" }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Duyệt bài đang chờ</h2>
          <span className={k.muted} style={{ fontSize: 12 }}>Chiều nay tới giờ đăng</span>
        </div>
        <button type="button" className={k.btn}>Duyệt</button>
      </div>
      <Figures tall={false} />
      <Posts />
    </section>
  );
}
