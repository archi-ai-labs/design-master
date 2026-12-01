import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { k } from "../demos/_kit";

type Post = { title: string; channel: string; status: string };
const POSTS: Post[] = [
  { title: "Ra mắt khoá IELTS", channel: "TikTok", status: "Chờ duyệt" },
  { title: "Giảm 30% Black Friday", channel: "Facebook", status: "Chờ duyệt" },
  { title: "Mẹo nghe IELTS 7.0", channel: "TikTok", status: "Đã đăng" },
  { title: "Video hậu trường", channel: "YouTube", status: "Nháp" },
  { title: "Học viên chia sẻ", channel: "Facebook", status: "Đã đăng" },
];
const CHANNELS = ["Facebook", "TikTok", "YouTube"];
const STATUSES = ["Nháp", "Chờ duyệt", "Đã đăng"];
const MARK: Record<string, { c: string; m: string }> = { Facebook: { c: "#1877f2", m: "f" }, TikTok: { c: "#111", m: "♪" }, YouTube: { c: "#ff0033", m: "▶" } };
const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/\s+/g, "-");

type Filters = { channel?: string; status?: string };
const match = (p: Post, f: Filters) => (!f.channel || p.channel === f.channel) && (!f.status || p.status === f.status);

/** Tuỳ chọn hiển thị: chỉ đổi cách trình bày, không đổi tập dữ liệu. */
type Display = { thumb: boolean; compact: boolean };
const DEFAULT_DISPLAY: Display = { thumb: true, compact: false };
const OPTIONS: { key: keyof Display; label: string }[] = [
  { key: "thumb", label: "Hiện ảnh nhỏ" },
  { key: "compact", label: "Gọn" },
];

function useScreen() {
  const [f, setF] = useState<Filters>({});
  const [d, setD] = useState<Display>(DEFAULT_DISPLAY);
  const shown = POSTS.filter((p) => match(p, f));
  const filters = (
    <>
      <FilterSelect label="Kênh" filter="channel" icon={<Svg d="M3 6.5v3h2l4 3v-9l-4 3zM11.5 5.5a3.5 3.5 0 010 5" />} value={f.channel}
        options={[undefined, ...CHANNELS].map((v) => ({ v, label: v ?? "Tất cả", count: POSTS.filter((p) => match(p, { ...f, channel: v })).length }))}
        onChange={(v) => setF((s) => ({ ...s, channel: v }))} />
      <FilterSelect label="Trạng thái" filter="status" icon={<Svg d="M8 2a6 6 0 100 12A6 6 0 008 2zm0 0v12" />} value={f.status}
        options={[undefined, ...STATUSES].map((v) => ({ v, label: v ?? "Tất cả", count: POSTS.filter((p) => match(p, { ...f, status: v })).length }))}
        onChange={(v) => setF((s) => ({ ...s, status: v }))} />
    </>
  );
  const count = <span className={k.muted} style={{ margin: 0, whiteSpace: "nowrap" }} aria-live="polite">{shown.length} bài</span>;
  return { d, toggle: (key: keyof Display) => setD((s) => ({ ...s, [key]: !s[key] })), shown, filters, count };
}

