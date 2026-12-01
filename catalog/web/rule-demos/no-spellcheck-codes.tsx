import { useId, useState, type InputHTMLAttributes } from "react";
import { k } from "../demos/_kit";

type Name = "handle" | "coupon";
const FIELDS: { name: Name; label: string; ph: string }[] = [
  { name: "handle", label: "Tên tài khoản", ph: "VD: beecenter.edu" },
  { name: "coupon", label: "Mã ưu đãi", ph: "VD: tet2026" },
];

/** Mô phỏng bàn phím điện thoại khi ô để mặc định: tự viết hoa chữ đầu. */
const capitalize = (v: string) => v.charAt(0).toUpperCase() + v.slice(1);

/** Mô phỏng gạch lượn sóng của trình soát chính tả dưới từ nó không biết. */
const squiggle = { textDecoration: "underline wavy var(--k-danger)", textUnderlineOffset: 3 } as const;

function ChannelForm({ codeField }: { codeField: boolean }) {
  const id = useId();
  const [v, setV] = useState<Record<Name, string>>({ handle: "", coupon: "" });
  const attrs: InputHTMLAttributes<HTMLInputElement> = codeField
    ? { spellCheck: false, autoCapitalize: "none", autoCorrect: "off" }
    : {};
  return (
    <form noValidate onSubmit={(e) => e.preventDefault()} style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Thêm kênh</p>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 4 }}>
          <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>{f.label}</label>
          <input id={`${id}-${f.name}`} name={f.name} type="text" className={k.input} placeholder={f.ph} {...attrs}
            value={v[f.name]}
            onChange={(e) => {
              const raw = e.target.value;
              setV((s) => ({ ...s, [f.name]: codeField ? raw : capitalize(raw) }));
            }}
            style={{ padding: "6px 10px", ...(!codeField && v[f.name] ? squiggle : {}) }} />
        </div>
      ))}
      <code className={k.muted} style={{ margin: 0, fontSize: 12 }}>
        {codeField ? 'spellcheck="false" autocorrect="off" autocapitalize="none"' : "(để mặc định)"}
      </code>
    </form>
  );
}

/** Sai: ô mã và tên tài khoản để mặc định — tự viết hoa, bị gạch đỏ như lỗi chính tả. */
export function Wrong() {
  return <ChannelForm codeField={false} />;
}

/** Đúng: tắt soát chính tả, tự sửa, tự viết hoa — chữ giữ đúng như gõ. */
export function Right() {
  return <ChannelForm codeField />;
}
