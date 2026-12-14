<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# numbers-right-aligned — Số trong bảng canh phải, chữ số đều
Bảng & số liệu · Hướng dẫn sử dụng (usage guideline) · nên

> Cột số trong bảng canh phải, tiêu đề cột canh theo số, và dùng chữ số đều (font-variant-numeric: tabular-nums) để hàng đơn vị, hàng nghìn thẳng cột.

- **Liên quan:** `vi-number-date-format`, `sticky-table-header`, `sort-state-visible`, `equal-height-cards`, `number-ticker`


- **Nằm trong quy tắc gộp:** `readable-tables`

## Quy tắc
- Cột chứa số để so sánh (tiền, số lượng, phần trăm) **canh phải** trong ô.
- Tiêu đề của cột số cũng canh phải, để nhãn đứng ngay trên con số.
- Ô số dùng `font-variant-numeric: tabular-nums`: mọi chữ số rộng bằng nhau.
- Cùng một cột giữ cùng số chữ số thập phân và cùng đơn vị; đơn vị ghi ở tiêu đề cột ("Số tiền (₫)") thay vì lặp ở từng ô.
- Cột chữ (tên, kênh, trạng thái) vẫn canh trái.

## Vì sao
Canh phải đặt hàng đơn vị của mọi số thẳng một cột, nên mắt so độ lớn ngay bằng độ dài số mà không phải đọc từng chữ số. Canh trái làm số lớn và số nhỏ bắt đầu cùng một chỗ, 12.000.000 và 1.100.000 trông gần như nhau. Chữ số tỉ lệ (số 1 hẹp hơn số 8) làm các hàng nghìn lệch nhau dù đã canh phải.

## Sai và đúng
**Sai:** Bảng hoá đơn có cột "Số tiền" canh trái như cột chữ, kèm "₫" ở từng ô, chữ số tỉ lệ. Số tiền lớn nhất và nhỏ nhất bắt đầu cùng một mép.
**Đúng:** Cùng bảng, cột "Số tiền (₫)" canh phải cả tiêu đề lẫn ô, chữ số đều. Dấu chấm hàng nghìn xếp thành cột dọc.
**Tại sao khác:** Độ dài con số thành một thanh đo: liếc qua là thấy hoá đơn nào lớn gấp mấy lần, không cần đọc từng số.

## Ngoại lệ
- Số không dùng để so sánh độ lớn (mã hoá đơn, số điện thoại, mã bưu chính) là định danh: canh trái như chữ.
- Bảng chỉ có một cột số ngắn, ít hàng, đặt cạnh nhãn: canh nào cũng được, miễn nhất quán trong sản phẩm.

## Cách kiểm
- Mở bảng có cột tiền hoặc số lượng: các dấu phân cách hàng nghìn nằm thẳng một đường dọc.
- Tiêu đề cột số canh phải, đứng ngay trên các con số.
- Kiểm tra CSS của ô số có `tabular-nums` (hoặc font chỉ có chữ số đều).
- Cột mã, số điện thoại vẫn canh trái.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties, ReactNode } from "react";
import { k } from "../demo-kit";

/** Số tròn, rõ là ví dụ */
const ROWS = [
  { code: "HĐ-01", client: "Bee Center", amount: "12.000.000" },
  { code: "HĐ-02", client: "Lớp Sao Mai", amount: "1.100.000" },
  { code: "HĐ-03", client: "Nhà sách Phương Nam", amount: "800.000" },
  { code: "HĐ-04", client: "Cà phê Gác Nhỏ", amount: "50.000" },
];

const table: CSSProperties = { width: "100%", borderCollapse: "collapse", fontSize: 13 };
const th: CSSProperties = { padding: "7px 8px", fontSize: 12, fontWeight: 600, color: "var(--k-muted)", borderBottom: "1px solid var(--k-line)", textAlign: "left" };
const td: CSSProperties = { padding: "7px 8px", borderBottom: "1px solid var(--k-line)" };

function Frame({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 14 }}>
      <div className={k.card} style={{ padding: "8px 6px" }}>
        <strong style={{ fontSize: 14, padding: "0 8px" }}>Hoá đơn tháng 12</strong>
        {children}
      </div>
    </div>
  );
}

/** Sai: cột tiền canh trái như cột chữ, chữ số tỉ lệ, "₫" lặp ở từng ô. */
export function Wrong() {
  return (
    <Frame>
      <table style={table}>
        <thead>
          <tr><th scope="col" style={th}>Mã</th><th scope="col" style={th}>Khách hàng</th><th scope="col" style={th}>Số tiền</th></tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.code}>
              <td style={td}>{r.code}</td>
              <td style={td}>{r.client}</td>
              <td style={{ ...td, fontVariantNumeric: "proportional-nums" }}>{r.amount} ₫</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

/** Đúng: cột số canh phải (cả tiêu đề), tabular-nums, đơn vị ở tiêu đề. Mã vẫn canh trái vì là định danh. */
export function Right() {
  const num: CSSProperties = { textAlign: "right", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
  return (
    <Frame>
      <table style={table}>
        <thead>
          <tr><th scope="col" style={th}>Mã</th><th scope="col" style={th}>Khách hàng</th><th scope="col" style={{ ...th, ...num }}>Số tiền (₫)</th></tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.code}>
              <td style={td}>{r.code}</td>
              <td style={td}>{r.client}</td>
              <td style={{ ...td, ...num }}>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}
```

Nguồn: [GOV.UK Design System — Table: numbers in a table](https://design-system.service.gov.uk/components/table/) · [MDN — font-variant-numeric (tabular-nums)](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)
