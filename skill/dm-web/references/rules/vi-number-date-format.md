<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# vi-number-date-format — Số, ngày, giờ, tiền theo kiểu Việt Nam
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Giao diện tiếng Việt viết số 1.234.567 (chấm ngăn nghìn, phẩy thập phân), ngày dd/mm/yyyy, giờ 24h 19:30, tiền "2.450.000 ₫" (₫ sau số). Định dạng bằng Intl với locale vi-VN, không tự ghép chuỗi.

- **Liên quan:** `one-ui-language`, `numbers-right-aligned`, `example-placeholder`, `right-input-type`, `number-ticker`


- **Nằm trong quy tắc gộp:** `local-formats`

## Quy tắc
- **Số:** dấu chấm ngăn nghìn, dấu phẩy thập phân: `1.234.567`, `12,5`.
- **Phần trăm:** `12,5%`, không có khoảng trắng trước `%`.
- **Tiền:** `2.450.000 ₫`, ký hiệu ₫ đứng **sau** số, cách một khoảng trắng không ngắt dòng. Không dùng "VND 2450000" hay "$".
- **Ngày:** `05/12/2026` (ngày/tháng/năm, ngày và tháng đủ 2 chữ số, năm đủ 4 chữ số).
- **Giờ:** 24 giờ, `09:05`, `19:30`. Không dùng AM/PM. Có cả ngày và giờ thì ngày trước: `05/12/2026 19:30`.
- **Cách làm:** dùng `Intl.NumberFormat("vi-VN")` và `Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })`, giờ thì `{ hour: "2-digit", minute: "2-digit" }`. Không ghép chuỗi bằng tay, không dùng `toLocaleString()` không truyền locale.
- Không dùng `dateStyle: "short"`: với vi-VN nó cho `5/12/26`, năm 2 chữ số và giờ đứng trước ngày.

## Vì sao
Viết số theo kiểu Mỹ, người Việt đọc "2,450" là hai phẩy bốn năm, sai gấp nghìn lần. MDN cho thấy mỗi locale có dấu ngăn nghìn, dấu thập phân và thứ tự ngày tháng riêng (Mỹ tháng/ngày/năm, Anh ngày/tháng/năm), và `Intl` lo phần đó khi được truyền locale. Chạy `Intl` với `vi-VN` cho ra đúng các mẫu ở trên.

## Sai và đúng
**Sai:** Danh sách hoá đơn tháng 12 hiện "2,450,000 VND", hạn "12/05/2026 7:30 PM", dòng tổng "Đã thu 12.5%". Không rõ hạn là 12 tháng 5 hay 5 tháng 12.
**Đúng:** Cùng danh sách: "2.450.000 ₫", hạn "05/12/2026 19:30", "Đã thu 12,5%". Tất cả do `Intl` với `vi-VN` định dạng.
**Tại sao khác:** Người dùng đọc số và ngày đúng theo thói quen, không phải đoán dấu nào là thập phân, ngày nào là tháng.

## Ngoại lệ
- Giá trị máy đọc (thuộc tính `value` của input, URL, file xuất CSV cho hệ thống khác): giữ dạng máy (`2450000`, `2026-12-05`). Chỉ phần hiển thị theo vi-VN.
- Dự án có người dùng quốc tế: định dạng theo locale của người dùng, cũng bằng `Intl`.
- Số liệu rất lớn trên thẻ tóm tắt có thể rút gọn ("2,4 tỷ ₫"), vẫn dùng phẩy thập phân.

## Cách kiểm
- Tìm `toLocaleString()`, `toFixed(`, `.toString()` dùng để hiện số, và chuỗi ghép tay `+ " VND"`, `"$"`.
- Mở trang có tiền, ngày, giờ: dấu chấm ngăn nghìn, ₫ sau số, ngày dd/mm/yyyy, giờ 24h.
- Đổi ngôn ngữ trình duyệt sang tiếng Anh: số và ngày trong giao diện tiếng Việt vẫn giữ kiểu Việt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const invoices = [
  { title: "Hoá đơn #1042", amount: 2450000, due: new Date(2026, 11, 5, 19, 30) },
  { title: "Hoá đơn #1043", amount: 980000, due: new Date(2026, 11, 12, 9, 0) },
  { title: "Hoá đơn #1044", amount: 12300000, due: new Date(2026, 11, 20, 17, 45) },
];
const total = invoices.reduce((s, x) => s + x.amount, 0);
const paid = 0.125;

type Fmt = { money: (n: number) => string; when: (d: Date) => string; pct: (n: number) => string };

/** Sai: định dạng kiểu Mỹ — phẩy ngăn nghìn, "VND" ghép tay, tháng/ngày/năm, AM/PM, chấm thập phân. */
const us: Fmt = {
  money: (n) => `${new Intl.NumberFormat("en-US").format(n)} VND`,
  when: (d) => new Intl.DateTimeFormat("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit" }).format(d).replace(",", ""),
  pct: (n) => new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 }).format(n),
};

/** Đúng: Intl với vi-VN — 2.450.000 ₫, 05/12/2026 19:30, 12,5%. */
const vnMoney = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const vnDate = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
const vnTime = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const vnPct = new Intl.NumberFormat("vi-VN", { style: "percent", maximumFractionDigits: 1 });
const vn: Fmt = {
  money: (n) => vnMoney.format(n),
  when: (d) => `${vnDate.format(d)} ${vnTime.format(d)}`,
  pct: (n) => vnPct.format(n),
};

function Invoices({ f }: { f: Fmt }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 14 }}>Hoá đơn tháng 12</strong>
      <ul className={k.list}>
        {invoices.map((x) => (
          <li key={x.title} className={k.card} style={{ padding: "7px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ display: "grid" }}>
              <span>{x.title}</span>
              <span style={{ fontSize: 12, color: "var(--k-muted)" }}>Hạn {f.when(x.due)}</span>
            </span>
            <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{f.money(x.amount)}</span>
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
        <span>Đã thu {f.pct(paid)}</span><span>Tổng {f.money(total)}</span>
      </p>
    </div>
  );
}

export function Wrong() {
  return <Invoices f={us} />;
}

export function Right() {
  return <Invoices f={vn} />;
}
```

Nguồn: [MDN — Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) · [MDN — Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
