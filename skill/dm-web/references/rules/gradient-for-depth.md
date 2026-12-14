<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# gradient-for-depth — Gradient có chiều sâu: nền yên, màu dồn về một phía
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · nên

> Hero, banner, thẻ nổi bật có gradient từ màu thương hiệu: phần lớn nền để yên, màu dồn về một phía bằng nhiều lớp sáng mờ, chữ nằm ở phần yên. Không kéo thẳng hai màu đậm đổ kín cả khối.

Người dùng: “KHông đúng gradient vẫn ok thậm chí có cả hiệu ứng cũng được để không như vậy nhìn nhạt nhoà lắm · gradient của bạn trông quê quá đã tham khảo kỹ các mẫu trên mạng chưa · Cả 3 đều nhìn rất ok”

- **Liên quan:** `contrast-aa`, `red-means-danger`, `attention-is-warm`, `mostly-neutral-color`, `one-accent-per-view`, `one-primary-action`, `gradient-ambient-bg`, `no-glow-affordance`, `page-banner-always`


- **Nằm trong quy tắc gộp:** `color-budget`

## Quy tắc
- Chọn một trong ba kiểu, lấy code từ demo Đúng, không tự kéo gradient mới:
  - **Rạng sáng** (`dawn`): mặc định cho app. Nền gần trắng, ánh sáng mềm tụ ở góc phải, chữ màu mực.
  - **Chàm đêm** (`night`): một thẻ cần nổi bật trên trang. Nền rất tối, sáng dần từ mép dưới, có hạt mịn, chữ trắng.
  - **Lụa** (`Silk`): trang giới thiệu, hero. Nền trắng, một dải lụa dệt từ sợi mảnh ở bên phải.
- Cả ba lấy màu từ **một biến màu thương hiệu**. Đổi biến đó theo DESIGN.md, không chép mã màu chàm của demo.
- Phần lớn nền để yên. Màu dồn về một phía, gồm 2–4 lớp sáng mờ chồng nhau.
- Chữ và nút nằm ở phần nền yên. Nút trên đó để màu đặc.
- Trộn màu bằng `in oklab` hoặc `oklch()`, để chỗ chuyển màu không bị xỉn.
- Một màn hình app có tối đa một khối gradient; bảng, ô nhập và thẻ số liệu thường để phẳng.
- Không dùng đỏ, cam đậm của màu trạng thái để trang trí (`red-means-danger`, `attention-is-warm`). Ánh ấm rất nhạt thì được.
- Muốn có chuyển động thì cho các lớp sáng trôi thật chậm, có nút tạm dừng khi chạy quá 5 giây, đứng yên khi bật giảm chuyển động (`gradient-ambient-bg`).

## Vì sao
Gradient trông quê khi đổ màu đậm kín cả khối, vì mắt không còn chỗ nghỉ và chữ phải nằm ngay trên màu. Các trang làm tốt để phần lớn nền trắng hoặc tối hẳn, rồi cho màu xuất hiện như ánh sáng ở một phía. Trộn thẳng hai màu bằng RGB còn làm đoạn giữa bị xám. Để hẳn màu phẳng thì ngược lại: giao diện nhạt nhoà, không có điểm nhấn.

## Sai và đúng
**Sai:** Ba khối (doanh thu, gói dịch vụ, trang giới thiệu) đều đổ kín màu xanh sang xanh đậm. Ba chỗ khác nhau mà trông như một, chữ nằm trên màu.
**Đúng:** Doanh thu có nền gần trắng với ánh sáng ở góc phải. Gói dịch vụ có nền chàm tối, sáng lên từ mép dưới. Trang giới thiệu có nền trắng với dải lụa bên phải.
**Tại sao khác:** Mỗi khối có một chỗ để nhìn và một chỗ yên để đọc. Cả ba cùng một màu thương hiệu nhưng mỗi kiểu nói một vai trò.

## Ngoại lệ
- Gradient kỹ thuật (mép minh hoạ mờ dần, bóng báo còn nội dung khi cuộn, khung xương đang tải) theo quy tắc riêng của chúng.
- Thương hiệu có gradient chính thức ghi trong DESIGN.md: dùng đúng gradient đó.

## Cách kiểm
- Che phần có màu đi: hơn nửa khối vẫn là nền yên, và toàn bộ chữ nằm trong phần đó.
- Đổi biến màu thương hiệu sang màu khác: cả khối đổi theo, không còn sót màu chàm của demo.
- Đo tương phản ở cuối dòng chữ, chỗ gần màu nhất, cả trên màn 390 px: chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1.
- Đếm trên một màn hình app: không quá một khối gradient.
- Có chuyển động thì bật giảm chuyển động rồi tải lại: nền đứng yên.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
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
```

Nguồn: [Stripe — trang chủ: nền trắng, màu là một dải sáng lệch phải](https://stripe.com) · [Josh W. Comeau — Make Beautiful Gradients (vùng xám ở giữa, trộn màu OKLCH)](https://www.joshwcomeau.com/css/make-beautiful-gradients/) · [CSS-Tricks — Grainy Gradients](https://css-tricks.com/grainy-gradients/) · [W3C — F83: chữ trên ảnh nền không đủ tương phản](https://www.w3.org/WAI/WCAG22/Techniques/failures/F83) · [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
