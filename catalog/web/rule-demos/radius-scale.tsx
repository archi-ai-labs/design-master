import { useId } from "react";
import { k } from "../demos/_kit";

/** Thang bo góc: 3 bậc + tròn hẳn cho pill. Bo trong = bo ngoài − đệm khi khối con nằm sát mép. */
export const RADIUS = { sm: 4, md: 8, lg: 12, full: 999 } as const;

type Radii = { card: number; inner: number; button: number; badge: number };

const PAD = 4;

function Campaign({ r }: { r: Radii }) {
  const id = useId();
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ padding: PAD, borderRadius: r.card, display: "grid", gap: 4 }}>
        <div style={{ padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Chiến dịch Tết</h2>
          <span style={{ padding: "3px 8px", borderRadius: r.badge, background: "var(--k-soft)", fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: RADIUS.full, background: "var(--k-ok)" }} />
            Đang chạy
          </span>
        </div>
        <div style={{ background: "var(--k-soft)", borderRadius: r.inner, padding: "12px 14px", display: "grid", gap: 8 }}>
          <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span>Đã đăng</span>
            <strong>8/12 bài</strong>
          </span>
          <div role="progressbar" aria-label="Tiến độ đăng bài" aria-valuemin={0} aria-valuemax={12} aria-valuenow={8} style={{ height: 6, borderRadius: RADIUS.full, background: "var(--k-line)" }}>
            <div style={{ width: "66.7%", height: "100%", borderRadius: RADIUS.full, background: "var(--k-fg)" }} />
          </div>
        </div>
        <div style={{ padding: "8px 10px 10px", display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button type="button" className={k.btnGhost} style={{ padding: "8px 12px", fontSize: 13, borderRadius: r.button }}>Xem lịch</button>
          <button type="button" className={k.btn} style={{ padding: "8px 12px", fontSize: 13, borderRadius: r.button }}>Thêm bài</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: bo 24 px cho mọi thứ. Khối tiến độ cách mép 4 px mà vẫn bo 24 px; nút và huy hiệu thành viên thuốc. */
export function Wrong() {
  return <Campaign r={{ card: 24, inner: 24, button: 24, badge: 24 }} />;
}

/** Đúng: thẻ 12, khối con và nút 8 (= 12 − 4), huy hiệu 4. */
export function Right() {
  return <Campaign r={{ card: RADIUS.lg, inner: RADIUS.lg - PAD, button: RADIUS.md, badge: RADIUS.sm }} />;
}
