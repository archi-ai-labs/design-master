/*
 * Nhóm lựa chọn dùng chung cho mọi thanh tuỳ chọn trong gallery (Hiệu ứng, Quy tắc UI, thanh tab đầu trang).
 * Áp hiệu ứng `tab-indicator-shared`: gạch chân là MỘT vật trượt + co giãn sang mục mới (layoutId),
 * chứ không biến mất ở chỗ cũ rồi hiện ở chỗ mới. Reduced motion: MotionConfig ở App tắt chuyển động, gạch chân đổi chỗ tức thì.
 */
import { useId, type KeyboardEvent, type ReactNode } from "react";
import { LayoutGroup, motion } from "motion/react";
import { spring } from "../catalog/web/tokens";

export function Underline() {
  return <motion.span className="seg-line" layoutId="seg-line" transition={spring.snappy} aria-hidden="true" />;
}

export type SegOption<T extends string> = { key: T; text: ReactNode; count?: number; title?: string };

export function Segmented<T extends string>({ label, value, options, onChange, locked }: {
  label: string; value: T; options: SegOption<T>[]; onChange: (v: T) => void;
  locked?: string;   // lý do khoá: nhóm vẫn ở chỗ cũ, mờ đi, rê chuột hoặc focus thì nói vì sao (disabled-explains-why)
}) {
  const group = useId();
  const tipId = useId();
  // Radio đúng chuẩn: ←/→ đổi lựa chọn trong nhóm
  const onKey = (ev: KeyboardEvent<HTMLDivElement>) => {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    ev.preventDefault(); ev.stopPropagation();
    if (locked) return;
    const i = options.findIndex((o) => o.key === value);
    const n = options[(i + (ev.key === "ArrowRight" ? 1 : -1) + options.length) % options.length];
    onChange(n.key);
    (ev.currentTarget.querySelector(`[data-key="${CSS.escape(n.key)}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <LayoutGroup id={group}>
      <div className={`for ${locked ? "is-off tip-wrap" : ""}`} role="radiogroup" aria-label={label} aria-disabled={locked ? true : undefined}
        aria-describedby={locked ? tipId : undefined} onKeyDown={onKey}>
        <span className="for-lab" aria-hidden="true">{label}</span>
        {options.map((o) => {
          const on = value === o.key;
          return (
            <button key={o.key} data-key={o.key} role="radio" aria-checked={on} tabIndex={on ? 0 : -1} title={o.title} onClick={() => { if (!locked) onChange(o.key); }}>
              {o.text}{o.count != null && <small>{o.count}</small>}
              {on && <Underline />}
            </button>
          );
        })}
        {locked && <span className="tip below" role="tooltip" id={tipId}>{locked}</span>}
      </div>
    </LayoutGroup>
  );
}
