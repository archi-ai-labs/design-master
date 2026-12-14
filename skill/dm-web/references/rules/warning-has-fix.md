<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# warning-has-fix — Cái gì chưa đạt thì kèm cách làm cho đạt
Phản hồi & trạng thái · Mẫu giải pháp UX (pattern) · bắt buộc

> Mọi trạng thái chưa đạt hay cảnh báo đi kèm cách xử lý ngay tại dòng đó: làm được bằng một nút thì có nút làm luôn; không làm thay được thì có các bước hướng dẫn rõ ràng. Không chỉ báo rồi để người dùng tự tìm cách.

Người dùng: “Cái gì chưa đạt phải có hướng dẫn rõ ràng để bấm vào là làm. KHông bấm vào làm luôn được thì phải có hướng dẫn.”

- **Liên quan:** `quiet-until-asked`, `no-dead-ends`, `error-state-retry`, `helpful-error-messages`, `attention-is-warm`


## Quy tắc
- Mỗi dòng có trạng thái **chưa đạt** hay **cảnh báo** (chưa đặt, quá cao, sắp hết, thiếu quyền) có cách xử lý **ngay trên dòng đó**.
- **Làm thay được bằng một nút** thì có nút làm luôn, tên nút là việc sẽ làm: "Đặt 80%", "Mở Cài đặt pin", "Xem app tốn RAM" (mở đúng màn hình, chạy đúng lệnh cố định, cuộn tới đúng danh sách).
- **Không làm thay được** thì ghi các bước ngắn, đánh số, theo thứ tự làm.
- Nút hay bước đặt cạnh trạng thái, không gom xuống một chỗ chung ở cuối trang.
- Trạng thái dùng màu theo nghĩa: chờ, chưa đạt là cam (`attention-is-warm`), đỏ chỉ cho lỗi và nguy hiểm.

## Vì sao
Báo "chưa đạt" mà không nói cách sửa thì người dùng biết có vấn đề nhưng phải tự đi tìm cách, và thường bỏ qua. Một nút ngay cạnh biến cảnh báo thành một cú bấm; các bước rõ ràng biến nó thành việc làm theo được.

## Sai và đúng
**Sai:** "Giới hạn sạc: Chưa đặt" và "Swap: Cao" chỉ có nhãn trạng thái màu cam, không có gì để bấm hay làm theo.
**Đúng:** "Giới hạn sạc" có nút "Đặt 80%". "Swap" có nút "Xem app tốn RAM" và hai bước: đóng app tốn RAM nhất, khởi động lại nếu vẫn cao.
**Tại sao khác:** Cùng hai cảnh báo, nhưng bản đúng cho người dùng việc để làm ngay, không phải tự tìm.

## Ngoại lệ
- Trạng thái cả màn hình (xong việc, rỗng, không tìm thấy) theo `no-dead-ends`; phần trang tải lỗi theo `error-state-retry`.
- Trạng thái chỉ để biết, không ai làm gì được (vd. "Pin đã qua 400 chu kỳ") thì không cần nút, nhưng Chi tiết nói rõ điều đó nghĩa là gì (`quiet-until-asked`).

## Cách kiểm
- Liệt kê mọi nhãn trạng thái cam hoặc đỏ trên trang.
- Với mỗi nhãn: có nút làm luôn hoặc các bước đánh số ngay trên dòng đó.
- Bấm từng nút: nó làm đúng việc tên nút nói, không mở một trang chung chung.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 14, display: "grid", alignContent: "start" } as const;
const row = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--k-line)", fontSize: 13 } as const;
const small = { padding: "5px 10px", fontSize: 12 } as const;

function Status({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span style={{ color: "var(--k-warn)", background: "var(--k-warn-soft)", borderRadius: 999, padding: "2px 8px", fontSize: 12, fontWeight: 600, display: "inline-flex", gap: 4, whiteSpace: "nowrap" }}>
      <span aria-hidden="true">{icon}</span>{children}
    </span>
  );
}

/** Sai: chỉ có nhãn trạng thái, không có gì để bấm hay làm theo. */
export function Wrong() {
  return (
    <ul className={k.list} style={wrap}>
      <li style={row}><span>Giới hạn sạc</span><Status icon="◷">Chưa đặt</Status></li>
      <li style={row}><span>Swap</span><Status icon="!">Cao · 6,2 GB</Status></li>
    </ul>
  );
}

/** Đúng: làm thay được thì có nút làm luôn; không được thì có các bước đánh số. */
export function Right() {
  return (
    <ul className={k.list} style={wrap}>
      <li style={row}>
        <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>Giới hạn sạc <Status icon="◷">Chưa đặt</Status></span>
        <button type="button" className={k.btn} style={small}>Đặt 80%</button>
      </li>
      <li style={{ ...row, display: "grid", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>Swap <Status icon="!">Cao · 6,2 GB</Status></span>
          <button type="button" className={k.btnGhost} style={small}>Xem app tốn RAM</button>
        </div>
        <ol style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: "var(--k-muted)", display: "grid", gap: 2 }}>
          <li>Đóng app tốn RAM nhất.</li>
          <li>Vẫn cao thì khởi động lại máy.</li>
        </ol>
      </li>
    </ul>
  );
}
```
