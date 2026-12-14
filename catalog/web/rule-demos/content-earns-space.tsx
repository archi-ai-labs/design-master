import { useId } from "react";
import { k } from "../demos/_kit";

const LESSONS = ["Bài 4: Ghép vần an", "Bài 5: Ghép vần anh", "Bài 6: Đọc câu ngắn"];

const wrap = { padding: 14, display: "grid", gap: 10, alignContent: "start", height: "100%", boxSizing: "border-box", overflow: "hidden" } as const;

function Lessons() {
  return (
    <ul className={k.list}>
      {LESSONS.map((title) => (
        <li key={title} className={k.card} style={{ padding: "8px 12px" }}>{title}</li>
      ))}
    </ul>
  );
}

/** Sai: đầu trang cao hơn nửa khung, chỉ có tiêu đề, dòng "còn hạn", dòng chữ mờ và nút ở hàng riêng; danh sách bị đẩy xuống. */
export function Wrong() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <header style={{ background: "var(--k-soft)", borderRadius: 12, padding: 16, minHeight: 150, boxSizing: "border-box", display: "grid", alignContent: "space-between", justifyItems: "start" }}>
        <div style={{ display: "grid", gap: 6 }}>
          <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Lộ trình học</h2>
          <span style={{ fontSize: 13 }}>Gói vẫn còn hạn</span>
          <span style={{ fontSize: 12, opacity: 0.45 }}>Học mỗi ngày để tiến bộ</span>
        </div>
        <button type="button" className={k.btn}>Học tiếp</button>
      </header>
      <Lessons />
    </section>
  );
}

/** Đúng: đầu trang một hàng (tiêu đề + nút), bỏ dòng "còn hạn" và dòng mờ; ba bài học hiện đủ. */
export function Right() {
  const id = useId();
  return (
    <section aria-labelledby={id} style={wrap}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 id={id} style={{ margin: 0, fontSize: 16 }}>Lộ trình học</h2>
        <button type="button" className={k.btn}>Học tiếp</button>
      </header>
      <Lessons />
    </section>
  );
}
