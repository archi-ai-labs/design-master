import { useEffect, useId, useState } from "react";
import { k } from "../demos/_kit";

const RED = "var(--k-danger)";
const RETRY_MS = 1200;
const POSTS = [
  { title: "Ra mắt khoá IELTS", when: "Thứ 2 · 19:30" },
  { title: "Video hậu trường lớp học", when: "Thứ 4 · 20:00" },
];
const COMMENTS = [
  { who: "Minh Anh", text: "Lớp tối có còn chỗ không ạ?" },
  { who: "Hoàng Nam", text: "Cho mình xin lịch học thử." },
];
const box = { display: "grid", gap: 6, padding: "10px 12px" } as const;
const head = { margin: 0, fontSize: 13, fontWeight: 700 } as const;
const line = { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 } as const;

function Schedule() {
  const id = useId();
  return (
    <section className={k.card} aria-labelledby={id} style={box}>
      <h2 id={id} style={head}>Lịch đăng tuần này</h2>
      {POSTS.map((p) => <div key={p.title} style={line}><span>{p.title}</span><span style={{ color: "var(--k-muted)", fontSize: 12 }}>{p.when}</span></div>)}
    </section>
  );
}

/** Sai: một khối lỗi làm cả khung thành "Đã xảy ra lỗi.", mất cả phần đã tải, không có cách thử lại. */
export function Wrong() {
  return (
    <div style={{ height: "100%", display: "grid", placeItems: "center", padding: 16, boxSizing: "border-box" }}>
      <p role="alert" style={{ margin: 0, color: "var(--k-muted)" }}>Đã xảy ra lỗi.</p>
    </div>
  );
}

/** Đúng: phần đã tải giữ nguyên; chỉ khối lỗi báo tại chỗ bằng lời thường + nút Thử lại tải lại đúng khối đó. */
export function Right() {
  const id = useId();
  const [state, setState] = useState<"error" | "loading" | "ok">("error");
  useEffect(() => {
    if (state !== "loading") return;
    const t = setTimeout(() => setState("ok"), RETRY_MS);
    return () => clearTimeout(t);
  }, [state]);
  const bar = (w: number) => <span style={{ display: "block", width: w, height: 10, borderRadius: 4, background: "#dcdfe5" }} />;

  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <Schedule />
      <section className={k.card} aria-labelledby={id} aria-busy={state === "loading"} style={{ ...box, minHeight: 92, boxSizing: "border-box" }}>
        <h2 id={id} style={head}>Bình luận mới</h2>
        {state === "error" && (
          <div role="alert" style={{ display: "grid", gap: 8 }}>
            <p style={{ margin: 0, fontSize: 13, display: "flex", gap: 6 }}>
              <span aria-hidden="true" style={{ color: RED }}>⚠</span>
              <span>Chưa tải được bình luận mới. Kiểm tra mạng rồi thử lại.</span>
            </p>
            <div><button type="button" className={k.btnGhost} style={{ padding: "6px 12px", fontSize: 13 }} onClick={() => setState("loading")}><span aria-hidden="true">↻</span> Thử lại</button></div>
          </div>
        )}
        {state === "loading" && (
          <div aria-hidden="true" style={{ display: "grid", gap: 10, paddingTop: 4 }}>
            <span style={{ display: "flex", gap: 8 }}>{bar(70)}{bar(170)}</span>
            <span style={{ display: "flex", gap: 8 }}>{bar(70)}{bar(140)}</span>
          </div>
        )}
        {state === "ok" && COMMENTS.map((c) => (
          <div key={c.who} style={line}><span><b>{c.who}:</b> {c.text}</span></div>
        ))}
      </section>
    </div>
  );
}
