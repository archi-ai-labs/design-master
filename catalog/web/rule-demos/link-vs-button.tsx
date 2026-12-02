import type { ReactNode } from "react";
import { k } from "../demos/_kit";

const linkLook = { color: "var(--k-accent)", textDecoration: "underline", textUnderlineOffset: 2, fontSize: 14 } as const;
const btnLook = { padding: "9px 14px", fontSize: 13 } as const;

/** Chú thích phần tử HTML bên dưới mỗi điều khiển. Chỉ để minh hoạ. */
function Tag({ children }: { children: ReactNode }) {
  return <code aria-hidden="true" style={{ fontSize: 12, color: "#5b6170", fontFamily: "ui-monospace, Menlo, monospace" }}>{children}</code>;
}

function Card({ nav, act }: { nav: ReactNode; act: ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      <section className={k.card} style={{ display: "grid", gap: 12, padding: 16 }}>
        <div style={{ display: "grid", gap: 2 }}>
          <h2 style={{ margin: 0, fontSize: 14 }}>Bài ra mắt khoá học</h2>
          <span className={k.muted}>Facebook · 9:00 thứ Hai</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          {nav}
          {act}
        </div>
      </section>
    </div>
  );
}

/** Sai: mở trang chi tiết bằng <button onClick> (trông như nút), duyệt bài bằng <a href="#"> (trông như link). */
export function Wrong() {
  return (
    <Card
      nav={<span style={{ display: "grid", gap: 4 }}><button type="button" className={k.btn} style={btnLook} onClick={() => { /* router.push("/schedule/…") */ }}>Xem chi tiết →</button><Tag>{"<button onClick>"}</Tag></span>}
      act={<span style={{ display: "grid", gap: 4, justifyItems: "end" }}><a href="#" style={linkLook} onClick={(e) => e.preventDefault()}>Duyệt bài</a><Tag>{'<a href="#">'}</Tag></span>}
    />
  );
}

/** Đúng: đi tới trang khác là <a href> có URL thật, trông như link; làm một việc tại chỗ là <button>, trông như nút. */
export function Right() {
  return (
    <Card
      nav={<span style={{ display: "grid", gap: 4 }}><a href="/schedule/course-launch" style={linkLook} onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */}>Xem chi tiết <span aria-hidden="true">→</span></a><Tag>{'<a href="/schedule/…">'}</Tag></span>}
      act={<span style={{ display: "grid", gap: 4, justifyItems: "end" }}><button type="button" className={k.btn} style={btnLook}><span aria-hidden="true">✓</span> Duyệt bài</button><Tag>{"<button>"}</Tag></span>}
    />
  );
}
