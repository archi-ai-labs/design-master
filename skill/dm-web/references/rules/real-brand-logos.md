<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# real-brand-logos — Nền tảng luôn dùng logo thật
Icon · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Nền tảng (YouTube, Facebook, TikTok…) luôn hiện bằng logo thật của nó, không dùng chip chữ hay chấm màu.

- **Liên quan:** `icon-first`, `custom-dropdown`, `mostly-neutral-color`


## Quy tắc
Ở mọi chỗ nhắc tới một nền tảng (danh sách kênh, lịch đăng, bộ lọc, dropdown, bảng số liệu), nền tảng hiện bằng **logo thật** của nó:
- dùng SVG logo chính thức hoặc bộ logo chuẩn (ví dụ Simple Icons), đúng màu thương hiệu;
- không thay bằng chip chữ ("Facebook"), chữ viết tắt ("FB"), chấm màu hay icon chung chung (hình địa cầu, hình loa);
- logo đứng một mình thì có `role="img"` + `aria-label` tên nền tảng (và `title` để hiện tooltip); logo đi kèm tên nền tảng thì `aria-hidden="true"`.

## Vì sao
Logo nền tảng là loại icon tự nói rõ nhất: người dùng đã thấy nó hàng nghìn lần và nhận ra trước khi kịp đọc chữ. Chip chữ bắt người dùng đọc từng dòng. Chấm màu thì không ai nhớ màu nào là nền tảng nào: Facebook và Zalo cùng là xanh dương. Logo thật cũng giữ màu thương hiệu, nên một cột logo trong danh sách xám vẫn nổi mà không cần tô màu trang trí.

## Sai và đúng
**Sai:** Danh sách "Kênh đã kết nối" ghi nền tảng bằng chip xám có chấm màu: "• Facebook", "• TikTok", "• YouTube", "• Zalo". Facebook và Zalo trông gần như giống nhau.
**Đúng:** Cùng danh sách, mỗi dòng mở đầu bằng logo của nền tảng. Logo có `aria-label` tên nền tảng.
**Tại sao khác:** Nhìn cột logo là biết ngay kênh nào thuộc nền tảng nào, không phải đọc. Hai nền tảng cùng tông xanh vẫn phân biệt được nhờ hình logo.

Demo dùng ô màu + ký tự để giả lập logo. Ở app thật phải dùng SVG logo thật.

## Ngoại lệ
- Chỗ rất nhỏ (dưới khoảng 14px) mà logo không đọc được: dùng bản logo đơn sắc, vẫn là logo thật, không đổi sang chữ.
- Nền màu đậm làm logo màu bị chìm: dùng biến thể logo trắng hoặc đơn sắc của chính thương hiệu đó.

## Cách kiểm
- Tìm mọi chỗ hiện tên nền tảng: mỗi chỗ có logo thật, không phải chip chữ, chữ viết tắt hay chấm màu.
- Logo đứng một mình có `role="img"` và `aria-label`. Logo cạnh tên nền tảng có `aria-hidden`.
- Logo đúng màu và đúng hình của thương hiệu, không tự vẽ lại.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { ReactNode } from "react";
import { k } from "../demo-kit";

/** Demo dùng ô màu + ký tự thay logo. Ở app thật dùng SVG logo thật (vd. Simple Icons). */
const CHANNELS = [
  { name: "Bee Center IELTS", platform: { label: "Facebook", mark: "f", color: "#1877f2" }, posts: "12 bài tháng này" },
  { name: "@beecenter.edu", platform: { label: "TikTok", mark: "♪", color: "#111" }, posts: "8 bài tháng này" },
  { name: "Bee Center Official", platform: { label: "YouTube", mark: "▶", color: "#ff0033" }, posts: "3 bài tháng này" },
  { name: "Bee Center Hà Nội", platform: { label: "Zalo", mark: "Z", color: "#0068ff" }, posts: "5 bài tháng này" },
];
type Platform = (typeof CHANNELS)[number]["platform"];

function Logo({ p }: { p: Platform }) {
  return <span role="img" aria-label={p.label} title={p.label} style={{ width: 24, height: 24, borderRadius: 6, background: p.color, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 12, fontWeight: 800, flex: "none" }}>{p.mark}</span>;
}

function Chip({ p }: { p: Platform }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 999, background: "var(--k-soft)", color: "var(--k-muted)", fontSize: 12, flex: "none", width: 72 }}>
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: p.color, flex: "none" }} />
      {p.label}
    </span>
  );
}

function List({ mark }: { mark: (p: Platform) => ReactNode }) {
  return (
    <div style={{ padding: 16, display: "grid", gap: 8, alignContent: "start" }}>
      <strong style={{ fontSize: 15 }}>Kênh đã kết nối</strong>
      <ul className={k.list}>
        {CHANNELS.map((c) => (
          <li key={c.name} className={k.card} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px" }}>
            {mark(c.platform)}
            <span style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 13 }}>{c.name}</span>
            <span className={k.muted} style={{ margin: 0 }}>{c.posts}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: nền tảng là chip chữ xám kèm chấm màu — phải đọc mới biết kênh nào. */
export function Wrong() {
  return <List mark={(p) => <Chip p={p} />} />;
}

/** Đúng: logo thật của nền tảng (role=img + aria-label), nhận ra trước khi đọc. */
export function Right() {
  return <List mark={(p) => <Logo p={p} />} />;
}
```
