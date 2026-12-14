import type { CSSProperties, ReactNode } from "react";

/** Màu lấy từ một biến thương hiệu: đổi --k-accent (hay biến của dự án) là đổi cả ba kiểu. hue: lệch sắc so với thương hiệu */
const brand = (l: number, c: number, hue = 0, alpha = 1) => `oklch(from var(--k-accent) ${l} ${c} calc(h + ${hue}) / ${alpha})`;
const glow = (size: string, at: string, color: string) => `radial-gradient(${size} at ${at} in oklab, ${color}, transparent 72%)`;
/** Hạt mịn: chống sọc màu trên nền tối */
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 -.01'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Rạng sáng: mặc định cho app. Nền gần trắng, ánh sáng tụ ở góc phải */
export const dawn: CSSProperties = {
  color: "var(--k-fg)",
  boxShadow: "inset 0 0 0 1px rgb(12 16 48 / .07)",
  background: [
    `linear-gradient(102deg in oklab, ${brand(0.99, 0.004)} 34%, ${brand(0.99, 0.004, 0, 0.78)} 48%, ${brand(0.99, 0.004, 0, 0.28)} 66%, transparent 90%)`,
    glow("62% 150%", "100% -14%", brand(0.74, 0.135)),
    glow("58% 120%", "90% 62%", brand(0.88, 0.07, 24)),
    glow("44% 96%", "102% 118%", brand(0.91, 0.07, 148)),
    brand(0.99, 0.004),
  ].join(", "),
};

/** Chàm đêm: một thẻ cần nổi bật. Nền rất tối, sáng dần từ mép dưới */
export const night: CSSProperties = {
  color: "#fff",
  boxShadow: "inset 0 1px 0 rgb(255 255 255 / .16)",
  background: [
    grain,
    glow("24% 62%", "80% 112%", brand(0.92, 0.055, -10)),
    glow("42% 96%", "78% 118%", brand(0.68, 0.14, -8)),
    glow("78% 150%", "74% 126%", brand(0.45, 0.2, 2)),
    brand(0.2, 0.06, 8),
  ].join(", "),
};

/** Lụa: trang giới thiệu. Sợi mảnh xoè ở trên, thắt lại rồi lật sang bên kia */
const THREADS = Array.from({ length: 90 }, (_, i) => {
  const t = i / 89, s = Math.sin(t * Math.PI), top = 205 + 235 * t, end = 655 - 330 * t;
  return {
    d: `M${top.toFixed(1)} -20C${(top + 46 + 30 * s).toFixed(1)} 96 ${(end - 120 + 60 * t).toFixed(1)} 108 ${end.toFixed(1)} 264`,
    color: brand(+(0.42 + 0.36 * t).toFixed(3), +(0.2 - 0.085 * t).toFixed(3), +(12 - 44 * t).toFixed(1)),
    opacity: +(0.5 + 0.42 * s).toFixed(2),
  };
});
export function Silk() {
  return (
    <svg aria-hidden="true" viewBox="150 0 470 240" preserveAspectRatio="xMaxYMid slice" style={{ position: "absolute", right: 0, top: 0, width: "56%", height: "100%", zIndex: -1 }}>
      {THREADS.map((th) => <path key={th.d} d={th.d} fill="none" strokeWidth={1.3} style={{ stroke: th.color, strokeOpacity: th.opacity }} />)}
    </svg>
  );
}

function Surface({ label, text, style, children }: { label: string; text: string; style: CSSProperties; children?: ReactNode }) {
  return (
    <div style={{ position: "relative", isolation: "isolate", overflow: "hidden", borderRadius: 8, padding: "12px 14px", flex: 1, display: "grid", alignContent: "center", ...style }}>
      {children}
      <span style={{ fontSize: 12 }}>{label}</span>
      <b style={{ fontSize: 19, fontWeight: 650, letterSpacing: "-0.025em", lineHeight: 1.2 }}>{text}</b>
    </div>
  );
}
const Frame = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, width: "100%", height: "100%" }}>{children}</div>;

/** Sai: hai màu đậm kéo thẳng, đổ kín cả khối. Ba chỗ khác nhau mà trông như một, chữ nằm ngay trên màu. */
export function Wrong() {
  const flat: CSSProperties = { color: "#fff", background: "linear-gradient(135deg, var(--k-accent), color-mix(in srgb, var(--k-accent) 62%, #0b1240))" };
  return (
    <Frame>
      <Surface label="Doanh thu tháng 12" text="248.500.000 ₫" style={flat} />
      <Surface label="Gói Chuyên nghiệp" text="490.000 ₫ / tháng" style={flat} />
      <Surface label="Trang giới thiệu" text="Lên lịch cả tuần" style={flat} />
    </Frame>
  );
}

/** Đúng: nền yên, màu dồn về một phía. Mỗi chỗ một kiểu: dawn cho app, night cho thẻ nổi bật, Silk cho trang giới thiệu. */
export function Right() {
  return (
    <Frame>
      <Surface label="Doanh thu tháng 12" text="248.500.000 ₫" style={dawn} />
      <Surface label="Gói Chuyên nghiệp" text="490.000 ₫ / tháng" style={night} />
      <Surface label="Trang giới thiệu" text="Lên lịch cả tuần" style={{ color: "var(--k-fg)", background: "#fff", boxShadow: "inset 0 0 0 1px rgb(12 16 48 / .09)" }}><Silk /></Surface>
    </Frame>
  );
}
