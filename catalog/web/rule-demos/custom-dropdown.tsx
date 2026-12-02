import { useId, useRef, useState, type KeyboardEvent } from "react";
import { k } from "../demos/_kit";

const OPTIONS = [
  { value: "facebook", label: "Facebook", mark: "f", color: "#1877f2", count: 12 },
  { value: "tiktok", label: "TikTok", mark: "♪", color: "#111", count: 8 },
  { value: "youtube", label: "YouTube", mark: "▶", color: "#ff0033", count: 5 },
  { value: "zalo", label: "Zalo", mark: "Z", color: "#0068ff", count: 3 },
];
/** Bỏ dấu để gõ "lich" vẫn khớp "Lịch" */
const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();

const wrap = { padding: 18, display: "grid", gap: 6, alignContent: "start" } as const;

/** Sai: <select> gốc — kiểu do trình duyệt vẽ, không có icon, số lượng nhét trong ngoặc. */
export function Wrong() {
  return (
    <div style={wrap}>
      <label htmlFor="channel-wrong" style={{ fontWeight: 600, fontSize: 13 }}>Kênh đăng</label>
      <select id="channel-wrong" name="channel" defaultValue="facebook" style={{ font: "inherit", padding: 6 }}>
        {OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label} ({o.count})</option>)}
      </select>
    </div>
  );
}

/** Đúng: combobox + listbox tự vẽ, đủ bàn phím, gõ không dấu vẫn nhảy được, input ẩn để form đọc. */
export function Right() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("facebook");
  const [active, setActive] = useState(0);
  const typed = useRef({ text: "", at: 0 });
  const current = OPTIONS.find((o) => o.value === value)!;

  const openAt = (i: number) => { setActive(i); setOpen(true); };
  const choose = (i: number) => { setValue(OPTIONS[i].value); setOpen(false); };
  const onKey = (e: KeyboardEvent) => {
    const i = OPTIONS.findIndex((o) => o.value === value);
    if (e.key === "ArrowDown") { e.preventDefault(); open ? setActive((a) => Math.min(OPTIONS.length - 1, a + 1)) : openAt(i); }
    else if (e.key === "ArrowUp") { e.preventDefault(); open ? setActive((a) => Math.max(0, a - 1)) : openAt(i); }
    else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(OPTIONS.length - 1); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); choose(active); }
    else if (e.key === "Escape") setOpen(false);
    else if (e.key.length === 1) {
      // Gõ chữ: gom các phím gõ liền nhau (<600ms) rồi nhảy tới mục đầu tiên khớp, không phân biệt dấu
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + plain(e.key), at: now };
      const hit = OPTIONS.findIndex((o) => plain(o.label).startsWith(typed.current.text));
      if (hit >= 0) open ? setActive(hit) : setValue(OPTIONS[hit].value);
    }
  };

  return (
    <div style={{ ...wrap, position: "relative" }}>
      <span id={`${id}-l`} style={{ fontWeight: 600, fontSize: 13 }}>Kênh đăng</span>
      <input type="hidden" name="channel" value={value} />
      <button
        type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-lb`} aria-labelledby={`${id}-l`}
        aria-activedescendant={open ? `${id}-o${active}` : undefined}
        className={k.input} onClick={() => (open ? setOpen(false) : openAt(OPTIONS.indexOf(current)))} onKeyDown={onKey} onBlur={() => setOpen(false)}
        style={{ display: "flex", alignItems: "center", gap: 8, textAlign: "left", cursor: "pointer" }}
      >
        <Mark o={current} /> <span style={{ flex: 1 }}>{current.label}</span> <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul id={`${id}-lb`} role="listbox" aria-labelledby={`${id}-l`} className={k.panel}
          style={{ position: "absolute", left: 18, right: 18, top: 78, margin: 0, padding: 4, listStyle: "none", zIndex: 3 }}>
          {OPTIONS.map((o, i) => (
            <li key={o.value} id={`${id}-o${i}`} role="option" aria-selected={o.value === value}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }} onMouseEnter={() => setActive(i)}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 6, cursor: "pointer", background: i === active ? "var(--k-soft)" : undefined }}>
              <Mark o={o} />
              <span style={{ flex: 1 }}>{o.label}</span>
              <span className={k.muted} style={{ margin: 0, fontVariantNumeric: "tabular-nums" }}>{o.count}</span>
              <span aria-hidden="true" style={{ width: 14, textAlign: "right" }}>{o.value === value ? "✓" : ""}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Mark({ o }: { o: (typeof OPTIONS)[number] }) {
  return <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 5, background: o.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 11, fontWeight: 700, flex: "none" }}>{o.mark}</span>;
}
