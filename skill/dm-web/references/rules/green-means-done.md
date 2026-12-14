<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# green-means-done — Xong việc thì màu xanh lá
Ý nghĩa màu · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Thứ đã xong hoặc đã hoàn thành (bài đã học, việc đã làm, bước đã qua) chuyển sang xanh lá, luôn kèm dấu tích hoặc chữ. Không dùng màu thương hiệu hay màu nhấn để báo xong.

Người dùng: “Khi hoàn thành phải chuyển thành màu xanh kiểu hoàn thành ấy”

- **Liên quan:** `red-means-danger`, `attention-is-warm`, `not-color-alone`, `mostly-neutral-color`, `color-budget`


## Quy tắc
- Mục **đã xong** (bài đã học, việc đã làm, bước đã qua, đơn đã giao) hiện bằng **xanh lá**: chữ xanh lá đậm hoặc nền xanh lá nhạt.
- Luôn kèm **dấu tích ✓ hoặc chữ** ("Đã học", "Xong"): màu không đứng một mình (`not-color-alone`).
- Không dùng màu thương hiệu hay màu nhấn để báo xong: màu đó dành cho thứ bấm được (`one-accent-per-view`), nên mục đã xong trông như mục đang chọn hay mục cần bấm.
- Mục đang làm, chưa làm để trung tính. Mục chờ mình xử lý dùng cam (`attention-is-warm`), lỗi dùng đỏ (`red-means-danger`).
- Ô tích, thanh tiến độ đã đầy cũng chuyển xanh lá khi xong.

## Vì sao
Người dùng nhìn lướt một danh sách để biết mình đã làm tới đâu, và xanh lá là màu "xong" mà ai cũng hiểu. Khi mục đã xong vẫn giữ màu vàng thương hiệu, nó trông giống mục đang nổi bật hay mục cần bấm, nên người dùng phải đọc chữ từng dòng mới biết. Đỏ, cam và xanh lá mỗi màu một nghĩa cố định thì cả màn hình đọc được bằng mắt.

## Sai và đúng
**Sai:** Danh sách bài học: "Bài 1" và "Bài 2" đã học có nhãn vàng thương hiệu "Đã học", "Bài 3" đang học có nhãn vàng "Đang học". Ba nhãn cùng một màu.
**Đúng:** Cùng danh sách. Hai bài đã học có "✓ Đã học" chữ xanh lá; "Đang học" là nhãn xám trung tính.
**Tại sao khác:** Nhìn lướt là thấy ngay đã xong mấy bài và đang ở bài nào, không cần đọc chữ.

## Ngoại lệ
- Thương hiệu có màu chủ đạo là xanh lá: báo xong vẫn dùng xanh lá kèm dấu tích, và màu nhấn của thứ bấm được phải khác đi (ghi trong DESIGN.md).
- Danh sách mà gần như mọi mục đều đã xong (lịch sử, nhật ký): để trung tính, chỉ đánh dấu mục chưa xong; tô xanh cả trang thì màu mất nghĩa.

## Cách kiểm
- Liệt kê mọi trạng thái "đã xong" của sản phẩm: mỗi cái là xanh lá và có dấu tích hoặc chữ.
- Tìm chỗ dùng màu thương hiệu hay màu nhấn cho trạng thái: không có chỗ nào báo xong bằng màu đó.
- Chữ xanh lá trên nền sáng đạt tương phản 4.5:1.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

const LESSONS = [
  { title: "Bài 1: Âm a", done: true },
  { title: "Bài 2: Âm b", done: true },
  { title: "Bài 3: Ghép vần ba", done: false },
];

const brand: CSSProperties = { background: "#f5c518", color: "#111" };
const neutral: CSSProperties = { background: "var(--k-soft)", color: "var(--k-muted)" };

function Lessons({ right }: { right: boolean }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8 }}>
      <strong style={{ fontSize: 15 }}>Lộ trình tuần này</strong>
      <ul className={k.list}>
        {LESSONS.map((l) => (
          <li key={l.title} className={k.card} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px" }}>
            <span>{l.title}</span>
            {right && l.done
              ? <span style={{ color: "var(--k-ok)", fontSize: 12, fontWeight: 700 }}><span aria-hidden="true">✓ </span>Đã học</span>
              : <span className={k.badge} style={{ fontSize: 12, fontWeight: 600, height: 22, padding: "0 8px", ...(right ? neutral : brand) }}>{l.done ? "Đã học" : "Đang học"}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: bài đã học và bài đang học cùng một nhãn vàng thương hiệu. */
export function Wrong() {
  return <Lessons right={false} />;
}

/** Đúng: bài đã học là "✓ Đã học" xanh lá; bài đang học trung tính. */
export function Right() {
  return <Lessons right />;
}
```
