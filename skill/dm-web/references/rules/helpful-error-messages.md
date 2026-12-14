<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# helpful-error-messages — Thông báo lỗi nói sai gì và sửa thế nào
Ngôn ngữ & chữ · Nội dung & chữ (content design) · bắt buộc

> Thông báo lỗi nằm ngay dưới trường bị lỗi, màu đỏ kèm icon, nói rõ sai ở đâu và sửa thế nào. Không dùng câu chung chung như "Dữ liệu không hợp lệ" ở đầu trang.

- **Liên quan:** `red-means-danger`, `validate-on-blur`, `keep-input-on-error`, `plain-words`, `submit-after-required`, `example-placeholder`, `validation-shake`


- **Nằm trong quy tắc gộp:** `form-errors`

## Quy tắc
- **Vị trí:** ngay dưới trường bị lỗi, viền ô chuyển đỏ. Không chỉ báo bằng toast hay một dòng chung ở đầu trang.
- **Nội dung:** nói cái gì sai và cách sửa: "Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026".
- Mỗi loại lỗi một câu riêng (trống, sai định dạng, quá dài…). Không dùng "Dữ liệu không hợp lệ", "Trường này bắt buộc", "Đã xảy ra lỗi".
- Không dùng chữ "không hợp lệ", "vui lòng", "xin lỗi", "oops", không đổ lỗi ("bạn đã nhập sai").
- **Màu:** đỏ (theo `red-means-danger`), luôn kèm icon ⚠ để không chỉ dựa vào màu.
- **Truy cập:** ô có `aria-invalid="true"` và `aria-describedby` trỏ tới dòng lỗi; dòng lỗi bắt đầu bằng chữ ẩn "Lỗi:" cho trình đọc màn hình.

## Vì sao
Người dùng chỉ sửa được lỗi khi biết lỗi ở ô nào và phải nhập gì thay vào. WCAG 3.3.1 (mức A) yêu cầu chỉ ra và mô tả lỗi; 3.3.3 (mức AA) yêu cầu đưa gợi ý sửa khi hệ thống biết cách sửa. NN/g và GOV.UK cùng khuyên đặt lỗi sát nguồn lỗi, vì thông báo ở xa bắt người dùng nhớ lỗi rồi đi tìm ô.

## Sai và đúng
**Sai:** Form "Lên lịch bài" có ô Ngày đăng ghi "31/02/2026". Lỗi là một dải đỏ ở đầu form: "Dữ liệu không hợp lệ". Ô sai không có dấu hiệu gì.
**Đúng:** Cùng form, cùng giá trị. Ô Ngày đăng viền đỏ, ngay dưới là "⚠ Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026". Ô Tiêu đề không bị ảnh hưởng.
**Tại sao khác:** Mắt đi thẳng tới ô cần sửa, và câu lỗi đã kèm sẵn cách sửa. Bản sai bắt người dùng đoán ô nào sai và sai thế nào.

## Ngoại lệ
- Trường bắt buộc còn trống trước khi gửi: không báo lỗi đỏ, vì nút gửi còn khoá và bong bóng trên nút đã nói thiếu gì (`submit-after-required`).
- Form dài, nhiều lỗi cùng lúc: thêm một bảng tóm tắt lỗi ở đầu form (GOV.UK), mỗi mục là link tới ô; lỗi cạnh ô vẫn giữ.
- Lỗi không nằm ở một ô nào (mất kết nối, máy chủ lỗi): xem `error-state-retry`.

## Cách kiểm
- Nhập sai định dạng vào từng ô rồi rời ô: lỗi hiện ngay dưới đúng ô đó, không phải ở đầu trang.
- Đọc câu lỗi: có nói sai gì và phải nhập gì không; không có "không hợp lệ", "vui lòng".
- Chuyển ảnh sang đen trắng: vẫn nhận ra ô lỗi nhờ icon và chữ.
- Bật trình đọc màn hình, focus vào ô lỗi: nghe tên ô, "không hợp lệ" do `aria-invalid`, và nội dung lỗi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

const RED = "var(--k-danger)";
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;
const wrap = { padding: 14, display: "grid", gap: 8, alignContent: "start" } as const;
const lab = { fontSize: 13, fontWeight: 600 } as const;
const star = <span aria-hidden="true" style={{ color: "var(--k-warn)", marginLeft: 3 }}>*</span>;

/** Sai: lỗi chung chung ở đầu form, không nói ô nào, không nói sửa thế nào. */
export function Wrong() {
  const id = useId();
  return (
    <form style={wrap} onSubmit={(e) => e.preventDefault()}>
      <p role="alert" style={{ margin: 0, padding: "6px 10px", borderRadius: 8, background: RED, color: "#fff", fontSize: 13 }}>Dữ liệu không hợp lệ</p>
      <label htmlFor={`${id}-t`} style={lab}>Tiêu đề bài{star}</label>
      <input id={`${id}-t`} className={k.input} required defaultValue="Ra mắt khoá IELTS" placeholder="VD: Ra mắt khoá IELTS" style={{ padding: "6px 10px" }} />
      <label htmlFor={`${id}-d`} style={lab}>Ngày đăng{star}</label>
      <input id={`${id}-d`} className={k.input} required defaultValue="31/02/2026" placeholder="VD: 05/12/2026" style={{ padding: "6px 10px" }} />
      <div className={k.row}><button type="submit" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 14px" }}>Lên lịch</button></div>
    </form>
  );
}

/** Đúng: lỗi nằm dưới đúng ô, đỏ + icon, nói sai gì và sửa thế nào; aria-invalid + aria-describedby. */
export function Right() {
  const id = useId();
  return (
    <form style={wrap} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={`${id}-t`} style={lab}>Tiêu đề bài{star}</label>
      <input id={`${id}-t`} className={k.input} required defaultValue="Ra mắt khoá IELTS" placeholder="VD: Ra mắt khoá IELTS" style={{ padding: "6px 10px" }} />
      <label htmlFor={`${id}-d`} style={lab}>Ngày đăng{star}</label>
      <input id={`${id}-d`} className={k.input} required defaultValue="31/02/2026" placeholder="VD: 05/12/2026"
        aria-invalid="true" aria-describedby={`${id}-e`} style={{ padding: "6px 10px", borderColor: RED, boxShadow: `inset 0 0 0 1px ${RED}` }} />
      <p id={`${id}-e`} style={{ margin: 0, color: RED, fontSize: 13, display: "flex", gap: 6 }}>
        <span aria-hidden="true">⚠</span>
        <span><span style={hidden}>Lỗi: </span>Tháng 2 không có ngày 31. Nhập ngày có thật, VD: 28/02/2026</span>
      </p>
      <div className={k.row}><button type="submit" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 14px" }}>Lên lịch</button></div>
    </form>
  );
}
```

Nguồn: [W3C — Understanding SC 3.3.1 Error Identification (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [W3C — Understanding SC 3.3.3 Error Suggestion (AA)](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) · [NN/g — Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) · [GOV.UK Design System — Error message](https://design-system.service.gov.uk/components/error-message/)
