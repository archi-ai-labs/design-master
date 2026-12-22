<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# estimate-shows-method — Số ước tính có một cách tính, mở ra xem được
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · bắt buộc · người dùng đặt ra, câu chữ chưa duyệt

> Con số ước tính (tuổi thọ, thời gian còn lại, dự báo) dùng một cách tính duy nhất ở mọi chỗ hiện nó, và có lối mở “Cách tính” liệt kê từng bước với số thật, để người đọc tính lại ra đúng kết quả.

Người dùng: “Ghi rõ cách tính nếu user muốn tìm hiểu”

- **Liên quan:** `quiet-until-asked`, `no-fake-numbers`, `plain-words`


## Quy tắc
- Một con số ước tính chỉ có **một cách tính**: thẻ, Chi tiết, biểu đồ, thông báo đều lấy từ cùng một kết quả, không tính lại bằng giả định khác.
- Có lối mở **"Cách tính"** cạnh con số hoặc trong Chi tiết. Không in sẵn cách tính ra màn hình (`quiet-until-asked`).
- "Cách tính" liệt kê **từng bước với số thật** của người dùng, từ số đo được tới kết quả, và nói rõ giả định ("nếu vẫn dùng máy như hiện nay").
- Bước trung gian dùng đơn vị đủ nhỏ, **không làm tròn thô**: ghi "29,5 ngày mòn 1%", không ghi "1 tháng mòn 1%".
- Số ước tính có dấu **≈** hoặc chữ "khoảng" để phân biệt với số đo được.

## Vì sao
Hai con số nói về cùng một thứ mà không khớp nhau thì người dùng không tin con số nào. Số ước tính lại không kiểm được bằng mắt, nên ai muốn hiểu cần thấy nó từ đâu ra và tự tính lại được.

## Sai và đúng
**Sai:** Thẻ SSD ghi "≈ 7,4 năm". Bấm Chi tiết lại thấy "1 tháng mòn 1%" và "Còn dùng được khoảng 5 năm", không nói tính thế nào.
**Đúng:** Cùng thẻ, cùng số "≈ 7,4 năm". Bấm Cách tính ra bốn bước: đã dùng 236 ngày và mòn 8%; 236 ÷ 8 = 29,5 ngày mòn 1%; còn 92% × 29,5 = 2.714 ngày; 2.714 ÷ 365 ≈ 7,4 năm.
**Tại sao khác:** Bước cuối ra đúng con số trên thẻ, nên người dùng hiểu và tin nó; bản sai đưa ra hai kết quả khác nhau cho cùng một ổ đĩa.

## Ngoại lệ
- Ước tính thoáng qua, sai cũng không ảnh hưởng quyết định nào (vd. "còn khoảng 2 phút" khi tải file): không cần lối mở "Cách tính", nhưng vẫn chỉ hiện một con số.
- Kết quả từ mô hình không viết được thành phép tính: "Cách tính" nêu dữ liệu đầu vào, khoảng thời gian và giả định thay cho từng bước.

## Cách kiểm
- Tìm mọi chỗ hiện cùng một số ước tính (thẻ, Chi tiết, thông báo): các số khớp nhau và lấy từ cùng một hàm tính.
- Mở "Cách tính", bấm máy tính theo từng bước: ra đúng con số đang hiện.
- Bước trung gian không bị làm tròn tới mức kết quả lệch đi.
- Số ước tính có "≈" hoặc "khoảng", và giả định được nói rõ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 14, position: "relative", height: "100%", boxSizing: "border-box" } as const;
const big = { fontSize: 28, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" } as const;
const more = { appearance: "none", border: "1px solid var(--k-line)", background: "var(--k-bg)", borderRadius: 6, padding: "3px 8px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--k-fg)" } as const;
const pop = { position: "absolute", left: 14, right: 14, top: 102, padding: 12, display: "grid", gap: 5, fontSize: 12, zIndex: 2 } as const;
const steps = { margin: 0, paddingLeft: 18, display: "grid", gap: 4, fontVariantNumeric: "tabular-nums" } as const;

function Card({ action, detail }: { action: string; detail: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 12, display: "grid", gap: 6 }} aria-labelledby={`${id}-t`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 id={`${id}-t`} style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>SSD còn dùng được</h3>
          <button type="button" style={more} aria-expanded={open} aria-controls={`${id}-d`} onClick={() => setOpen((o) => !o)}>{action}</button>
        </div>
        <div style={big}>≈ 7,4 năm</div>
      </section>
      <div id={`${id}-d`} className={k.panel} style={{ ...pop, display: open ? "grid" : "none" }}>{detail}</div>
    </div>
  );
}

/** Sai: Chi tiết dùng giả định khác thẻ (5 năm so với 7,4 năm), làm tròn thô, không nói tính thế nào. */
export function Wrong() {
  return (
    <Card
      action="Chi tiết"
      detail={<>
        <span><b>Tốc độ mòn:</b> 1 tháng mòn 1%</span>
        <span><b>Còn dùng được:</b> khoảng 5 năm</span>
      </>}
    />
  );
}

/** Đúng: một cách tính; từng bước với số thật, bước cuối ra đúng con số trên thẻ. */
export function Right() {
  return (
    <Card
      action="Cách tính"
      detail={<>
        <ol style={steps}>
          <li>Đã dùng 236 ngày, mòn 8%</li>
          <li>236 ÷ 8 = 29,5 ngày mòn 1%</li>
          <li>Còn 92% × 29,5 = 2.714 ngày</li>
          <li>2.714 ÷ 365 <b>≈ 7,4 năm</b></li>
        </ol>
        <span className={k.muted}>Nếu vẫn dùng máy như hiện nay.</span>
      </>}
    />
  );
}
```
