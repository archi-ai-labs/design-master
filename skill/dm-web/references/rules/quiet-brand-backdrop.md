<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# quiet-brand-backdrop — Màn ít nội dung có nền thương hiệu mờ
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Màn rộng mà ít nội dung (đăng nhập, đầu trang lớn, nền app sau một thẻ ở giữa) có hoạ tiết thương hiệu đơn giản, mờ ở nền. Hoạ tiết chỉ ở lớp nền; thẻ, nút, ô nhập giữ nền đặc để chữ đủ tương phản. Màn làm việc có dữ liệu để nền trơn.

Người dùng: “Màn đăng nhập nền nhàm quá / Background hơi đơn điệu làm đơn giản hợp phong cách nhé / làm vài backournd kiểu như hình lục giác mờ mờ phía sau”

- **Liên quan:** `gradient-for-depth`, `mostly-neutral-color`, `color-budget`, `contrast-aa`


## Quy tắc
- Áp cho màn rộng mà ít nội dung: đăng nhập, đăng ký, quên mật khẩu, đầu trang lớn (đầu bài blog, đầu khu thành viên), nền app phía sau một thẻ đặt giữa.
- Nền có **một hoạ tiết thương hiệu** lặp lại, đơn giản và mờ: nét mảnh hoặc mảng nhạt, chỉ đậm hơn màu nền một chút.
- Mỗi dự án dùng hình riêng của mình (vd. lục giác cho thương hiệu ong, sóng, chấm, nét chéo). Ghi hình, màu và độ mờ trong DESIGN.md.
- Hoạ tiết chỉ nằm ở **lớp nền**: CSS `background` của trang, hoặc một lớp `inset: 0` đặt sau nội dung với `aria-hidden="true"`.
- Thẻ, nút, ô nhập giữ **nền đặc**, nên chữ đạt tương phản (`contrast-aa`) dù hoạ tiết nằm bên dưới.
- Màu hoạ tiết lấy từ một biến màu thương hiệu, giống gradient (`gradient-for-depth`). Màn đã có khối gradient thì hoạ tiết chỉ nằm ở phần nền yên, không chồng lên phần có màu.
- Hoạ tiết mờ vẫn tính vào phần trung tính của `color-budget`: không dùng màu nhấn của thứ bấm được, không đậm tới mức thành điểm nhìn.
- Hoạ tiết đứng yên. Vẽ bằng CSS hoặc một SVG nhỏ lặp lại, không dùng ảnh lớn.

## Vì sao
Màn đăng nhập hay đầu trang chỉ có ít chữ trên một khoảng nền rộng, nên nền trơn trông như chưa làm xong và không có chút gì của thương hiệu. Hoạ tiết mờ lấp khoảng trống đó và cho màn hình một dấu riêng mà không tranh chỗ với nội dung. Giữ hoạ tiết ở nền và cho thẻ nền đặc thì chữ vẫn đọc rõ như trên nền trơn.

## Sai và đúng
**Sai:** Trang đăng nhập Bee Center: thẻ đăng nhập trắng (Email, Mật khẩu, nút "Đăng nhập") đặt giữa một nền xám trơn, phần nền quanh thẻ trống.
**Đúng:** Cùng thẻ đăng nhập. Nền phía sau có lưới hình thoi nét mảnh màu mật ong rất mờ; thẻ, hai ô nhập và nút vẫn nền đặc, không có nét nào chạy qua chữ.
**Tại sao khác:** Màn có dấu của thương hiệu thay vì trống trơn, mà chữ trong thẻ vẫn đọc như trên nền trơn vì hoạ tiết chỉ ở lớp nền.

## Ngoại lệ
- Màn làm việc có dữ liệu (bảng, danh sách, biểu đồ, form dài) để nền trơn: nội dung đã lấp chỗ, hoạ tiết chỉ thành nhiễu sau số liệu (`mostly-neutral-color`).
- Thương hiệu chưa có hoạ tiết riêng: hỏi người dùng hình nào hợp, hoặc dùng gradient nhẹ của `gradient-for-depth`; không mượn hoạ tiết chung chung.
- Người dùng bật tương phản cao (`prefers-contrast: more` hoặc `forced-colors: active`): bỏ hoạ tiết, để nền trơn.

## Cách kiểm
- Liệt kê các màn ít nội dung (đăng nhập, đăng ký, quên mật khẩu, đầu trang lớn, nền sau thẻ giữa): mỗi màn có hoạ tiết thương hiệu ở nền.
- Nheo mắt nhìn cả màn: hoạ tiết mờ, đơn giản, không hình nào kéo mắt khỏi thẻ.
- Đo tương phản chữ trên thẻ, nút, ô nhập: đạt 4.5:1, và không có nét hoạ tiết nào lọt qua nền thẻ.
- Mở các màn làm việc có dữ liệu: nền trơn, không hoạ tiết.
- Đổi biến màu thương hiệu: hoạ tiết đổi màu theo.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties } from "react";
import { k } from "../demo-kit";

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
```
