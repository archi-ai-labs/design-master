<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sort-state-visible — Cột đang sắp xếp có mũi tên chỉ chiều
Bảng & số liệu · Mẫu giải pháp UX (pattern) · nên

> Cột đang sắp xếp hiện mũi tên chỉ chiều (▲ tăng, ▼ giảm) ngay trong tiêu đề, và báo cho trình đọc màn hình bằng aria-sort trên đúng một th. Tiêu đề sắp xếp được là một button.

- **Liên quan:** `sticky-table-header`, `numbers-right-aligned`, `selected-is-neutral`, `recognizable-icons`, `keyboard-reachable`


- **Nằm trong quy tắc gộp:** `readable-tables`

## Quy tắc
- Tiêu đề của cột sắp xếp được bọc chữ trong `<button>`, nút phủ cả ô, để bấm và Tab tới được.
- Cột đang sắp xếp có **mũi tên chỉ chiều** cạnh nhãn: ▲ tăng dần, ▼ giảm dần. Mũi tên `aria-hidden="true"`, không thành một phần tên nút.
- `aria-sort="ascending"` hoặc `"descending"` đặt trên **đúng một** `th`: cột đang sắp xếp. Đổi cột thì gỡ khỏi cột cũ.
- Cột sắp xếp được nhưng chưa chọn có dấu khác hình hẳn (vd. ↕ mờ), không chỉ khác màu hay cỡ. Cột không sắp xếp được thì không có dấu.
- Nhấn cột đang sắp xếp bằng màu trung tính (chữ đậm hơn), không tô màu accent (xem `selected-is-neutral`).

## Vì sao
Không có mũi tên thì người dùng không biết bảng đang xếp theo gì, và đọc nhầm "mới nhất ở trên" thành "cũ nhất ở trên". Mẫu bảng sắp xếp của WAI-ARIA dùng ký tự ▲ ▼ vì chúng vẫn hiện khi bật chế độ tương phản cao, và dùng `aria-sort` để trình đọc màn hình đọc được chiều sắp xếp. Bấm tiêu đề mà không có gì đổi ở tiêu đề thì người dùng không chắc lần bấm đã có tác dụng.

## Sai và đúng
**Sai:** Bảng lịch đăng: bấm tiêu đề thì thứ tự hàng đổi, nhưng hai tiêu đề trông y như nhau. Không có dấu nào cho biết cột nào đang xếp, tăng hay giảm.
**Đúng:** Cùng bảng. Cột đang xếp có ▲ hoặc ▼ và chữ đậm hơn; cột còn lại có ↕ mờ. `th` đang xếp mang `aria-sort`, nhãn là nút bấm được bằng bàn phím.
**Tại sao khác:** Nhìn tiêu đề là biết thứ tự hàng, không phải đoán từ dữ liệu. Trình đọc màn hình đọc "Ngày, giảm dần" thay vì chỉ "Ngày".

## Ngoại lệ
- Danh sách có thứ tự cố định do người dùng kéo thả: không sắp xếp theo cột, không cần mũi tên.
- Sắp xếp chọn từ một dropdown ngoài bảng (vd. thẻ, không phải bảng): ghi chiều ngay trong nhãn dropdown ("Mới nhất trước").

## Cách kiểm
- Mở bảng, bấm một tiêu đề: mũi tên hiện ở đúng cột đó; bấm lại, mũi tên đổi chiều.
- Tab tới tiêu đề và nhấn Enter: bảng sắp xếp như khi bấm chuột.
- Kiểm tra DOM: chỉ một `th` có `aria-sort`, giá trị khớp với mũi tên.
- Bật chế độ tương phản cao: mũi tên vẫn nhìn thấy.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type CSSProperties, type ReactNode } from "react";
import { k } from "../demo-kit";

type Col = "date" | "title";
type Dir = "ascending" | "descending";
const ROWS = [
  { date: "01/12", key: 1, title: "Ra mắt khoá IELTS" },
  { date: "05/12", key: 5, title: "Lịch khai giảng" },
  { date: "09/12", key: 9, title: "Thử thách 7 ngày" },
  { date: "12/12", key: 12, title: "Ưu đãi cuối năm" },
  { date: "16/12", key: 16, title: "Hỏi đáp giáo viên" },
];
const COLS: { id: Col; label: string }[] = [{ id: "date", label: "Ngày" }, { id: "title", label: "Bài đăng" }];

function useSort() {
  const [sort, setSort] = useState<{ col: Col; dir: Dir }>({ col: "date", dir: "ascending" });
  const toggle = (col: Col) => setSort((s) => (s.col === col ? { col, dir: s.dir === "ascending" ? "descending" : "ascending" } : { col, dir: "ascending" }));
  const rows = [...ROWS].sort((a, b) => {
    const r = sort.col === "date" ? a.key - b.key : a.title.localeCompare(b.title, "vi");
    return sort.dir === "ascending" ? r : -r;
  });
  return { sort, toggle, rows };
}

const cell: CSSProperties = { padding: "7px 10px", borderBottom: "1px solid var(--k-line)", textAlign: "left" };
const headBtn: CSSProperties = { border: 0, background: "none", font: "inherit", color: "inherit", fontSize: 12, boxSizing: "border-box", width: "100%", padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 };

function Shell({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: 14 }}>
      <div className={k.card} style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>{children}</table>
      </div>
    </div>
  );
}

function Body({ rows }: { rows: typeof ROWS }) {
  return (
    <tbody>
      {rows.map((r) => (
        <tr key={r.key}><td style={{ ...cell, width: 70 }}>{r.date}</td><td style={cell}>{r.title}</td></tr>
      ))}
    </tbody>
  );
}

/** Sai: bấm được, bảng có đổi thứ tự, nhưng tiêu đề không cho biết cột nào đang xếp và theo chiều nào. */
export function Wrong() {
  const { toggle, rows } = useSort();
  return (
    <Shell>
      <thead>
        <tr>
          {COLS.map((c) => (
            <th key={c.id} scope="col" style={{ padding: 0, borderBottom: "1px solid var(--k-line)", color: "var(--k-muted)", fontWeight: 600 }}>
              <button type="button" style={headBtn} onClick={() => toggle(c.id)}>{c.label}</button>
            </th>
          ))}
        </tr>
      </thead>
      <Body rows={rows} />
    </Shell>
  );
}

/** Đúng: aria-sort trên đúng một th, mũi tên ▲/▼ (aria-hidden), cột chưa chọn có ↕ mờ, nhấn trung tính. */
export function Right() {
  const { sort, toggle, rows } = useSort();
  return (
    <Shell>
      <thead>
        <tr>
          {COLS.map((c) => {
            const on = sort.col === c.id;
            return (
              <th key={c.id} scope="col" aria-sort={on ? sort.dir : undefined}
                style={{ padding: 0, borderBottom: "1px solid var(--k-line)", background: on ? "var(--k-soft)" : undefined, color: on ? "var(--k-fg)" : "var(--k-muted)", fontWeight: on ? 700 : 600 }}>
                <button type="button" style={headBtn} onClick={() => toggle(c.id)}>
                  {c.label}
                  <span aria-hidden="true" style={{ fontSize: 12, color: on ? "var(--k-fg)" : "var(--k-muted)" }}>{on ? (sort.dir === "ascending" ? "▲" : "▼") : "↕"}</span>
                </button>
              </th>
            );
          })}
        </tr>
      </thead>
      <Body rows={rows} />
    </Shell>
  );
}
```

Nguồn: [WAI-ARIA APG — Sortable Table Example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
