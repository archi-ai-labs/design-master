<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# managed-list-tools — Danh sách quản lý phải tìm, lọc, sắp xếp được
Bộ lọc · Mẫu giải pháp UX (pattern) · bắt buộc

> Mọi danh sách để quản lý (thành viên, đơn, đăng ký, tài liệu…) có đủ ba thứ ngay từ bản đầu: ô tìm không cần dấu, bộ lọc theo tình trạng, và sắp xếp. Việc cần xử lý xếp lên đầu. Không đợi dữ liệu nhiều mới thêm.

Người dùng: “Chư có filter hay search hay sort cho giao diện thành viên đây là thiếu sót cực lớn của thiết kế cần khắc phục trong luật”

- **Liên quan:** `compact-filter-bar`, `sort-state-visible`, `url-keeps-state`, `analytics-order`


- **Nằm trong quy tắc gộp:** `list-tools`

## Quy tắc
- **Tìm:** một ô tìm trên mọi trường người dùng hay nhớ (tên, email, số điện thoại, ghi chú). Gõ không dấu vẫn ra, khớp từ đầu mỗi từ.
- **Lọc:** ít nhất một bộ lọc theo tình trạng, vì đó là câu hỏi hằng ngày ("ai sắp hết hạn?"). Cách trình bày theo `compact-filter-bar`.
- **Sắp xếp:** mặc định đưa việc cần xử lý lên đầu; thêm tên và ngày. Cách trình bày theo `sort-state-visible`.
- **Không có kết quả** thì nói rõ và có nút xem lại tất cả. Luôn hiện số kết quả trên tổng số.
- Dựng ba thứ này một lần thành phần dùng chung, mọi danh sách trong sản phẩm dùng lại.

## Vì sao
Người quản lý mở danh sách để tìm đúng một người hoặc một nhóm cần xử lý, không phải để đọc từ trên xuống. Bản đầu thường chỉ có vài dòng mẫu nên thiếu công cụ không lộ ra; tới khi có dữ liệu thật thì trang không dùng được.

## Sai và đúng
**Sai:** Trang thành viên đổ ra một danh sách theo thứ tự thêm vào. Muốn biết ai sắp hết hạn phải đọc từng dòng.
**Đúng:** Trên danh sách có ô tìm, bộ lọc "Sắp hết hạn 2" và nút sắp xếp. Người sắp hết hạn đã nằm trên cùng.
**Tại sao khác:** Câu hỏi hằng ngày trả lời bằng một lần bấm, dù danh sách có 10 hay 1.000 dòng.

## Ngoại lệ
- Danh sách chắc chắn không quá 5 dòng: ẩn thanh công cụ, tự hiện khi dài hơn.
- Danh sách có thứ tự cố định mang ý nghĩa (các bước, các tuần của lộ trình): không cần sắp xếp, vẫn cần tìm khi dài.

## Cách kiểm
- Mở từng trang danh sách trong khu quản trị: đếm đủ ô tìm, bộ lọc tình trạng, sắp xếp.
- Gõ tên không dấu ("ha") ra đúng người ("Hà"), không ra người khác ("Thanh").
- Lọc tới khi trống: có câu nói rõ và nút xem tất cả.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState } from "react";
import { k } from "../demo-kit";

type Status = "active" | "expiring" | "expired";
const LABEL: Record<Status, string> = { active: "Còn hạn", expiring: "Sắp hết hạn", expired: "Đã hết hạn" };
const URGENCY: Status[] = ["expiring", "expired", "active"];
const MEMBERS: { name: string; status: Status }[] = [
  { name: "Nguyễn Thu Hà", status: "active" },
  { name: "Trần Quốc Bảo", status: "expiring" },
  { name: "Lê Minh Châu", status: "active" },
  { name: "Phạm Lan Anh", status: "expired" },
  { name: "Bùi Thanh Tùng", status: "expiring" },
  { name: "Võ Gia Hân", status: "active" },
];
const fold = (s: string) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/\p{M}/gu, "");

function Rows({ items }: { items: typeof MEMBERS }) {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      {items.map((m) => (
        <div key={m.name} style={{ display: "flex", gap: 8, fontSize: 13, padding: "3px 0" }}>
          <span style={{ flex: 1 }}>{m.name}</span>
          <span className={k.muted} style={{ margin: 0 }}>{LABEL[m.status]}</span>
        </div>
      ))}
    </div>
  );
}

/** Sai: đổ ra theo thứ tự thêm vào, không tìm, không lọc, không sắp xếp. */
export function Wrong() {
  return (
    <div style={{ padding: 14 }}>
      <Rows items={MEMBERS} />
    </div>
  );
}

/** Đúng: tìm không dấu + lọc theo tình trạng có số lượng + sắp xếp; việc cần xử lý lên đầu. */
export function Right() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [byName, setByName] = useState(false);
  const shown = MEMBERS.filter((m) => (!status || m.status === status) && fold(m.name).split(" ").some((w) => w.startsWith(fold(query.trim())))).sort((a, b) =>
    byName ? a.name.localeCompare(b.name, "vi") : URGENCY.indexOf(a.status) - URGENCY.indexOf(b.status),
  );
  const chip = (on: boolean) => ({ borderColor: on ? "var(--k-fg)" : undefined, fontWeight: on ? 700 : 400 });
  return (
    <div style={{ padding: 14, display: "grid", gap: 8 }}>
      <input className={k.input} type="search" name="search" aria-label="Tìm thành viên" placeholder="VD: ha" style={{ fontSize: 16 }} value={query} onChange={(e) => setQuery(e.target.value)} />
      <div role="group" aria-label="Tình trạng" style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        <button type="button" className={k.chip} data-value="all" aria-pressed={!status} style={chip(!status)} onClick={() => setStatus(null)}>Tất cả</button>
        {URGENCY.slice(0, 2).map((s) => (
          <button key={s} type="button" className={k.chip} data-value={s} aria-pressed={status === s} style={chip(status === s)} onClick={() => setStatus(s)}>
            {LABEL[s]} {MEMBERS.filter((m) => m.status === s).length}
          </button>
        ))}
        <button type="button" className={k.chip} data-value="name" aria-pressed={byName} style={chip(byName)} onClick={() => setByName((v) => !v)}>Tên A–Z</button>
      </div>
      <p className={k.muted} style={{ margin: 0 }} aria-live="polite">{shown.length} trong {MEMBERS.length} thành viên</p>
      <Rows items={shown} />
    </div>
  );
}
```

Nguồn: [Nielsen Norman Group — Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/)
