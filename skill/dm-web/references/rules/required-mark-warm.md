<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# required-mark-warm — Dấu * bắt buộc không dùng đỏ
Form · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Dấu * của trường bắt buộc không dùng đỏ, vì đỏ dành cho lỗi. Màu nào khác cũng được: trung tính (màu chữ phụ) hoặc màu "chờ xử lý" (cam). Dấu * chỉ để nhìn; trạng thái bắt buộc báo bằng required / aria-required.

- **Liên quan:** `red-means-danger`, `attention-is-warm`, `submit-after-required`, `aligned-form-grid`

## Quy tắc
Trường bắt buộc có dấu `*` ngay sau nhãn. Dấu `*` **không được màu đỏ**; ngoài đỏ ra màu nào cũng được.
- Hai lựa chọn hay dùng: màu trung tính (màu chữ phụ, `--muted`), hoặc màu "chờ xử lý" của dự án (cam, `--warn`). Không bắt buộc phải là cam.
- Chọn một màu và dùng giống nhau ở mọi form trong dự án.
- Dấu `*` đặt trong `<span aria-hidden="true">`; ô nhập mang `required` hoặc `aria-required="true"` để trình đọc màn hình đọc "bắt buộc".
- Có một dòng chú giải ngắn "* là bắt buộc" ở đầu hoặc cuối form.
- Đỏ chỉ xuất hiện khi trường thật sự lỗi (sai định dạng, gửi đi bị từ chối), xem `red-means-danger`.

## Vì sao
Trường bắt buộc chưa điền là việc còn chờ người dùng làm, không phải lỗi, nên dấu `*` không được mang màu của lỗi. Dấu `*` đỏ khiến form trống trông như đã sai ngay từ lúc mở, và khi có lỗi thật thì màu đỏ không còn tách được lỗi khỏi dấu bắt buộc. Bản thân dấu `*` đã đủ nói "cần điền"; màu chỉ cần không gây hiểu nhầm.

## Sai và đúng
**Sai:** Form "Thêm kênh" có ba ô, hai ô bắt buộc mang dấu `*` màu đỏ. Form chưa ai chạm vào đã có hai chấm đỏ.
**Đúng:** Cùng form, dấu `*` màu chữ phụ (xám), kèm dòng "* là bắt buộc". Ô bắt buộc có `required`; dấu `*` ẩn khỏi trình đọc màn hình để không bị đọc thành "sao".
**Tại sao khác:** Form trống trông bình tĩnh, vẫn chỉ ra chỗ cần điền. Màu đỏ được để dành cho lúc có lỗi thật.

## Ngoại lệ
- Form mà mọi trường đều bắt buộc: có thể bỏ dấu `*` và ghi một dòng "Tất cả các ô đều cần điền".
- DESIGN.md của dự án chọn màu cho dấu `*` (xám, cam, vàng đậm…); chỉ cần không phải đỏ và không phải màu lỗi của dự án.

## Cách kiểm
- Tìm chỗ vẽ dấu `*` trong component Field/Label: màu không phải `--red` / `--danger` hay bất kỳ màu lỗi nào.
- Mở form trống: không được có chấm đỏ nào.
- Các form trong dự án dùng cùng một màu cho dấu `*`.
- Dùng trình đọc màn hình: ô bắt buộc đọc "bắt buộc", không đọc "sao".

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const FIELDS = [
  { name: "ten", label: "Tên kênh", ph: "VD: Bee Center Official", required: true },
  { name: "duong-dan", label: "Đường dẫn", ph: "VD: tiktok.com/@beecenter", required: true },
  { name: "ghi-chu", label: "Ghi chú", ph: "VD: Kênh chính cho khoá tiếng Anh", required: false },
];

function Form({ markColor }: { markColor: string }) {
  const id = useId();
  return (
    <form style={{ padding: 14, display: "grid", gap: 6 }} onSubmit={(e) => e.preventDefault()}>
      <strong style={{ fontSize: 14 }}>Thêm kênh</strong>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: "grid", gap: 3 }}>
          <label htmlFor={`${id}-${f.name}`} style={{ fontSize: 13, fontWeight: 600 }}>
            {f.label}
            {f.required && <span aria-hidden="true" style={{ color: markColor, marginLeft: 3 }}>*</span>}
          </label>
          <input id={`${id}-${f.name}`} name={f.name} className={k.input} placeholder={f.ph} required={f.required} style={{ padding: "6px 10px" }} />
        </div>
      ))}
      <p className={k.muted} style={{ margin: 0 }}><span aria-hidden="true" style={{ color: markColor }}>*</span> là bắt buộc</p>
    </form>
  );
}

/** Sai: dấu * đỏ — form chưa ai chạm vào đã như đang báo lỗi. */
export function Wrong() {
  return <Form markColor="var(--k-danger)" />;
}

/** Đúng: dấu * màu chữ phụ (trung tính; cam "chờ xử lý" cũng được, miễn không đỏ), ẩn khỏi trình đọc màn hình; ô nhập mang required. */
export function Right() {
  return <Form markColor="var(--k-muted)" />;
}
```

Nguồn: [NN/g — Marking Required Fields in Forms](https://www.nngroup.com/articles/required-fields/) · [WCAG 2.1 — Understanding 3.3.2 Labels or Instructions](https://www.w3.org/WAI/WCAG21/Understanding/labels-or-instructions.html)
