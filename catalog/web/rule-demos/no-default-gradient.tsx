import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

type Look = { head: CSSProperties; title: CSSProperties; amount: CSSProperties; note: CSSProperties; button: CSSProperties };

function Revenue({ look }: { look: Look }) {
  const id = useId();
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 16px", ...look.head }}>
          <h2 id={id} style={{ margin: 0, fontSize: 14, fontWeight: 600, ...look.title }}>Doanh thu tháng 12</h2>
          <p style={{ margin: "6px 0 0", fontSize: 24, fontWeight: 700, ...look.amount }}>248.500.000 ₫</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, ...look.note }}>Tăng 12% so với tháng 11</p>
        </div>
        <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <span className={k.muted} style={{ margin: 0 }}>36 hoá đơn đã thu</span>
          <button type="button" className={k.btn} style={{ padding: "9px 12px", fontSize: 13, ...look.button }}>Xem báo cáo</button>
        </div>
      </section>
    </div>
  );
}

/** Sai: phần đầu thẻ nền gradient tím–xanh, nút gradient tím–hồng. Màu trang trí, không mang nghĩa. */
export function Wrong() {
  return (
    <Revenue look={{
      head: { background: "linear-gradient(135deg, #7c3aed, #2563eb)" },
      title: { color: "rgb(255 255 255 / .9)" },
      amount: { color: "#fff" },
      note: { color: "rgb(255 255 255 / .85)" },
      button: { background: "linear-gradient(90deg, #8b3fd9, #c42f86)", color: "#fff" },
    }} />
  );
}

/** Đúng: màu phẳng. Phần đầu nền trắng, ngăn bằng đường kẻ; nút một màu nhấn. */
export function Right() {
  return (
    <Revenue look={{
      head: { background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)" },
      title: { color: "var(--k-muted)" },
      amount: { color: "var(--k-fg)" },
      note: { color: "var(--k-muted)" },
      button: {},
    }} />
  );
}
