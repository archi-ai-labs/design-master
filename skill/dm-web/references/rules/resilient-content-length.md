<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# resilient-content-length — Bố cục đứng vững với nội dung rất ngắn, vừa và rất dài
Bố cục, chữ & khoảng cách · Hướng dẫn sử dụng (usage guideline) · nên

> Mỗi chỗ hiện nội dung người dùng nhập (tên, tiêu đề, số tiền, ghi chú) được dựng và kiểm với ba mức: rất ngắn, bình thường, rất dài, và cả khi trống. Không chữ chồng lên nhau, không đẩy nút ra ngoài, không cắt mất số.

- **Liên quan:** `truncate-with-full-text`, `min-width-truncate`, `reflow-320`, `equal-height-cards`, `hide-empty-sections`, `vi-number-date-format`

## Quy tắc
- Mỗi thẻ, dòng danh sách, ô bảng hiện dữ liệu người dùng nhập phải được xem với **bốn bộ dữ liệu**: rất ngắn ("An"), bình thường, rất dài (tên bốn chữ, tiêu đề cả câu, số tiền hàng trăm triệu), và trống.
- Bộ dữ liệu mẫu (seed, fixture, Storybook) có sẵn cả bốn mức, không chỉ mức bình thường.
- Không đặt chiều cao cố định hay bề rộng cố định bằng px cho khối chứa chữ người dùng nhập; để khối cao theo nội dung.
- Chữ dài: xuống dòng hoặc cắt kèm xem đầy đủ theo `truncate-with-full-text`; cột chữ trong flex/grid có `min-width: 0` theo `min-width-truncate`; chuỗi không khoảng trắng ngắt theo `reflow-320`.
- Số và tiền không bao giờ bị cắt hay xuống giữa số: `white-space: nowrap` cho riêng số, phần chữ bên cạnh co lại thay.
- Nhãn trạng thái, nút, icon cạnh chữ dài giữ nguyên kích thước (`flex: none`), không bị đẩy ra ngoài hay chồng lên chữ.
- Chữ rất ngắn không để lại khoảng trống lệch: thẻ cùng hàng vẫn cao bằng nhau theo `equal-height-cards`.
- Trống: hiện dấu "—" hoặc gợi ý nhập, hoặc ẩn cả phần theo `hide-empty-sections`; không để nhãn đứng một mình cạnh chỗ trắng.

## Vì sao
Thiết kế chỉ thử với dữ liệu mẫu vừa vặn sẽ vỡ ngay lần đầu gặp một cái tên dài hay một số tiền lớn của người dùng thật. Vercel Web Interface Guidelines yêu cầu bố cục chịu được nội dung người dùng ngắn, trung bình và rất dài, và không vỡ khi chuỗi hay danh sách trống. Bài của W3C về độ dài chữ khi dịch khuyên cho chữ tự xuống dòng, tránh khung bề rộng cố định quá chật, và cũng kiểm cả trường hợp chữ ngắn hơn nhiều để khỏi để lại khoảng trống khó coi.

## Sai và đúng
**Sai:** Thẻ học viên dựng cho tên vừa vặn: chiều cao cố định, tên và khoá học không xuống dòng, số tiền trong ô bề rộng cố định. Bấm "Dài": tên chồng lên nhãn "Đã đóng", tên khoá học bị xén giữa chữ, số tiền tràn tới mép thẻ và bị cắt mất.
**Đúng:** Cùng thẻ, cùng ba bộ dữ liệu. Với "Dài", tên và khoá học xuống dòng trong cột của chúng, nhãn và số tiền giữ nguyên chỗ, thẻ cao thêm theo nội dung. Với "Ngắn", thẻ vẫn gọn, không lệch.
**Tại sao khác:** Mỗi phần tử có cách co giãn riêng: chữ thì xuống dòng, số và nhãn thì giữ nguyên, khối thì cao theo nội dung. Không phần nào phụ thuộc vào độ dài của dữ liệu mẫu.

## Ngoại lệ
- Ô có giới hạn độ dài khi nhập (mã đơn, số điện thoại): chỉ cần kiểm tới giới hạn đó.
- Bảng dày đặc: được cắt một dòng theo `truncate-with-full-text`, nhưng vẫn kiểm cả bốn mức.

