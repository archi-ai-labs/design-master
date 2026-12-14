<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# hide-inapplicable-filters — Bộ lọc không áp dụng thì ẩn, không để cả nhóm mờ
Bộ lọc · Mẫu giải pháp UX (pattern) · nên

> Bộ lọc chỉ có nghĩa với một phạm vi (vd. lọc theo hệ thống chỉ cho hiệu ứng) thì chỉ hiện khi phạm vi đó đang xem. Không giữ cả nhóm bộ lọc mờ trên thanh chỉ để thanh không xê dịch.

- **Liên quan:** `compact-filter-bar`, `settings-apart-from-filters`, `disabled-explains-why`


- **Nằm trong quy tắc gộp:** `list-tools`

## Quy tắc
- Thanh lọc chỉ hiện bộ lọc dùng được với phạm vi đang xem. Đổi phạm vi (tab, loại mục) thì bộ lọc không hợp biến mất; quay lại phạm vi cũ thì nó hiện lại với giá trị cũ.
- Bộ lọc đang có giá trị mà bị ẩn vì đổi phạm vi: giá trị vẫn giữ, chip của nó cũng ẩn theo, và không tính vào số kết quả của phạm vi mới.
- Ở phạm vi "Tất cả", bộ lọc riêng của một loại chỉ lọc loại đó và nói rõ trong nhãn ("Nguồn quy tắc").
- `disabled-explains-why` vẫn áp cho **một** điều khiển tạm thời chưa dùng được vì điều kiện người dùng sửa được ngay (chưa điền đủ form). Quy tắc này áp cho cả nhóm bộ lọc không bao giờ dùng được ở phạm vi hiện tại.

## Vì sao
Một hàng bộ lọc mờ chiếm chỗ mà không làm được gì, lại kéo mắt vì nó khác màu. Người dùng phải đọc để biết vì sao nó mờ, rồi bỏ qua nó mỗi lần nhìn thanh. Bộ lọc nào hiện ra thì phải bấm được: đó là cách người dùng hiểu thanh lọc nói gì về dữ liệu đang xem.

## Sai và đúng
**Sai:** Đang xem "Bài viết", ô "Thời lượng" (chỉ dùng cho Video) vẫn nằm trên thanh, mờ đi; rê chuột mới hiện "Chỉ dùng khi xem Video". Chọn "Dưới 1 phút" ở Video rồi quay lại Bài viết, ô mờ vẫn ghi "Dưới 1 phút", không rõ còn lọc hay không.
**Đúng:** Đang xem "Bài viết", thanh chỉ có "Kênh". Chuyển sang "Video" thì "Thời lượng" hiện ra ngay cạnh "Kênh"; chọn "Dưới 1 phút", qua Bài viết rồi quay lại, ô vẫn giữ "Dưới 1 phút" và số video vẫn là 2.
**Tại sao khác:** Mọi ô trên thanh đều bấm được và đều nói về dữ liệu đang xem. Không còn ô mờ phải đọc rồi bỏ qua, và giá trị không mất khi đổi qua lại.

## Ngoại lệ
- Bộ lọc tạm thời không có lựa chọn nào (vd. chưa có dữ liệu) nhưng vẫn thuộc phạm vi: giữ nó, nói "Chưa có" trong dropdown.
- Hệ thống mà bố cục thanh cố định là yêu cầu (vd. bảng điều khiển trên màn lớn treo tường) thì ghi ngoại lệ vào DESIGN.md.

## Cách kiểm
- Chuyển qua từng phạm vi. Trên thanh có điều khiển nào mờ hoặc bấm không có tác dụng không? Có là sai.
- Đặt giá trị cho một bộ lọc riêng, đổi phạm vi rồi quay lại: giá trị vẫn còn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { k } from "../demo-kit";

