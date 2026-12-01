import type { CSSProperties, ReactNode } from "react";
import { k } from "../demos/_kit";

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
