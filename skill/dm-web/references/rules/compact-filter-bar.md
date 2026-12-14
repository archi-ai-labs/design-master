<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# compact-filter-bar — Một thanh lọc gọn, không phải các hàng pill
Bộ lọc · Mẫu giải pháp UX (pattern) · bắt buộc

> Bộ lọc gom vào một thanh: mỗi bộ lọc là dropdown có nhãn + icon riêng, lựa chọn kèm số lượng. Bộ lọc đang bật hiện thành chip gỡ được, kèm "Xoá bộ lọc". Không đổ mọi lựa chọn thành các hàng pill giống nhau.

- **Liên quan:** `custom-dropdown`, `selected-is-neutral`, `recognizable-icons`, `filter-layout-shift`


- **Nằm trong quy tắc gộp:** `list-tools`

## Quy tắc
- **Một thanh lọc** trên đầu danh sách. Mỗi bộ lọc (Trạng thái, Kênh, Chiến dịch…) là một **dropdown tự vẽ** gồm icon riêng + nhãn, theo `custom-dropdown` (combobox + listbox, đủ bàn phím).
- Mỗi lựa chọn trong dropdown hiện **số lượng** canh phải, tính theo các bộ lọc khác đang bật, để người dùng biết chọn xong còn bao nhiêu mục.
- Bộ lọc đang bật hiện thành **chip** dưới thanh ("Kênh: TikTok ✕"). Bấm chip là gỡ bộ lọc đó. Có nút **"Xoá bộ lọc"** khi có ít nhất một bộ lọc bật.
- Các loại bộ lọc **phân biệt được bằng mắt**: mỗi loại một icon, chip mang tên loại hoặc icon loại.
- Dropdown đang có giá trị nhấn trung tính (viền đậm), không dùng màu nhấn chói (xem `selected-is-neutral`).
- Luôn hiện số kết quả ("4 bài").

## Vì sao
Ba hàng pill giống hệt nhau chiếm nửa màn hình trước khi tới dữ liệu, và mắt không phân biệt được hàng nào là trạng thái, hàng nào là kênh. Số lựa chọn càng nhiều thì hàng pill càng tràn. Một thanh dropdown giữ chỗ cố định, icon cho biết loại bộ lọc, số lượng cho biết kết quả trước khi chọn. Chip cho thấy ngay đang lọc gì và gỡ được bằng một lần bấm.

## Sai và đúng
**Sai:** Ba hàng pill "Tất cả · Nháp · Chờ duyệt · Đã đăng", "Tất cả · Facebook · TikTok · YouTube", "Tất cả · Khoá IELTS · Black Friday". Mọi pill cùng kiểu, không icon, không số lượng; muốn bỏ lọc phải tìm lại pill "Tất cả" ở đúng hàng.
**Đúng:** Một hàng ba dropdown có icon: Trạng thái, Kênh, Chiến dịch. Mở Trạng thái thấy "Chờ duyệt 2" với số canh phải. Bộ lọc đang bật thành chip "Kênh: TikTok ✕", "Trạng thái: Chờ duyệt ✕", cạnh nút "Xoá bộ lọc".
**Tại sao khác:** Thanh lọc chỉ chiếm một hàng, dữ liệu lên cao hơn. Đang lọc gì đọc được ở một chỗ (các chip), gỡ bằng một lần bấm, và số lượng cho biết trước kết quả.

## Ngoại lệ
- Chỉ một bộ lọc với 2–4 lựa chọn ngắn, dùng liên tục (ví dụ Tất cả / Của tôi): có thể dùng segmented control thay dropdown.
- Bộ lọc nhiều giá trị (chọn nhiều kênh cùng lúc): listbox `aria-multiselectable="true"`, mỗi giá trị đã chọn là một chip riêng.

## Cách kiểm
- Đếm số hàng dành cho bộ lọc: một hàng dropdown, cộng một hàng chip khi có bộ lọc bật.
- Mỗi dropdown có icon và nhãn khác nhau; mỗi lựa chọn có số lượng.
- Bật hai bộ lọc: thấy hai chip và "Xoá bộ lọc". Bấm một chip chỉ gỡ bộ lọc đó; bấm "Xoá bộ lọc" gỡ hết.
- Bàn phím: Tab tới dropdown, ↓ mở, ↑↓ chọn, Enter áp dụng, Esc đóng; Tab tới chip, Enter gỡ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { k } from "../demo-kit";

