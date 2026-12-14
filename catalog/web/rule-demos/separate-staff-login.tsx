import { useId, type CSSProperties, type ReactNode } from "react";
import { k } from "../demos/_kit";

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
