import { k } from "../demos/_kit";

const wrap = { padding: 18, display: "grid", gap: 14, alignContent: "start" } as const;
const link = { display: "inline-flex", alignItems: "center", gap: 6, color: "var(--k-fg)", textDecoration: "none", fontWeight: 600, fontSize: 13 } as const;
const hidden = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

function Globe() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function OutArrow() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

const SITES = [
  { label: "Tronscan", href: "https://tronscan.org" },
  { label: "Nile", href: "https://nile.tronscan.org" },
];

/** Sai: link trong app và link mở web cùng một mũi tên →, không phân biệt được. */
export function Wrong() {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giao dịch 9f3a…c21</span>
      <a href="#history" style={link}>Lịch sử giao dịch <span aria-hidden="true">→</span></a>
      <div style={{ display: "flex", gap: 8 }}>
        {SITES.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className={k.chip} style={link}>
            {s.label} <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Đúng: điều hướng trong app giữ chevron; link mở web có quả địa cầu đầu và ↗ cuối. */
export function Right() {
  return (
    <div style={wrap}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Giao dịch 9f3a…c21</span>
      <a href="#history" style={link}>Lịch sử giao dịch <span aria-hidden="true">›</span></a>
      <div style={{ display: "flex", gap: 8 }}>
        {SITES.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener" className={k.chip} style={link}>
            <Globe />
            {s.label}
            <span style={hidden}>(mở tab mới)</span>
            <OutArrow />
          </a>
        ))}
      </div>
    </div>
  );
}
