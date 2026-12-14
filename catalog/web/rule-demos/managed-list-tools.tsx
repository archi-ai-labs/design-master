import { useState } from "react";
import { k } from "../demos/_kit";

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
