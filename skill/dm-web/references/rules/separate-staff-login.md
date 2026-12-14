<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# separate-staff-login — Nhân sự và khách đăng nhập ở hai cổng riêng
Trang & tab · Mẫu giải pháp UX (pattern) · bắt buộc

> Sản phẩm có cả nhân sự (quản trị, nhân viên) và khách thì mỗi bên một trang đăng nhập và một phiên riêng (vd. /login, /admin/login); trang công khai không có link sang cổng nhân sự. Hỏi ngay từ đầu ai tạo tài khoản quản trị đầu tiên.

Người dùng: “Admin và User đi cùng 1 cổng tôi thấy k hợp lý”

- **Liên quan:** `password-manager-friendly`, `disabled-explains-why`, `newcomer-guide`


## Quy tắc
- Khách (phụ huynh, học viên, người mua) đăng nhập ở trang công khai, vd. `/login`.
- Nhân sự (quản trị, giáo viên, nhân viên) đăng nhập ở một cổng riêng, vd. `/admin/login`, có tiêu đề nói rõ đây là cổng nhân sự.
- Hai cổng có **phiên riêng**: cookie hay token khác tên, thời hạn đặt riêng; đăng nhập bên này không tự vào được bên kia.
- Trang công khai (trang chủ, header, footer, trang đăng nhập của khách) không có link, nút hay ô chọn vai trò dẫn tới cổng nhân sự. Nhân sự lưu địa chỉ cổng của mình.
- Không gộp hai bên thành một form có ô chọn "Khách / Quản trị".
- Ngay khi bắt đầu dự án, hỏi người dùng: ai tạo tài khoản quản trị đầu tiên (lệnh tạo sẵn, lời mời qua email, trang cài đặt chạy một lần) và nhân sự mới được thêm thế nào. Cổng nhân sự không có đăng ký tự do.
- Form ở cả hai cổng vẫn hợp với trình quản lý mật khẩu (`password-manager-friendly`).

## Vì sao
Chung một cổng thì khách thấy lối vào quản trị, dễ chọn nhầm vai trò, và một lỗi phân quyền ở phía khách có thể mở ra trang quản trị. Tách trang và phiên thì màn của khách gọn hơn, nhân sự biết rõ mình đang ở khu làm việc, và lỗi ở một bên không lan sang bên kia. Ai tạo tài khoản quản trị đầu tiên quyết cách dựng cả hệ thống tài khoản, nên hỏi muộn là phải làm lại.

## Sai và đúng
**Sai:** Một trang công khai Bee Center. Header có link "Quản trị"; thẻ đăng nhập có ô chọn "Phụ huynh / Quản trị" phía trên hai ô Email và Mật khẩu.
**Đúng:** Hai màn cạnh nhau. Màn trái là trang công khai `/login`: header chỉ có "Khoá học", thẻ "Phụ huynh đăng nhập" có Email và Mật khẩu. Màn phải là trang riêng `/admin/login` tiêu đề "Cổng nhân sự", có ô và nút đăng nhập của riêng nó.
**Tại sao khác:** Khách không còn thấy lối vào quản trị hay ô chọn vai trò, còn nhân sự vào đúng cổng của mình với phiên tách biệt.

## Ngoại lệ
- Sản phẩm chỉ có một loại người dùng (chỉ khách, hoặc công cụ nội bộ chỉ có nhân sự): một trang đăng nhập.
- Khách có nhiều vai trò cùng loại (phụ huynh và học viên, người mua và người bán): một cổng khách, chia quyền sau khi đăng nhập. Quy tắc chỉ tách nhân sự khỏi khách.

## Cách kiểm
- Liệt kê các loại người dùng của sản phẩm: có cả nhân sự và khách thì có hai đường dẫn đăng nhập khác nhau.
- Đăng nhập ở cổng khách rồi mở cổng nhân sự: vẫn phải đăng nhập lại.
- Tìm chữ "Quản trị", "Admin", đường dẫn `/admin` trong trang chủ, header, footer, trang đăng nhập của khách: không có chỗ nào.
- Trang đăng nhập không có ô chọn vai trò khách hay nhân sự.
- Hỏi và ghi lại trong DESIGN.md hay tài liệu dự án: ai tạo tài khoản quản trị đầu tiên, nhân sự mới được thêm thế nào.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, type CSSProperties, type ReactNode } from "react";
import { k } from "../demo-kit";

const label: CSSProperties = { fontSize: 12, fontWeight: 600 };
const field: CSSProperties = { padding: "4px 8px" };
const link: CSSProperties = { color: "var(--k-fg)", fontSize: 12, textDecoration: "underline", textUnderlineOffset: 2 };