type Key = "status" | "channel" | "campaign";
type Post = { title: string } & Record<Key, string>;
const POSTS: Post[] = [
  { title: "Ra mắt khoá IELTS", channel: "TikTok", status: "Chờ duyệt", campaign: "Khoá IELTS" },
  { title: "Mẹo nghe IELTS 7.0", channel: "TikTok", status: "Đã đăng", campaign: "Khoá IELTS" },
  { title: "Giảm 30% Black Friday", channel: "Facebook", status: "Chờ duyệt", campaign: "Black Friday" },
  { title: "Video hậu trường", channel: "YouTube", status: "Nháp", campaign: "Khoá IELTS" },
  { title: "Đếm ngược Black Friday", channel: "TikTok", status: "Nháp", campaign: "Black Friday" },
  { title: "Học viên chia sẻ", channel: "Facebook", status: "Đã đăng", campaign: "Khoá IELTS" },
  { title: "Combo quà tặng", channel: "TikTok", status: "Chờ duyệt", campaign: "Black Friday" },
];
const GROUPS: { key: Key; label: string; values: string[]; icon: ReactNode }[] = [
  { key: "status", label: "Trạng thái", values: ["Nháp", "Chờ duyệt", "Đã đăng"], icon: <Svg d="M8 2a6 6 0 100 12A6 6 0 008 2zm0 0v12" /> },
  { key: "channel", label: "Kênh", values: ["Facebook", "TikTok", "YouTube"], icon: <Svg d="M3 6.5v3h2l4 3v-9l-4 3zM11.5 5.5a3.5 3.5 0 010 5" /> },
  { key: "campaign", label: "Chiến dịch", values: ["Khoá IELTS", "Black Friday"], icon: <Svg d="M4 14V2.5M4 3h8l-1.8 2.8L12 8.5H4" /> },
];
const MARK: Record<string, { c: string; m: string }> = { Facebook: { c: "#1877f2", m: "f" }, TikTok: { c: "#111", m: "♪" }, YouTube: { c: "#ff0033", m: "▶" } };
/** Chữ hiển thị → giá trị gửi đi / data-value: mã tiếng Anh, không bỏ dấu tiếng Việt ("Chờ duyệt" → "pending-review") */
const VALUE: Record<string, string> = { "Nháp": "draft", "Chờ duyệt": "pending-review", "Đã đăng": "published", "Khoá IELTS": "ielts-course", "Black Friday": "black-friday" };
const slug = (s: string) => VALUE[s] ?? s.toLowerCase().replace(/\s+/g, "-");

type Filters = Partial<Record<Key, string>>;
const match = (p: Post, f: Filters) => (Object.keys(f) as Key[]).every((key) => !f[key] || p[key] === f[key]);

function useFilters() {
  const [f, setF] = useState<Filters>({ channel: "TikTok" });
  const set = (key: Key, v?: string) => setF((s) => { const n = { ...s }; if (v) n[key] = v; else delete n[key]; return n; });
  return { f, set, clear: () => setF({}), shown: POSTS.filter((p) => match(p, f)) };
}

function Results({ shown }: { shown: Post[] }) {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <p className={k.muted} style={{ margin: 0 }} aria-live="polite">{shown.length} bài</p>
      {shown.slice(0, 3).map((p) => (
        <div key={p.title} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
          <Mark ch={p.channel} /> <span style={{ flex: 1 }}>{p.title}</span> <span className={k.muted} style={{ margin: 0 }}>{p.status}</span>
        </div>
      ))}
    </div>
  );
}

/** Sai: ba hàng pill giống hệt nhau — không icon, không số lượng, không chỗ nào gom "đang lọc gì". */
export function Wrong() {
  const { f, set, shown } = useFilters();
  return (
    <div style={{ padding: 14, display: "grid", gap: 8 }}>
      {GROUPS.map((g) => (
        <div key={g.key} role="group" aria-label={g.label} style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {["Tất cả", ...g.values].map((v) => {
            const on = v === "Tất cả" ? !f[g.key] : f[g.key] === v;
            return (
              <button key={v} type="button" className={k.chip} aria-pressed={on} data-value={slug(v)} onClick={() => set(g.key, v === "Tất cả" ? undefined : v)}
                style={on ? { background: "var(--k-fg)", color: "#fff", borderColor: "var(--k-fg)" } : undefined}>{v}</button>
            );
          })}
        </div>
      ))}
      <Results shown={shown} />
    </div>
  );
}

