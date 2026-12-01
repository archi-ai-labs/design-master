import { useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

function Flow({ after }: { after: ReactNode }) {
  const [sent, setSent] = useState(false);
  return (
    <div style={{ padding: 16, display: "grid", alignContent: "start" }}>
      {!sent ? (
        <section className={k.card} style={{ display: "grid", gap: 10, padding: 16 }}>
          <h2 style={{ margin: 0, fontSize: 15 }}>Hoá đơn #1042</h2>
          <span className={k.muted}>Công ty Minh An · Hạn thanh toán 15/12</span>
          <button type="button" className={k.btn} style={{ justifySelf: "start", padding: "9px 14px", fontSize: 13 }} onClick={() => setSent(true)}>Gửi hoá đơn</button>
        </section>
      ) : (
        <section className={k.card} role="status" style={{ display: "grid", gap: 10, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 999, background: "var(--k-ok)", color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 13, fontWeight: 700, flex: "none" }}>✓</span>
            <h2 style={{ margin: 0, fontSize: 15 }}>Đã gửi Hoá đơn #1042</h2>
          </div>
          <span style={{ fontSize: 13 }}>Công ty Minh An sẽ nhận email kèm file PDF.</span>
          {after}
        </section>
      )}
    </div>
  );
}

const go = (e: { preventDefault: () => void }) => e.preventDefault(); // chỉ trong demo: không rời gallery

/** Sai: gửi xong chỉ còn dòng báo thành công. Không nút, không link: muốn đi tiếp phải tự tìm menu hoặc bấm Back. */
export function Wrong() {
  return <Flow after={null} />;
}

/** Đúng: cùng thông báo, kèm MỘT hàng lối đi tiếp: một nút chính (về danh sách), lối phụ là link chữ cùng hàng. Không xếp hai hàng nút. */
export function Right() {
  return (
    <Flow after={
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "nowrap" }}>
        <a href="/hoa-don" onClick={go} className={k.btn} style={{ padding: "9px 14px", fontSize: 13, textDecoration: "none", whiteSpace: "nowrap" }}>Về danh sách</a>
        <a href="/hoa-don/moi" onClick={go} style={{ fontSize: 13, fontWeight: 600, color: "var(--k-fg)", textDecoration: "underline", textUnderlineOffset: 3, whiteSpace: "nowrap" }}>Tạo hoá đơn khác</a>
      </div>
    } />
  );
}