/** Một màn nhỏ: thanh địa chỉ, header, thân. */
function Screen({ path, header, children }: { path: string; header: ReactNode; children: ReactNode }) {
  return (
    <div style={{ flex: 1, minWidth: 0, display: "grid", gridTemplateRows: "auto auto 1fr", background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ fontSize: 12, color: "var(--k-muted)", background: "var(--k-soft)", padding: "2px 8px", borderBottom: "1px solid var(--k-line)" }}>{path}</div>
      {header}
      <div style={{ padding: 8, display: "grid", alignContent: "start" }}>{children}</div>
    </div>
  );
}

function Fields({ stacked }: { stacked: boolean }) {
  const id = useId();
  const one = (key: string, text: string, input: ReactNode) => (
    <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
      <label htmlFor={`${id}-${key}`} style={label}>{text}</label>
      {input}
    </div>
  );
  return (
    <div style={{ display: "grid", gap: 5, gridTemplateColumns: stacked ? "1fr" : "1fr 1fr" }}>
      {one("email", "Email", <input id={`${id}-email`} className={k.input} type="email" name="email" autoComplete="username" placeholder="VD: lan@bee.vn" style={field} />)}
      {one("pass", "Mật khẩu", <input id={`${id}-pass`} className={k.input} type="password" name="password" autoComplete="current-password" style={field} />)}
    </div>
  );
}

function LoginForm({ title, stacked, children }: { title: string; stacked: boolean; children?: ReactNode }) {
  return (
    <form style={{ display: "grid", gap: 6 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 13 }}>{title}</strong>
      {children}
      <Fields stacked={stacked} />
      <button type="submit" className={k.btn} style={{ padding: "6px 12px", fontSize: 13, marginTop: 2 }}>Đăng nhập</button>
    </form>
  );
}

function PublicHeader({ withAdmin }: { withAdmin: boolean }) {
  return (
    <nav aria-label="Menu chính" style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 8px", borderBottom: "1px solid var(--k-line)" }}>
      <strong style={{ fontSize: 13, marginRight: "auto" }}>Bee Center</strong>
      <a href="/courses" onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} style={link}>Khoá học</a>
      {withAdmin && <a href="/admin" onClick={(e) => e.preventDefault() /* chỉ trong demo: không rời gallery */} style={link}>Quản trị</a>}
    </nav>
  );
}

function RolePicker() {
  const id = useId();
  const opt = (value: string, text: string, checked: boolean) => (
    <label style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 12, padding: "3px 6px", borderRadius: 6, cursor: "pointer", ...(checked ? { background: "var(--k-bg)", fontWeight: 700, boxShadow: "0 0 0 1px var(--k-line)" } : {}) }}>
      <input type="radio" name={`${id}-role`} value={value} defaultChecked={checked} style={{ margin: 0 }} />
      {text}
    </label>
  );
  return (
    <fieldset style={{ border: 0, margin: 0, padding: 3, display: "flex", gap: 3, background: "var(--k-soft)", borderRadius: 8 }}>
      <legend style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Đăng nhập với vai trò</legend>
      {opt("parent", "Phụ huynh", true)}
      {opt("admin", "Quản trị", false)}
    </fieldset>
  );
}

/** Sai: một cổng chung trên trang công khai: header có link "Quản trị", form có ô chọn vai trò. */
export function Wrong() {
  return (
    <div style={{ position: "absolute", inset: 0, padding: 12, display: "flex" }}>
      <Screen path="/login" header={<PublicHeader withAdmin />}>
        <div style={{ width: 250, justifySelf: "center", paddingTop: 6 }}>
          <LoginForm title="Đăng nhập" stacked={false}><RolePicker /></LoginForm>
        </div>
      </Screen>
    </div>
  );
}

/** Đúng: trang công khai chỉ cho khách, không link quản trị; nhân sự có trang /admin/login riêng. */
export function Right() {
  return (
    <div style={{ position: "absolute", inset: 0, padding: 12, display: "flex", gap: 8 }}>
      <Screen path="/login" header={<PublicHeader withAdmin={false} />}>
        <LoginForm title="Phụ huynh đăng nhập" stacked />
      </Screen>
      <Screen path="/admin/login" header={<div style={{ padding: "5px 8px", background: "var(--k-fg)", color: "#fff", fontSize: 13, fontWeight: 700 }}>Cổng nhân sự</div>}>
        <LoginForm title="Nhân sự đăng nhập" stacked />
      </Screen>
    </div>
  );
}
```
