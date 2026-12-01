/*
 * Điều khiển của thanh lọc (phương án A, compact-filter-bar):
 * - Dropdown: bộ lọc tự vẽ theo mẫu select-only combobox + listbox (custom-dropdown), icon riêng, lựa chọn kèm số lượng.
 * - KindSwitch: nút gạt đặc cho việc chọn chính (loại trang), khối đen trượt giữa các mục (tab-indicator-shared).
 * - DisplayMenu: tuỳ chọn hiển thị tách khỏi bộ lọc (settings-apart-from-filters), có chấm khi khác mặc định.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { LayoutGroup, motion } from "motion/react";
import { spring } from "../catalog/web/tokens";

export type Opt<T extends string> = { value: T; text: string; count?: number };

/** Đóng khi bấm ra ngoài */
function useOutside(open: boolean, ref: React.RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const f = (ev: PointerEvent) => { if (!ref.current?.contains(ev.target as Node)) close(); };
    document.addEventListener("pointerdown", f);
    return () => document.removeEventListener("pointerdown", f);
  }, [open, ref, close]);
}

export function Dropdown<T extends string>({ icon, label, value, options, onChange, empty }: {
  icon: string; label: string; value: T; options: Opt<T>[]; onChange: (v: T) => void;
  empty: T;   // giá trị "không lọc": khi đang ở đây nút chỉ hiện nhãn, không in đậm
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();
  const cur = options.find((o) => o.value === value);
  const set = value !== empty;
  const close = () => setOpen(false);
  useOutside(open, box, close);
  const show = () => { setActive(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(true); };
  const pick = (i: number) => { onChange(options[i].value); setOpen(false); btn.current?.focus({ preventScroll: true }); };

  const onKey = (ev: KeyboardEvent) => {
    const k = ev.key;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(k)) { ev.preventDefault(); ev.stopPropagation(); show(); }
      return;
    }
    ev.stopPropagation();
    if (k === "ArrowDown") { ev.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (k === "ArrowUp") { ev.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (k === "Home") { ev.preventDefault(); setActive(0); }
    else if (k === "End") { ev.preventDefault(); setActive(options.length - 1); }
    else if (k === "Enter" || k === " ") { ev.preventDefault(); pick(active); }
    else if (k === "Escape") { ev.preventDefault(); close(); }
    else if (k === "Tab") close();
  };

  return (
    <div className="fdd" ref={box}>
      <button ref={btn} type="button" className={`fdd-btn ${set ? "set" : ""}`} role="combobox" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={`${id}-list`} aria-activedescendant={open ? `${id}-${active}` : undefined} aria-label={`${label}: ${cur?.text ?? ""}`}
        onClick={() => (open ? close() : show())} onKeyDown={onKey}>
        <span className="fdd-ic" aria-hidden="true">{icon}</span>
        {set ? <>{label}: <b>{cur?.text}</b></> : label}
        <span className="fdd-chev" aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="fdd-list" role="listbox" id={`${id}-list`} aria-label={label}>
          {options.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value} data-value={o.value}
              className={i === active ? "act" : ""} onPointerEnter={() => setActive(i)} onClick={() => pick(i)}>
              <span className="fdd-check" aria-hidden="true">{o.value === value ? "✓" : ""}</span>
              <span>{o.text}</span>
              {o.count != null && <small>{o.count}</small>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function KindSwitch<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Opt<T>[]; onChange: (v: T) => void }) {
  const group = useId();
  const onKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    ev.preventDefault(); ev.stopPropagation();
    const i = options.findIndex((o) => o.value === value);
    const n = options[(i + (ev.key === "ArrowRight" ? 1 : -1) + options.length) % options.length];
    onChange(n.value);
    (ev.currentTarget.querySelector(`[data-key="${CSS.escape(n.value)}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <LayoutGroup id={group}>
      <div className="kind" role="radiogroup" aria-label={label} onKeyDown={onKey}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button key={o.value} type="button" data-key={o.value} role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => onChange(o.value)}>
              {on && <motion.span className="kind-fill" layoutId="kind-fill" transition={spring.snappy} aria-hidden="true" />}
              <span className="kind-t">{o.text}{o.count != null && <small>{o.count}</small>}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export type Toggle = { key: string; text: string; hint?: string; on: boolean; set: (v: boolean) => void; changed: boolean };

export function DisplayMenu({ items }: { items: Toggle[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();
  const close = () => setOpen(false);
  useOutside(open, box, close);
  const changed = items.some((x) => x.changed);
  return (
    <div className="fdd" ref={box} onKeyDown={(ev) => { if (ev.key === "Escape" && open) { ev.stopPropagation(); close(); btn.current?.focus(); } }}>
      <button ref={btn} type="button" className="fdd-btn" aria-haspopup="true" aria-expanded={open} aria-controls={id}
        aria-label={`Hiển thị${changed ? " (đang khác mặc định)" : ""}`} onClick={() => setOpen(!open)}>
        <span className="fdd-ic" aria-hidden="true">⚙</span><span className="fdd-txt">Hiển thị</span>
        {changed && <span className="fdd-dot" aria-hidden="true" />}
        <span className="fdd-chev" aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="fdd-list right" id={id} role="group" aria-label="Tuỳ chọn hiển thị">
          {items.map((x) => (
            <label key={x.key} className="fdd-row">
              <input type="checkbox" checked={x.on} onChange={(ev) => x.set(ev.target.checked)} />
              <span>{x.text}{x.hint && <small className="fdd-hint">{x.hint}</small>}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export function Chip({ children, onRemove, label }: { children: ReactNode; onRemove: () => void; label: string }) {
  return (
    <span className="fchip">
      {children}
      <button type="button" onClick={onRemove} aria-label={`Gỡ bộ lọc ${label}`}>✕</button>
    </span>
  );
}
