import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

type Look = { head: CSSProperties; title: CSSProperties; amount: CSSProperties; note: CSSProperties; button: CSSProperties };

/** Điểm tối của gradient: cùng sắc màu nhấn, pha thêm mực. Không thêm sắc thứ hai (tím, hồng). */
const accentDeep = "color-mix(in srgb, var(--k-accent) 62%, #0b1240)";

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

/** Sai: mọi bề mặt một màu phẳng. Phần đầu thẻ xám nhạt, nút một màu: đọc được nhưng nhạt nhoà, không có chiều sâu. */
export function Wrong() {
  return (
    <Revenue look={{
      head: { background: "var(--k-soft)" },
      title: { color: "var(--k-muted)" },
      amount: { color: "var(--k-fg)" },
      note: { color: "var(--k-muted)" },
      button: {},
    }} />
  );
}

/**
 * Đúng: phần đầu thẻ và nút chính dùng gradient từ màu nhấn sang bản đậm hơn của chính nó.
 * Chữ trắng đặc (không giảm độ mờ); chỗ nhạt nhất của gradient là màu nhấn, trắng trên đó ≈ 5.5:1.
 */
export function Right() {
  return (
    <Revenue look={{
      head: { background: `linear-gradient(135deg, var(--k-accent) 0%, ${accentDeep} 100%)` },
      title: { color: "var(--k-accent-fg)" },
      amount: { color: "var(--k-accent-fg)" },
      note: { color: "var(--k-accent-fg)" },
      button: { background: `linear-gradient(180deg, var(--k-accent) 0%, ${accentDeep} 100%)` },
    }} />
  );
}