## Cách kiểm
- Thay dữ liệu trong màn hình bằng bộ rất ngắn, rồi rất dài, rồi trống (sửa trong DevTools hoặc dùng seed có sẵn).
- Với bộ rất dài: không chữ nào chồng lên chữ khác, không nút hay nhãn nào ra ngoài khung, không số nào bị cắt hay xuống giữa số.
- Với bộ rất ngắn: không có khoảng trống lệch, thẻ cùng hàng vẫn cao bằng nhau.
- Với bộ trống: không có nhãn đứng trơ, không có khối trắng không lời giải thích.
- Lặp lại ở bề rộng 320 px theo `reflow-320`.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type ReactElement } from "react";
import { k } from "../demo-kit";

type Size = "short" | "medium" | "long";
const SIZE_LABEL: Record<Size, string> = { short: "Ngắn", medium: "Vừa", long: "Dài" };
const money = new Intl.NumberFormat("vi-VN");
const DATA: Record<Size, { name: string; course: string; paid: number }> = {
  short: { name: "An", course: "IELTS", paid: 980000 },
  medium: { name: "Trần Minh Châu", course: "IELTS 6.5 cấp tốc", paid: 4500000 },
  long: { name: "Nguyễn Hoàng Phương Thảo Vy", course: "Luyện thi IELTS Academic nâng cao kèm 1-1 cuối tuần", paid: 125400000 },
};

function Switcher({ size, onChange }: { size: Size; onChange: (s: Size) => void }) {
  return (
    <div role="group" aria-label="Thử với nội dung" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--k-muted)" }}>
      Thử với:
      {(Object.keys(SIZE_LABEL) as Size[]).map((s) => (
        <button key={s} type="button" className={k.chip} aria-pressed={size === s} onClick={() => onChange(s)}
          style={{ background: size === s ? "var(--k-line)" : "var(--k-bg)", fontWeight: size === s ? 600 : 400 }}>{SIZE_LABEL[s]}</button>
      ))}
    </div>
  );
}

const avatar = { flex: "none", width: 32, height: 32, borderRadius: "50%", background: "var(--k-soft)", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 } as const;
const badge = { fontSize: 12, fontWeight: 600, color: "var(--k-ok)", whiteSpace: "nowrap" } as const;

function Shell({ render }: { render: (d: (typeof DATA)[Size]) => ReactElement }) {
  const [size, setSize] = useState<Size>("long");
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <Switcher size={size} onChange={setSize} />
      {render(DATA[size])}
    </div>
  );
}

/** Sai: dựng theo dữ liệu vừa vặn — chiều cao cố định, chữ không xuống dòng, số tiền trong ô bề rộng cố định. */
export function Wrong() {
  return (
    <Shell render={(d) => (
      <article className={k.card} style={{ height: 92, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "32px 130px 1fr", alignItems: "center", gap: 10 }}>
          <span aria-hidden="true" style={avatar}>{d.name[0]}</span>
          <strong style={{ whiteSpace: "nowrap", fontSize: 14 }}>{d.name}</strong>
          <span style={{ ...badge, justifySelf: "end" }}><span aria-hidden="true">✓ </span>Đã đóng</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "220px 80px", gap: 10, marginTop: 8, fontSize: 13 }}>
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", color: "var(--k-muted)" }}>{d.course}</span>
          <span style={{ whiteSpace: "nowrap", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{money.format(d.paid)} ₫</span>
        </div>
      </article>
    )} />
  );
}

/** Đúng: chữ xuống dòng trong cột co được (min-width: 0), số và nhãn giữ nguyên, thẻ cao theo nội dung. */
export function Right() {
  return (
    <Shell render={(d) => (
      <article className={k.card}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <span aria-hidden="true" style={avatar}>{d.name[0]}</span>
          <strong style={{ flex: 1, minWidth: 0, fontSize: 14, alignSelf: "center" }}>{d.name}</strong>
          <span style={{ ...badge, flex: "none", alignSelf: "center" }}><span aria-hidden="true">✓ </span>Đã đóng</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 8, fontSize: 13 }}>
          <span style={{ flex: 1, minWidth: 0, color: "var(--k-muted)" }}>{d.course}</span>
          <span style={{ flex: "none", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{money.format(d.paid)} ₫</span>
        </div>
      </article>
    )} />
  );
}
```

Nguồn: [Vercel Web Interface Guidelines (commit 434b7f9)](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/AGENTS.md) · [W3C Internationalization — Text size in translation](https://www.w3.org/International/articles/article-text-size)
