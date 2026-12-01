import { useId } from "react";
import { k } from "../demos/_kit";

const wrap = { padding: 10, display: "grid", gap: 8, alignContent: "start" } as const;
const ink = { background: "var(--k-fg)", padding: "6px 14px" } as const;
const ghost = { padding: "6px 14px" } as const;

function Demo({ later, now, cancel, add }: { later: string; now: string; cancel: string; add: string }) {
  const id = useId();
  return (
    <div style={wrap}>
      <section className={k.card} aria-labelledby={`${id}-q`} style={{ display: "grid", gap: 8 }}>
        <strong id={`${id}-q`} style={{ fontSize: 14 }}>Đăng “Ra mắt khoá IELTS” ngay thay vì chờ lịch 19:30?</strong>
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={ghost}>{later}</button>
          <button type="button" className={k.btn} style={ink}>{now}</button>
        </div>
      </section>
      <form className={k.card} style={{ display: "grid", gap: 6 }} onSubmit={(e) => e.preventDefault()}>
        <label htmlFor={`${id}-acc`} style={{ fontSize: 13, fontWeight: 600 }}>
          Tên tài khoản TikTok<span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>
        </label>
        <input id={`${id}-acc`} className={k.input} required defaultValue="@beecenter.edu" placeholder="VD: @beecenter.edu" style={{ padding: "6px 10px" }} />
        <div className={k.row}>
          <button type="button" className={k.btnGhost} style={ghost}>{cancel}</button>
          <button type="submit" className={k.btn} style={ink}>{add}</button>
        </div>
      </form>
    </div>
  );
}

/** Sai: "Không / Có", "Huỷ / OK" — phải đọc câu hỏi mới biết nút làm gì. */
export function Wrong() {
  return <Demo later="Không" now="Có" cancel="Huỷ" add="OK" />;
}

/** Đúng: mỗi nút gọi tên hành động (kèm đối tượng khi cần), đọc riêng vẫn hiểu. */
export function Right() {
  return <Demo later="Chờ lịch" now="Đăng ngay" cancel="Huỷ" add="Thêm kênh" />;
}
