<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# quiet-until-asked — Không hỏi thì im, hỏi thì nói đủ
Trang & tab · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Màn hình chỉ hiện hình, số và trạng thái của thứ thật sự cần; không viết câu nói lại điều hình hay số đã nói. Giải thích để ở tooltip hoặc Chi tiết. Khi người dùng mở Chi tiết, nói đủ: đang thế nào, là gì, thế nào là bình thường, cần làm gì.

Người dùng: “Như một hướng dẫn viên tận tuỵ tận tâm lúc người ta không hỏi thì thôi hỏi thì phải chi tiết rõ ràng”

- **Liên quan:** `content-earns-space`, `warning-has-fix`, `picture-own-meaning`, `detail-in-drawer`, `plain-words`


## Quy tắc
- Thẻ chỉ số (stat card) gồm **một hình, một số, một nhãn 2–3 chữ**. Thêm một dòng chữ chỉ khi có cảnh báo, và ngắn.
- Không viết câu **nói lại** điều hình hay số đã nói: 81% thì không ghi thêm "mất 19%".
- Có nút Chi tiết thì thẻ **không lặp** các dòng của Chi tiết.
- Bỏ con số không giúp người xem quyết định gì ở chỗ đó (vd. mức sạc hiện tại trên thẻ độ bền pin).
- Giải thích (định nghĩa, ngưỡng, cách tính) để ở **tooltip** hoặc **Chi tiết**, không in sẵn dưới từng chỉ số.
- Khi người dùng mở Chi tiết (tức là đang hỏi), Chi tiết phải đủ bốn ý:
  - **đang thế nào:** trạng thái bằng chữ kèm icon;
  - **là gì:** một câu lời thường;
  - **thế nào là bình thường:** ngưỡng hay khoảng;
  - **cần làm gì:** nếu bất thường thì làm gì ngay (`warning-has-fix`).
- Trong Chi tiết, dòng phụ chỉ khi thêm thông tin mới (quy đổi, dự báo), không chỉ liệt kê lại số.

## Vì sao
Người dùng nhìn hình và số là hiểu; câu giải thích in sẵn bắt họ đọc thêm điều đã biết và đẩy thứ khác ra khỏi màn hình. Nhưng khi họ bấm vào để hỏi, một danh sách số trơn lại không trả lời được "vậy có sao không, tôi phải làm gì".

## Sai và đúng
**Sai:** Thẻ Pin ghi 81%, kèm câu "Mất 19% so với lúc mới · ngưỡng 80%" và bốn dòng số, có cả "Mức sạc 64%". Bấm Chi tiết chỉ ra lại các con số đó.
**Đúng:** Thẻ chỉ có nhãn "Độ bền pin", số 81% và nút Chi tiết. Bấm Chi tiết ra trạng thái "Hơi chai", pin là gì, mức bình thường và việc nên làm.
**Tại sao khác:** Màn hình gọn vì chỉ còn thứ cần thấy; câu trả lời đầy đủ nằm đúng chỗ người dùng hỏi.

## Ngoại lệ
- Trang dành riêng để đọc giải thích (hướng dẫn, trang trợ giúp) viết đầy đủ ngay trên trang.
- Người mới dùng lần đầu: hướng dẫn từng bước theo `newcomer-guide`, không phải chữ in sẵn dưới mọi chỉ số.

## Cách kiểm
- Với mỗi thẻ chỉ số, đếm: một hình, một số, một nhãn. Dòng chữ thêm vào phải là cảnh báo.
- Đọc từng câu dưới số: nếu chỉ nói lại số (bằng phép trừ, bằng chữ) thì bỏ.
- So thẻ với Chi tiết của nó: dòng nào có ở cả hai thì bỏ khỏi thẻ.
- Mở từng Chi tiết: có đủ trạng thái, là gì, bình thường, cần làm gì.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type ReactNode } from "react";
import { k } from "../demo-kit";

const wrap = { padding: 14, position: "relative", height: "100%", boxSizing: "border-box" } as const;
const big = { fontSize: 30, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" } as const;
const more = { appearance: "none", border: "1px solid var(--k-line)", background: "var(--k-bg)", borderRadius: 6, padding: "3px 8px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--k-fg)" } as const;
const pop = { position: "absolute", left: 14, right: 14, top: 104, padding: 12, display: "grid", gap: 5, fontSize: 12, zIndex: 2 } as const;

function Card({ label, extra, detail }: { label: string; extra?: ReactNode; detail: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div style={wrap}>
      <section className={k.card} style={{ padding: 12, display: "grid", gap: 6 }} aria-labelledby={`${id}-t`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 id={`${id}-t`} style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "var(--k-muted)" }}>{label}</h3>
          <button type="button" style={more} aria-expanded={open} aria-controls={`${id}-d`} onClick={() => setOpen((o) => !o)}>Chi tiết</button>
        </div>
        <div style={big}>81%</div>
        {extra}
      </section>
      {open && <div id={`${id}-d`} className={k.panel} style={pop}>{detail}</div>}
    </div>
  );
}

/** Sai: câu nói lại con số, bốn dòng trùng Chi tiết (có cả mức sạc không liên quan); Chi tiết chỉ lặp số. */
export function Wrong() {
  const rows = (
    <div style={{ display: "grid", gap: 2, fontSize: 12, color: "var(--k-muted)" }}>
      <span>Chu kỳ sạc: 412</span><span>Dung lượng: 4.512 mAh</span><span>Mức sạc: 64%</span><span>Nhiệt độ: 31°C</span>
    </div>
  );
  return (
    <Card
      label="Pin"
      extra={<>
        <span style={{ fontSize: 12 }}>Mất 19% so với lúc mới · ngưỡng 80%</span>
        {rows}
      </>}
      detail={rows}
    />
  );
}

/** Đúng: thẻ chỉ có nhãn, số, nút Chi tiết; Chi tiết nói đủ trạng thái, là gì, bình thường, cần làm gì. */
export function Right() {
  return (
    <Card
      label="Độ bền pin"
      detail={<>
        <strong style={{ color: "var(--k-warn)", display: "inline-flex", gap: 4 }}><span aria-hidden="true">◷</span> Hơi chai</strong>
        <span><b>Là gì:</b> pin giữ được 81% dung lượng so với lúc mới.</span>
        <span><b>Bình thường:</b> trên 80%.</span>
        <span><b>Nên làm:</b> đặt giới hạn sạc 80% để pin chai chậm hơn.</span>
      </>}
    />
  );
}
```