function Rows({ shown, d }: { shown: Post[]; d: Display }) {
  return (
    <ul className={k.list} style={{ gap: d.compact ? 2 : 4 }}>
      {shown.slice(0, d.compact ? 4 : 3).map((p) => (
        <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: d.compact ? "3px 10px" : "6px 10px", fontSize: 13 }}>
          {d.thumb && <span aria-hidden="true" style={{ width: d.compact ? 18 : 26, height: d.compact ? 18 : 26, borderRadius: 4, flex: "none", background: "linear-gradient(135deg, #dfe3ea, #c3c9d4)" }} />}
          <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</span>
          <Mark ch={p.channel} />
          {!d.compact && <span className={k.muted} style={{ margin: 0, width: 60, textAlign: "right" }}>{p.status}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Sai: "Hiện ảnh nhỏ" và "Gọn" là ô giống hệt bộ lọc, xếp cùng hàng với "Kênh", "Trạng thái". Thanh dài ra, phải đọc từng ô mới biết ô nào làm đổi số bài. */
export function Wrong() {
  const { d, toggle, shown, filters, count } = useScreen();
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <div role="group" aria-label="Bộ lọc" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
        {filters}
        {OPTIONS.map((o) => (
          <button key={o.key} type="button" className={k.input} aria-pressed={d[o.key]} data-opt={o.key} onClick={() => toggle(o.key)}
            style={{ width: "auto", display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 8px", fontSize: 13, cursor: "pointer" }}>
            <Check on={d[o.key]} /> {o.label}
          </button>
        ))}
        {count}
      </div>
      <Rows shown={shown} d={d} />
    </div>
  );
}

/** Đúng: một hàng bộ lọc + số bài; tuỳ chọn hiển thị nằm trong menu "⚙ Hiển thị" cuối hàng, có chấm khi khác mặc định. */
export function Right() {
  const { d, toggle, shown, filters, count } = useScreen();
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div role="group" aria-label="Bộ lọc" style={{ display: "flex", alignItems: "center", gap: 6 }}>{filters}</div>
        {count}
        <span style={{ flex: 1 }} />
        <DisplayMenu d={d} toggle={toggle} />
      </div>
      <Rows shown={shown} d={d} />
    </div>
  );
}

/** Nút "⚙ Hiển thị" + menu công tắc. Bấm mục không đóng menu; Esc / Tab / bấm ra ngoài (focus rời menu) thì đóng. */
function DisplayMenu({ d, toggle }: { d: Display; toggle: (key: keyof Display) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const changed = OPTIONS.some((o) => d[o.key] !== DEFAULT_DISPLAY[o.key]);

  useEffect(() => { if (open) items.current[active]?.focus({ preventScroll: true }); }, [open, active]);

  const close = () => { setOpen(false); btn.current?.focus({ preventScroll: true }); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % OPTIONS.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + OPTIONS.length) % OPTIONS.length); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(OPTIONS[active].key); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <span style={{ position: "relative", display: "inline-block", flex: "none" }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button ref={btn} type="button" data-settings aria-haspopup="menu" aria-expanded={open} aria-controls={`${id}-m`}
        aria-label={changed ? "Hiển thị (đã đổi so với mặc định)" : "Hiển thị"}
        onClick={() => { setActive(0); setOpen((o) => !o); }}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setActive(0); setOpen(true); } }}
        style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 8px", borderRadius: 8, border: "1px solid var(--k-line)",
          background: open ? "var(--k-soft)" : "var(--k-bg)", font: "inherit", fontSize: 13, color: "var(--k-fg)", cursor: "pointer" }}>
        <span aria-hidden="true">⚙</span> Hiển thị
        {changed && <span aria-hidden="true" style={{ position: "absolute", top: -3, right: -3, width: 8, height: 8, borderRadius: 999, background: "var(--k-fg)", boxShadow: "0 0 0 2px var(--k-soft)" }} />}
      </button>
      {open && (
        <ul id={`${id}-m`} role="menu" aria-label="Hiển thị" className={k.panel} onKeyDown={onKey}
          style={{ position: "absolute", right: 0, top: "calc(100% + 4px)", width: 170, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {OPTIONS.map((o, i) => (
            <li key={o.key} ref={(el) => { items.current[i] = el; }} role="menuitemcheckbox" aria-checked={d[o.key]} tabIndex={-1} data-opt={o.key}
              onClick={() => toggle(o.key)} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer", outline: "none", background: i === active ? "var(--k-soft)" : undefined }}>
              <Check on={d[o.key]} /> {o.label}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: 3, flex: "none", display: "inline-grid", placeItems: "center", fontSize: 10, lineHeight: 1,
      border: `1.5px solid ${on ? "var(--k-fg)" : "var(--k-field)"}`, background: on ? "var(--k-fg)" : "var(--k-bg)", color: "#fff" }}>{on ? "✓" : ""}</span>
  );
}

type Opt = { v?: string; label: string; count: number };
/** Dropdown lọc select-only: combobox + listbox, ↑↓ / Home / End / Enter / Space / Esc (bản rút gọn của custom-dropdown). */
function FilterSelect({ label, filter, icon, value, options, onChange }: { label: string; filter: string; icon: ReactNode; value?: string; options: Opt[]; onChange: (v?: string) => void }) {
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
    <div style={{ position: "relative", flex: "none" }}>
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-lb`} data-filter={filter}
        aria-label={`${label}: ${value ?? "Tất cả"}`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
        className={k.input} onClick={() => (open ? setOpen(false) : openAt(cur))} onKeyDown={onKey} onBlur={() => setOpen(false)}
        style={{ width: "auto", display: "flex", alignItems: "center", gap: 5, padding: "6px 8px", fontSize: 13, cursor: "pointer", borderColor: value ? "var(--k-fg)" : undefined }}>
        <span aria-hidden="true" style={{ display: "inline-flex" }}>{icon}</span>
        <span style={{ whiteSpace: "nowrap" }}>{value ?? label}</span>
        <span aria-hidden="true" style={{ fontSize: 11 }}>▾</span>
      </button>
      {open && (
        <ul id={`${id}-lb`} role="listbox" aria-label={label} className={k.panel}
          style={{ position: "absolute", left: 0, top: 36, width: 160, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {options.map((o, i) => (
            <li key={o.label} id={`${id}-o${i}`} role="option" aria-selected={o.v === value} data-value={slug(o.label)}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 8px", borderRadius: 6, fontSize: 13, cursor: "pointer", background: i === active ? "var(--k-soft)" : undefined }}>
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
