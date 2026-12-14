<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# labels-fit-one-line — Nhãn và tên ngắn do mình viết nằm trên một dòng
Bố cục, chữ & khoảng cách · Nội dung & chữ (content design) · nên

> Nhãn, tên, tiêu đề ngắn do mình viết (tên gói, nút, tiêu đề thẻ, câu hỏi thường gặp) nằm trên một dòng ở 360, 390 và 1440 px. Không vừa thì viết ngắn lại hoặc sắp lại chỗ; không để một hai từ rớt xuống dòng dưới.

Người dùng: “để xuống 2 dòng nhìn rất xấu”

- **Liên quan:** `truncate-with-full-text`, `resilient-content-length`, `action-button-labels`, `plain-words`, `reflow-320`, `equal-height-cards`


- **Nằm trong quy tắc gộp:** `text-fits`

## Quy tắc
- Áp cho chữ ngắn do đội mình viết và biết trước độ dài: tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi thường gặp, nhãn tab, dòng phụ dưới tiêu đề.
- Xem ở ba bề rộng **360, 390 và 1440 px**: mỗi chữ như vậy nằm gọn trên một dòng.
- Không vừa thì **viết ngắn lại** trước: dùng số thay chữ ("Gói 6 tháng"), bỏ từ thừa, đưa phần giải thích xuống dòng phụ.
- Viết ngắn vẫn không vừa thì **sắp lại chỗ**: thẻ xếp một cột ở màn hẹp, nút xuống hàng riêng, nhãn đứng trên ô thay vì bên cạnh.
- Không ép một dòng bằng `white-space: nowrap` (chữ tràn khung, hỏng `reflow-320`), không thu nhỏ cỡ chữ ra ngoài thang, không cắt bằng … chữ do mình viết.
- Tiêu đề dài, câu văn và chữ người dùng nhập theo các phần còn lại của `text-fits`: được xuống tối đa 2 dòng (`truncate-with-full-text`, `resilient-content-length`).

## Vì sao
Một hai từ rớt xuống dòng dưới làm nhãn trông như lỗi dàn trang, và kéo thẻ đó cao lệch so với thẻ bên cạnh. Chữ do mình viết thì mình biết trước độ dài, nên sửa câu chữ là cách chắc nhất: không phụ thuộc phông chữ hay trình duyệt. Tên gói, nút, tiêu đề thẻ được đọc trong một cái liếc; một dòng ngắn đọc nhanh hơn hai dòng lệch.

## Sai và đúng
**Sai:** Hai thẻ gói đứng cạnh nhau như ở màn 360 px, tên gói "Gói làm quen ba tháng" và "Gói đồng hành sáu tháng" dài hơn bề rộng thẻ: một hai từ cuối ("tháng", "sáu tháng") rớt xuống dòng thứ hai.
**Đúng:** Cùng hai thẻ, cùng bề rộng và cỡ chữ, tên gói viết lại thành "Gói 3 tháng" và "Gói 6 tháng", nằm gọn một dòng.
**Tại sao khác:** Chỉ câu chữ đổi, không có mẹo CSS nào. Tên gói đọc trong một liếc, không còn từ nào đứng lẻ ở dòng dưới.

## Ngoại lệ
- Tiêu đề dài, câu văn, chữ người dùng nhập: theo các phần khác của `text-fits`, được xuống tối đa 2 dòng.
- Chữ ngắn không rút được thêm mà vẫn cần hai dòng: chia thành tên và dòng phụ có chủ đích (hai phần tử riêng), không để trình duyệt tự ngắt giữa câu.

## Cách kiểm
- Mở trang ở bề rộng 360, 390 và 1440 px.
- Liệt kê tên gói, nhãn nút, tiêu đề thẻ, tiêu đề câu hỏi, nhãn tab do mình viết: mỗi cái nằm trên một dòng.
- Thấy một hai từ rớt xuống dòng: viết ngắn lại hoặc sắp lại chỗ, rồi kiểm lại cả ba bề rộng.
- Tìm `nowrap`, cỡ chữ ngoài thang hay dấu … được thêm vào chỉ để nhét chữ vừa: không có.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId } from "react";
import { k } from "../demo-kit";

/** Hai gói đứng cạnh nhau như ở màn 360 px. Hai bản cùng khung, cùng cỡ chữ; chỉ khác câu chữ của tên gói. */
const PLANS = {
  wrong: [
    { name: "Gói làm quen ba tháng", detail: "2 buổi mỗi tuần" },
    { name: "Gói đồng hành sáu tháng", detail: "3 buổi mỗi tuần" },
  ],
  right: [
    { name: "Gói 3 tháng", detail: "2 buổi mỗi tuần" },
    { name: "Gói 6 tháng", detail: "3 buổi mỗi tuần" },
  ],
};

function Plan({ name, detail }: { name: string; detail: string }) {
  const id = useId();
  return (
    <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 6, alignContent: "start", minWidth: 0 }}>
      <h3 id={id} style={{ margin: 0, fontSize: 16, lineHeight: 1.3 }}>{name}</h3>
      <p className={k.muted} style={{ margin: 0 }}>{detail}</p>
      <button type="button" className={k.btn} style={{ marginTop: 6, justifySelf: "start" }}>Chọn gói</button>
    </section>
  );
}

function Plans({ plans }: { plans: { name: string; detail: string }[] }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 10 }}>
      <strong style={{ fontSize: 15 }}>Chọn gói học</strong>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, alignItems: "start" }}>
        {plans.map((p) => <Plan key={p.name} {...p} />)}
      </div>
    </div>
  );
}

/** Sai: tên gói dài hơn thẻ, một hai từ cuối rớt xuống dòng thứ hai. */
export function Wrong() {
  return <Plans plans={PLANS.wrong} />;
}

/** Đúng: viết ngắn lại thành "Gói 3 tháng", "Gói 6 tháng", nằm gọn một dòng. */
export function Right() {
  return <Plans plans={PLANS.right} />;
}
```
