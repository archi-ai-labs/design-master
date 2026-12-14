import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

/** Màu thương hiệu (mật ong) dạng kênh RGB, để hoạ tiết pha độ mờ. Dự án thật lấy từ biến màu trong DESIGN.md. */
const BRAND = "176 120 0";

/** Hoạ tiết: lưới hình thoi nét mảnh, chỉ bằng CSS gradient, nằm ở lớp nền. */
const motif: CSSProperties = {
  backgroundColor: "var(--k-soft)",
  backgroundImage: [
    `repeating-linear-gradient(60deg, transparent 0 21px, rgb(${BRAND} / .26) 21px 22.5px)`,
    `repeating-linear-gradient(-60deg, transparent 0 21px, rgb(${BRAND} / .26) 21px 22.5px)`,
  ].join(", "),
};

function SignIn({ right }: { right: boolean }) {
  const id = useId();
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--k-soft)" }}>
      {right && <div aria-hidden="true" style={{ position: "absolute", inset: 0, ...motif }} />}
      <form className={k.surface} style={{ width: 230, gap: 8 }} onSubmit={(e) => e.preventDefault()}>
        <strong style={{ fontSize: 15 }}>Đăng nhập Bee Center</strong>
        <label htmlFor={`${id}-email`} style={{ fontSize: 13, fontWeight: 600 }}>Email</label>
        <input id={`${id}-email`} className={k.input} type="email" name="email" autoComplete="username"
          placeholder="VD: lan@beecenter.vn" style={{ padding: "6px 10px", marginTop: -4 }} />
        <label htmlFor={`${id}-pass`} style={{ fontSize: 13, fontWeight: 600 }}>Mật khẩu</label>
        <input id={`${id}-pass`} className={k.input} type="password" name="password" autoComplete="current-password"
          style={{ padding: "6px 10px", marginTop: -4 }} />
        <button type="submit" className={k.btn} style={{ marginTop: 4, padding: "8px 14px" }}>Đăng nhập</button>
      </form>
    </div>
  );
}

/** Sai: thẻ đăng nhập trên nền xám trơn, khoảng nền quanh thẻ trống. */
export function Wrong() {
  return <SignIn right={false} />;
}

/** Đúng: cùng thẻ, nền có lưới hình thoi màu thương hiệu rất mờ; thẻ, ô nhập, nút vẫn nền đặc. */
export function Right() {
  return <SignIn right />;
}