type Type = "post" | "video";
type Item = { title: string; type: Type; channel: string; dur?: string };
const ITEMS: Item[] = [
  { title: "Mẹo nghe IELTS 7.0", type: "post", channel: "Facebook" },
  { title: "Lịch khai giảng tháng 12", type: "post", channel: "Facebook" },
  { title: "Giảm 30% Black Friday", type: "post", channel: "TikTok" },
  { title: "Đếm ngược Black Friday", type: "video", channel: "TikTok", dur: "Dưới 1 phút" },
  { title: "Mẹo phát âm 30 giây", type: "video", channel: "TikTok", dur: "Dưới 1 phút" },
  { title: "Học viên chia sẻ", type: "video", channel: "YouTube", dur: "1–5 phút" },
  { title: "Video hậu trường", type: "video", channel: "YouTube", dur: "Trên 5 phút" },
];
const TYPES: { v: Type; label: string; slug: string }[] = [
  { v: "post", label: "Bài viết", slug: "posts" },
  { v: "video", label: "Video", slug: "video" },
];
const CHANNELS = ["Facebook", "TikTok", "YouTube"];
const DURS = ["Dưới 1 phút", "1–5 phút", "Trên 5 phút"];
const MARK: Record<string, { c: string; m: string }> = { Facebook: { c: "#1877f2", m: "f" }, TikTok: { c: "#111", m: "♪" }, YouTube: { c: "#ff0033", m: "▶" } };
const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").replace(/–/g, "-").toLowerCase().replace(/\s+/g, "-");

type Filters = { channel?: string; dur?: string };
/** "Thời lượng" chỉ có nghĩa với Video: ở Bài viết, giá trị của nó vẫn giữ nhưng không lọc. */
const match = (i: Item, type: Type, f: Filters) =>
  i.type === type && (!f.channel || i.channel === f.channel) && (type !== "video" || !f.dur || i.dur === f.dur);

/** Cùng một màn; `hideInapplicable` là điểm duy nhất khác giữa Sai và Đúng. */
function Library({ hideInapplicable }: { hideInapplicable: boolean }) {
  const [type, setType] = useState<Type>("post");
  const [f, setF] = useState<Filters>({});
  const set = (key: keyof Filters, v?: string) => setF((s) => ({ ...s, [key]: v }));
  const shown = ITEMS.filter((i) => match(i, type, f));
  const count = (g: Filters) => ITEMS.filter((i) => match(i, type, g)).length;
  const isVideo = type === "video";

  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div role="group" aria-label="Loại nội dung" style={{ display: "inline-flex", padding: 2, gap: 2, borderRadius: 8, background: "var(--k-line)" }}>
          {TYPES.map((t) => {
            const on = t.v === type;
            return (
              <button key={t.v} type="button" aria-pressed={on} data-type={t.slug} onClick={() => setType(t.v)}
                style={{ border: 0, borderRadius: 6, padding: "5px 12px", font: "inherit", fontSize: 13, cursor: "pointer", color: on ? "var(--k-fg)" : "var(--k-muted)",
                  fontWeight: on ? 600 : 500, background: on ? "var(--k-bg)" : "transparent", boxShadow: on ? "0 1px 2px rgb(16 24 40 / .12)" : "none" }}>
                {t.label}
              </button>
            );
          })}
        </div>
        <p className={k.muted} style={{ margin: 0 }} aria-live="polite">{shown.length} {isVideo ? "video" : "bài viết"}</p>
      </div>

      <div role="group" aria-label="Bộ lọc" style={{ display: "flex", gap: 6 }}>
        <FilterSelect label="Kênh" filter="channel" icon={<Svg d="M3 6.5v3h2l4 3v-9l-4 3zM11.5 5.5a3.5 3.5 0 010 5" />} value={f.channel}
          options={[undefined, ...CHANNELS].map((v) => ({ v, label: v ?? "Tất cả", count: count({ ...f, channel: v }) }))}
          onChange={(v) => set("channel", v)} />
        {(isVideo || !hideInapplicable) && (
          <FilterSelect label="Thời lượng" filter="duration" alignEnd icon={<Svg d="M8 2.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM8 5v3l2 1.5" />} value={f.dur}
            locked={isVideo ? undefined : "Chỉ dùng khi xem Video"}
            options={[undefined, ...DURS].map((v) => ({ v, label: v ?? "Tất cả", count: count({ ...f, dur: v }) }))}
            onChange={(v) => set("dur", v)} />
        )}
      </div>

      <ul className={k.list} style={{ gap: 4 }}>
        {shown.slice(0, 3).map((i) => (
          <li key={i.title} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <Mark ch={i.channel} />
            <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{i.title}</span>
            {i.dur && <span className={k.muted} style={{ margin: 0 }}>{i.dur}</span>}
          </li>
        ))}
        {shown.length > 3 && <li className={k.muted} style={{ margin: 0 }}>và {shown.length - 3} mục nữa</li>}
      </ul>
    </div>
  );
}

