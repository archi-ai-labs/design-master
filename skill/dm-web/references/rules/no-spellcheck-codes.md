<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# no-spellcheck-codes — Tắt soát chính tả, tự sửa, tự viết hoa ở ô mã và tên tài khoản
Form · Hướng dẫn sử dụng (usage guideline) · nên

> Ô type=text chứa tên tài khoản, mã (mã lớp, mã giảm giá), đường dẫn rút gọn hay mã nội bộ đặt spellcheck="false", autocorrect="off", autocapitalize="none", để bàn phím không tự viết hoa, tự sửa và không gạch đỏ chữ đúng.

- **Liên quan:** `right-input-type`, `password-manager-friendly`, `example-placeholder`, `red-means-danger`


- **Nằm trong quy tắc gộp:** `input-types`

## Quy tắc
- Áp cho ô `type="text"` mà giá trị không phải câu chữ: tên tài khoản ("beecenter.edu"), mã lớp, mã giảm giá, mã giới thiệu, đường dẫn rút gọn, mã đơn hàng.
- Đặt đủ ba thuộc tính: `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Ô `type="email"`, `type="url"`, `type="password"` không cần `autocorrect` hay `autocapitalize`: theo MDN, trình duyệt không bao giờ tự viết hoa hay tự sửa ở các loại ô này. Chọn đúng type theo `right-input-type` trước.
- Ô mật khẩu, mã bí mật: đặt thêm `spellcheck="false"` vì MDN ghi nội dung soát chính tả có thể bị gửi cho bên thứ ba.
- Ô câu chữ (tiêu đề bài, nội dung, ghi chú) giữ mặc định: soát chính tả và tự viết hoa đầu câu có ích ở đó.

## Vì sao
Bàn phím điện thoại tự viết hoa chữ đầu và tự "sửa" từ lạ, nên "beecenter.edu" thành "Beecenter.edu" và mã đúng thành mã sai mà người dùng không để ý. MDN ghi Chrome và Safari mặc định tự viết hoa đầu câu khi không khai `autocapitalize`, và ô sửa được mặc định bật tự sửa. Gạch đỏ dưới một tên tài khoản đúng làm người dùng tưởng mình gõ sai.

## Sai và đúng
**Sai:** Form "Thêm kênh": ô Tên tài khoản và ô Mã ưu đãi để mặc định. Gõ "beecenter.edu" thì thành "Beecenter.edu", gõ "ielts2026" thì thành "Ielts2026", và cả hai bị gạch lượn sóng đỏ như lỗi chính tả.
**Đúng:** Cùng form, hai ô đặt `spellcheck="false" autocorrect="off" autocapitalize="none"`. Chữ giữ đúng như gõ: "beecenter.edu", "ielts2026", không có gạch đỏ.
**Tại sao khác:** Giá trị gửi đi đúng từng ký tự người dùng gõ, và màu đỏ chỉ còn cho lỗi thật. Demo mô phỏng việc tự viết hoa và gạch đỏ của bàn phím điện thoại; trên máy tính bàn phím thật không tự viết hoa.

## Ngoại lệ
- Ô tên người ("Nguyễn Thị Lan"): bỏ soát chính tả, nhưng được dùng `autocapitalize="words"`.
- Mã mà hệ thống không phân biệt hoa thường: vẫn tắt tự viết hoa để chữ trên màn khớp chữ người dùng gõ.

## Cách kiểm
- Tìm các ô tên tài khoản, mã, đường dẫn: mỗi ô `type="text"` có đủ `spellcheck="false"`, `autocorrect="off"`, `autocapitalize="none"`.
- Mở form trên điện thoại thật, gõ "beecenter.edu" vào ô tên tài khoản: chữ đầu vẫn là "b", không có gợi ý sửa.
- Trên máy tính, gõ "ielts2026" vào ô mã rồi để con trỏ trong ô: không có gạch lượn sóng đỏ.
- Gõ một câu vào ô nội dung bài: soát chính tả vẫn chạy như cũ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type InputHTMLAttributes } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [MDN — HTML attribute: autocapitalize](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocapitalize) · [MDN — HTML attribute: autocorrect](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autocorrect) · [MDN — HTML attribute: spellcheck](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/spellcheck)
