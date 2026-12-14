<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# headings-in-order — Tiêu đề là thẻ heading thật, đúng cấp
Thứ bậc & định hướng · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Chữ trông như tiêu đề phải là thẻ h1–h6 thật. h1 là tên trang, phần dùng h2, phần con h3, tránh nhảy cấp. Chọn cấp theo cấu trúc, chỉnh cỡ chữ bằng CSS.

- **Liên quan:** `page-title-matches-nav`, `analytics-order`, `tab-own-content`


## Quy tắc
- **Bắt buộc:** chữ đóng vai tiêu đề (tên trang, tên phần, tên thẻ) là `<h1>`–`<h6>`, không phải `<div>` hay `<b>` chữ to.
- **Bắt buộc:** tiêu đề nói rõ nội dung bên dưới ("Bài sắp đăng", không phải "Phần 2").
- Nên: `<h1>` là tên trang (xem `page-title-matches-nav`); quy ước chung là mỗi trang một `<h1>`.
- Nên: lồng theo cấp, phần là `h2`, phần con hoặc thẻ trong phần là `h3`. Tránh nhảy từ `h2` xuống `h4`.
- Được quay lên cấp cao hơn khi mở phần mới (sau `h3` là `h2`).
- Chọn cấp theo cấu trúc, rồi đặt cỡ chữ bằng CSS. Không chọn `h4` "vì nó nhỏ vừa".
- Vùng cố định (sidebar, footer) giữ cùng cấp tiêu đề ở mọi trang.

## Vì sao
Người dùng trình đọc màn hình đi qua trang bằng cách nhảy giữa các tiêu đề, như người sáng mắt lướt chữ đậm. Tiêu đề chỉ là chữ to thì với họ trang là một khối chữ liền không có mục. Cấp lộn xộn làm họ hiểu sai phần nào nằm trong phần nào.

## Sai và đúng
**Sai:** Trang "Chiến dịch Tết 2026" nhìn ổn, nhưng nhãn bên trái cho thấy: tên trang là `div`, "Bài sắp đăng" là `h4`, tên hai thẻ bài là `h2`, "Ghi chú" chỉ là `b`.
**Đúng:** Giao diện giống hệt. Tên trang là `h1`, "Bài sắp đăng" và "Ghi chú" là `h2`, tên hai thẻ bài là `h3`.
**Tại sao khác:** Mắt thường không thấy khác, nhưng trình đọc màn hình đọc ra đúng mục lục: một trang, hai phần, hai bài nằm trong phần đầu. Cỡ chữ vẫn do CSS quyết định nên thiết kế không phải đổi.

## Ngoại lệ
- Chữ to chỉ để trang trí hoặc nhấn mạnh một con số (thẻ KPI): không phải tiêu đề, không cần thẻ heading.
- Dialog có tiêu đề riêng gắn qua `aria-labelledby`; cấp của nó không cần nối tiếp trang bên dưới.

## Cách kiểm
- Mở công cụ xem tiêu đề (HeadingsMap, hoặc rotor của VoiceOver).
- Danh sách tiêu đề đọc lên như một mục lục đúng của trang.
- `h1` là tên trang; không có chỗ nhảy cấp đi xuống (h2 → h4).
- Tìm chữ trông như tiêu đề (đậm, to) mà không phải thẻ heading: phải không còn.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { createElement, type CSSProperties } from "react";
import { k } from "../demo-kit";

/** Thẻ phần tử thật của từng tiêu đề, hiện bên trái như công cụ xem "bản đồ tiêu đề". Chỉ để minh hoạ. */
type Tag = "h1" | "h2" | "h3" | "h4" | "div" | "b";
type Plan = { page: Tag; section: Tag; card: Tag; notes: Tag };

const look: Record<keyof Plan, CSSProperties> = {
  page: { fontSize: 18, fontWeight: 700 },
  section: { fontSize: 14, fontWeight: 700 },
  card: { fontSize: 13, fontWeight: 600 },
  notes: { fontSize: 14, fontWeight: 700 },
};

function Heading({ as, kind, text }: { as: Tag; kind: keyof Plan; text: string }) {
  const real = /^h\d$/.test(as);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <code aria-hidden="true" style={{ minWidth: 26, padding: "1px 4px", borderRadius: 4, fontSize: 12, textAlign: "center", fontFamily: "ui-monospace, Menlo, monospace",
        background: real ? "var(--k-fg)" : "var(--k-bg)", color: real ? "#fff" : "var(--k-danger)", border: real ? 0 : "1px solid var(--k-danger)" }}>{as}</code>
      {createElement(as, { style: { margin: 0, ...look[kind] } }, text)}
    </div>
  );
}

function Page({ plan }: { plan: Plan }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 8, alignContent: "start" }}>
      <Heading as={plan.page} kind="page" text="Chiến dịch Tết 2026" />
      <Heading as={plan.section} kind="section" text="Bài sắp đăng" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[["Bài ra mắt khoá học", "Thứ Hai, 9:00"], ["Video hậu trường", "Thứ Tư, 19:30"]].map(([t, when]) => (
          <div key={t} className={k.card} style={{ padding: "8px 10px", display: "grid", gap: 4 }}>
            <Heading as={plan.card} kind="card" text={t} />
            <span className={k.muted}>{when}</span>
          </div>
        ))}
      </div>
      <Heading as={plan.notes} kind="notes" text="Ghi chú" />
      <span style={{ fontSize: 13 }}>Đăng cùng giờ trên mọi kênh.</span>
    </div>
  );
}

/** Sai: tiêu đề trang là <div> chữ to, cấp tiêu đề chọn theo cỡ chữ mặc định (h4 rồi h2), "Ghi chú" chỉ là <b>. */
export function Wrong() {
  return <Page plan={{ page: "div", section: "h4", card: "h2", notes: "b" }} />;
}

/** Đúng: cùng giao diện. Một h1 cho trang, h2 cho từng phần, h3 cho thẻ trong phần; cỡ chữ đặt bằng CSS. */
export function Right() {
  return <Page plan={{ page: "h1", section: "h2", card: "h3", notes: "h2" }} />;
}
```

Nguồn: [WCAG 2.2 Understanding 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) · [WCAG 2.2 Understanding 2.4.6 Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) · [W3C WAI Tutorials — Headings](https://www.w3.org/WAI/tutorials/page-structure/headings/)