/** Sai: đang xem "Bài viết", ô "Thời lượng" (chỉ cho Video) vẫn nằm trên thanh, mờ đi; rê chuột mới biết vì sao. Giá trị đã chọn vẫn hiện, mờ. */
export function Wrong() {
  return <Library hideInapplicable={false} />;
}

/** Đúng: ở "Bài viết" ô "Thời lượng" biến mất; chuyển sang "Video" nó hiện lại đúng chỗ, giữ giá trị cũ. */
export function Right() {
  return <Library hideInapplicable />;
}

type Opt = { v?: string; label: string; count: number };
/**
 * Dropdown lọc select-only: combobox + listbox, ↑↓ / Home / End / Enter / Space / Esc (bản rút gọn của custom-dropdown).
 * `locked`: lý do bộ lọc không dùng được — chỉ bản Sai dùng (aria-disabled, ghi chú khi rê chuột/focus).
 */
function FilterSelect({ label, filter, icon, value, options, onChange, alignEnd, locked }:
  { label: string; filter: string; icon: ReactNode; value?: string; options: Opt[]; onChange: (v?: string) => void; alignEnd?: boolean; locked?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(false);
  const cur = Math.max(0, options.findIndex((o) => o.v === value));
  const [active, setActive] = useState(cur);
  const openAt = (i: number) => { if (locked) return; setActive(i); setOpen(true); };
  const choose = (i: number) => { onChange(options[i].v); setOpen(false); };
  useEffect(() => { if (locked) setOpen(false); else setNote(false); }, [locked]);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); setNote(false); return; }
    if (locked) return;
    if (e.key === "ArrowDown") { e.preventDefault(); open ? setActive((a) => Math.min(options.length - 1, a + 1)) : openAt(cur); }
    else if (e.key === "ArrowUp") { e.preventDefault(); open ? setActive((a) => Math.max(0, a - 1)) : openAt(cur); }
    else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(options.length - 1); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); choose(active); }
  };
  return (
    <div style={{ position: "relative", flex: "0 1 158px", minWidth: 0 }}
      onMouseEnter={() => locked && setNote(true)} onMouseLeave={() => setNote(false)}>
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-lb`} data-filter={filter}
        aria-label={`${label}: ${value ?? "Tất cả"}`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
        aria-disabled={locked ? true : undefined} aria-describedby={locked ? `${id}-why` : undefined}
        className={k.input} onClick={() => (open ? setOpen(false) : openAt(cur))} onKeyDown={onKey}
        onFocus={() => locked && setNote(true)} onBlur={() => { setOpen(false); setNote(false); }}
        style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 8px", fontSize: 13,
          cursor: locked ? "not-allowed" : "pointer",
          ...(locked ? { color: "#9a9fab", background: "var(--k-soft)", borderColor: "var(--k-line)" } : value ? { borderColor: "var(--k-fg)" } : {}) }}>
        <span aria-hidden="true" style={{ display: "inline-flex" }}>{icon}</span>
        <span style={{ flex: 1, textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value ?? label}</span>
        <span aria-hidden="true" style={{ fontSize: 11 }}>▾</span>
      </button>
      {locked && (
        <span role="tooltip" id={`${id}-why`} style={{ position: "absolute", [alignEnd ? "right" : "left"]: 0, top: "calc(100% + 6px)", zIndex: 2, whiteSpace: "nowrap",
          background: "var(--k-fg)", color: "#fff", fontSize: 12, padding: "5px 9px", borderRadius: 6, visibility: note ? "visible" : "hidden" }}>
          {locked}
        </span>
      )}
      {open && (
        <ul id={`${id}-lb`} role="listbox" aria-label={label} className={k.panel}
          style={{ position: "absolute", [alignEnd ? "right" : "left"]: 0, top: 36, width: 170, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {options.map((o, i) => (
            <li key={o.label} id={`${id}-o${i}`} role="option" aria-selected={o.v === value} data-value={slug(o.label)}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer", background: i === active ? "var(--k-soft)" : undefined }}>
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

Nguồn: [NN/g: Defining Helpful Filter Categories and Values](https://www.nngroup.com/articles/filter-categories-values/) · [NN/g: Applying Filters: Batch vs. Interactive](https://www.nngroup.com/articles/applying-filters/)
