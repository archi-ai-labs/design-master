import { useEffect, useState } from "react";
import { k } from "../demos/_kit";

/**
 * Demo giả lập người dùng nhấn Tab: mỗi nhịp, phần tử kế tiếp nhận "focus bàn phím" (data-demo-focus).
 * Không gọi focus() thật để hai khung Sai/Đúng không giành focus của trang.
 * Code thật chỉ cần quy tắc :focus-visible trong <style> của bản Đúng.
 */
const STEPS = 3;
function useTabbing() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % (STEPS + 1)), 1100);
    return () => clearInterval(t);
  }, []);
  return i; // 0..2 = đang focus phần tử thứ i, 3 = nghỉ
}

function Card({ scope }: { scope: string }) {
  const at = useTabbing();
  const f = (n: number) => (at === n ? { "data-demo-focus": "" } : {});
  return (
    <div className={scope} style={{ padding: 16, display: "grid", gap: 12, alignContent: "start" }}>
      <section className={k.card} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <h2 style={{ margin: 0, flex: 1, fontSize: 14 }}>Bài ra mắt khoá học</h2>
          <span style={{ padding: "2px 8px", borderRadius: 999, background: "var(--k-warn-soft)", fontSize: 12, fontWeight: 600 }}>
            <span aria-hidden="true" style={{ color: "var(--k-warn)" }}>◷ </span>Chờ duyệt
          </span>
        </div>
        <a href="/lich-dang/ra-mat-khoa-hoc" onClick={(e) => e.preventDefault()} {...f(0)}
          style={{ justifySelf: "start", color: "var(--k-accent)", textDecoration: "underline", textUnderlineOffset: 2, borderRadius: 4 }}>Xem bản nháp</a>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button type="button" className={k.btnGhost} {...f(1)} style={{ padding: "8px 12px", fontSize: 13 }}>Yêu cầu sửa</button>
          <button type="button" className={k.btn} {...f(2)} style={{ padding: "8px 12px", fontSize: 13 }}><span aria-hidden="true">✓ </span>Duyệt bài</button>
        </div>
      </section>
      <p aria-hidden="true" className={k.muted} style={{ margin: 0, color: "#5b6170", display: "flex", alignItems: "center", gap: 6 }}>
        <kbd style={{ padding: "2px 6px", borderRadius: 4, border: "1px solid var(--k-line)", background: at < STEPS ? "var(--k-fg)" : "var(--k-bg)", color: at < STEPS ? "#fff" : "var(--k-fg)", fontFamily: "inherit", fontSize: 12 }}>Tab ⇥</kbd>
        Đang nhấn Tab qua các nút
      </p>
    </div>
  );
}

/** Sai: CSS xoá viền focus (outline: none). Nhấn Tab, focus vẫn đi qua từng nút nhưng không thấy nó ở đâu. */
export function Wrong() {
  return (
    <>
      <style>{`.vf-wrong a:focus, .vf-wrong button:focus { outline: none; }`}</style>
      <Card scope="vf-wrong" />
    </>
  );
}

/** Đúng: vòng focus 2px màu nhấn, cách mép 2px, chỉ hiện khi dùng bàn phím (:focus-visible). */
export function Right() {
  return (
    <>
      <style>{`.vf-right a:focus-visible, .vf-right button:focus-visible, .vf-right [data-demo-focus] { outline: 2px solid var(--k-accent); outline-offset: 2px; }`}</style>
      <Card scope="vf-right" />
    </>
  );
}