/** Đúng: một thanh dropdown có icon + số lượng; bộ lọc đang bật thành chip gỡ được + "Xoá bộ lọc". */
export function Right() {
  const { f, set, clear, shown } = useFilters();
  const active = GROUPS.filter((g) => f[g.key]);
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, position: "relative" }}>
      <div role="group" aria-label="Bộ lọc" style={{ display: "flex", gap: 6 }}>
        {GROUPS.map((g, gi) => (
          <FilterSelect key={g.key} label={g.label} icon={g.icon} value={f[g.key]} alignEnd={gi === GROUPS.length - 1}
            options={[{ v: undefined, label: "Tất cả" }, ...g.values.map((v) => ({ v, label: v }))].map((o) => ({ ...o, count: POSTS.filter((p) => match(p, { ...f, [g.key]: o.v })).length }))}
            onChange={(v) => set(g.key, v)} />
        ))}
      </div>
      {active.length > 0 && (
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
          {active.map((g) => (
            <button key={g.key} type="button" className={k.chip} aria-label={`Gỡ bộ lọc ${g.label}: ${f[g.key]}`} onClick={() => set(g.key)}
              style={{ background: "var(--k-soft)", borderColor: "var(--k-fg)" }}>
              <span aria-hidden="true" style={{ display: "inline-flex" }}>{g.icon}</span> {f[g.key]} <span aria-hidden="true">✕</span>
            </button>
          ))}
          <button type="button" onClick={clear} style={{ border: 0, background: "none", font: "inherit", fontSize: 12, color: "var(--k-muted)", textDecoration: "underline", cursor: "pointer", padding: "4px 6px" }}>Xoá bộ lọc</button>
        </div>
      )}
      <Results shown={shown} />
    </div>
  );
}

type Opt = { v?: string; label: string; count: number };
/** Dropdown lọc select-only: combobox + listbox, ↑↓ / Home / End / Enter / Space / Esc. (Bản rút gọn của custom-dropdown, bỏ gõ để nhảy.) */
function FilterSelect({ label, icon, value, options, onChange, alignEnd }: { label: string; icon: ReactNode; value?: string; options: Opt[]; onChange: (v?: string) => void; alignEnd?: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const cur = Math.max(0, options.findIndex((o) => o.v === value));
  const [active, setActive] = useState(cur);
  const openAt = (i: number) => { setActive(i); setOpen(true); };
  const choose = (i: number) => { onChange(options[i].v); setOpen(false); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); open ? setActive((a) => Math.min(options.length - 1, a + 1)) : openAt(cur); }
    else if (e.key === "ArrowUp") { e.preventDefault(); open ? setActive((a) => Math.max(0, a - 1)) : openAt(cur); }
    else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(options.length - 1); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") setOpen(false);
  };
  return (
    <div style={{ position: "relative", flex: "1 1 auto" }}>
      <input type="hidden" name={slug(label)} value={value ? slug(value) : ""} />
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-lb`}
        aria-label={`${label}: ${value ?? "Tất cả"}`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
        className={k.input} onClick={() => (open ? setOpen(false) : openAt(cur))} onKeyDown={onKey} onBlur={() => setOpen(false)}
        style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 8px", fontSize: 13, cursor: "pointer", borderColor: value ? "var(--k-fg)" : undefined }}>
        <span aria-hidden="true" style={{ display: "inline-flex" }}>{icon}</span>
        <span style={{ flex: 1, textAlign: "left", whiteSpace: "nowrap" }}>{label}</span>
        <span aria-hidden="true" style={{ fontSize: 11 }}>▾</span>
      </button>
      {open && (
        <ul id={`${id}-lb`} role="listbox" aria-label={label} className={k.panel}
          style={{ position: "absolute", [alignEnd ? "right" : "left"]: 0, top: 36, width: 160, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {options.map((o, i) => (
            <li key={o.label} id={`${id}-o${i}`} role="option" aria-selected={o.v === value} data-value={slug(o.label)}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer", background: i === active ? "var(--k-soft)" : undefined }}>
              {MARK[o.label] && <Mark ch={o.label} />}
              <span style={{ flex: 1 }}>{o.label}</span>
              <span className={k.muted} style={{ margin: 0, fontVariantNumeric: "tabular-nums" }}>{o.count}</span>
              <span aria-hidden="true" style={{ width: 12, textAlign: "right" }}>{o.v === value ? "✓" : ""}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Svg({ d }: { d: string }) {
  return <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
function Mark({ ch }: { ch: string }) {
  const m = MARK[ch];
  return <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 4, background: m.c, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 10, fontWeight: 700, flex: "none" }}>{m.m}</span>;
}
```

Nguồn: [WAI-ARIA APG — Select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/)
