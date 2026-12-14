<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# example-placeholder — Ô nhập nào cũng có placeholder ví dụ
Ngôn ngữ & chữ · Nội dung & chữ (content design) · bắt buộc

> Mọi input và textarea có placeholder là một ví dụ cụ thể, bắt đầu bằng "VD:" (VD: @beecenter.edu). Placeholder không thay nhãn và không chỉ nhắc lại nhãn.

- **Liên quan:** `one-ui-language`, `aligned-form-grid`, `required-mark-warm`


## Quy tắc
Mọi `input` và `textarea` có placeholder là **một giá trị mẫu cụ thể**, mở đầu bằng "VD:":
- Tên tài khoản: "VD: @beecenter.edu"
- Đường dẫn: "VD: tiktok.com/@beecenter.edu"
- Tiêu đề bài: "VD: Ra mắt khoá IELTS tháng 12"

Nhãn vẫn luôn hiện phía trên ô. Placeholder chỉ cho biết **giá trị trông thế nào** (định dạng, độ dài, có `@` hay không).

## Vì sao
Nhãn nói ô cần gì, ví dụ cho thấy điền thế nào. "Tên tài khoản" có `@` không? Đường dẫn có `https://` không? Một ví dụ trả lời ngay mà không cần thêm dòng hướng dẫn. Ô trống không có gợi ý bắt người dùng đoán, rồi sửa khi bị báo sai định dạng.

## Sai và đúng
**Sai:** Form "Lên lịch bài" có ba ô với nhãn rõ ràng nhưng ô trống trơn. Người dùng không biết ngày ghi kiểu gì, hashtag có cần dấu `#` không.
**Đúng:** Cùng form, mỗi ô có ví dụ mờ: "VD: Ra mắt khoá IELTS tháng 12", "VD: 05/12/2026 19:30", "VD: #ielts #hoctienganh".
**Tại sao khác:** Người dùng thấy định dạng mong đợi trước khi gõ, nên điền đúng ngay lần đầu.

## Ngoại lệ
- Ô đã có giá trị sẵn (sửa bản ghi): placeholder không hiện, không sao, nhưng vẫn khai để khi xoá trắng còn gợi ý.
- Ô mật khẩu, ô mã OTP: không đưa ví dụ trông như giá trị thật; ghi yêu cầu (độ dài, ký tự) ở dòng mô tả dưới ô.
- Ô tìm lớn ở đầu trang có ví dụ **tự gõ, tự xoá** lần lượt (gợi ý những gì tìm được): không cần chữ "VD:" ở đầu, vì chuyển động gõ đã cho thấy đó là ví dụ. Gõ đủ chậm để đọc kịp (Bee Center dùng trung bình 110 ms một ký tự, xoá 45 ms), mỗi lượt chạy dưới 5 giây rồi đứng yên (WCAG 2.2.2), bấm vào ô thì dừng, giảm chuyển động thì chỉ hiện một ví dụ đứng yên. Chỉ áp cho ô tìm lớn ở đầu trang, không cho ô nhập trong form.
- Placeholder kiểu "Nhập tên tài khoản" chỉ nhắc lại nhãn, không phải ví dụ, nên không đạt quy tắc này.

## Cách kiểm
- Tìm mọi `<input` (trừ `hidden`, `checkbox`, `radio`) và `<textarea`: phải có `placeholder` bắt đầu bằng "VD:" (trừ ô tìm lớn tự gõ ví dụ, theo Ngoại lệ).
- Mỗi ô có nhãn hiện thật (`<label>` hoặc `aria-labelledby`), không dùng placeholder thay nhãn.
- Ví dụ phải hợp lệ: dán nguyên ví dụ vào ô thì form chấp nhận.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const FIELDS = [
  { name: "title", label: "Tiêu đề bài", ph: "VD: Ra mắt khoá IELTS tháng 12" },
  { name: "publish-time", label: "Ngày giờ đăng", ph: "VD: 05/12/2026 19:30" },
  { name: "hashtag", label: "Hashtag", ph: "VD: #ielts #hoctienganh" },
];

function Form({ examples }: { examples: boolean }) {
  const id = useId();
  return (
    <form style={{ padding: 16, display: "grid", gap: 7 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>Lên lịch bài</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 3 }}>
          <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>{f.label}</label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={examples ? f.ph : undefined} style={{ padding: "7px 10px" }} />
        </div>
      ))}
    </form>
  );
}

/** Sai: có nhãn nhưng ô trống trơn — không biết ngày ghi kiểu gì, hashtag có cần dấu #. */
export function Wrong() {
  return <Form examples={false} />;
}

/** Đúng: mỗi ô có ví dụ cụ thể "VD: …"; nhãn vẫn hiện phía trên. */
export function Right() {
  return <Form examples />;
}
```

Nguồn: [NN/g — Placeholders in Form Fields Are Harmful](https://www.nngroup.com/articles/form-design-placeholders/)
