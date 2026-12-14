<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# page-title-matches-nav — Tiêu đề trang trùng tên mục vừa bấm
Thứ bậc & định hướng · Nội dung & chữ (content design) · nên

> Tiêu đề trang (h1) và <title> dùng đúng chữ của mục menu, link hay nút đã dẫn tới trang đó. <title> đổi theo từng trang, kể cả trong app một trang.

- **Liên quan:** `current-location-visible`, `clear-breadcrumb`, `headings-in-order`, `one-ui-language`


## Quy tắc
- Bấm mục "Báo cáo" thì trang mở ra có h1 "Báo cáo", không phải một tên khác cùng nghĩa.
- `<title>` = tên trang · tên sản phẩm (vd. "Báo cáo · Bee Studio"). Trang chi tiết: tên mục · tên khu · tên sản phẩm.
- App một trang (SPA): đổi `document.title` mỗi lần đổi trang hoặc đổi khung nhìn chính.
- Mục cuối của breadcrumb cũng dùng đúng chữ đó.
- Muốn tên dài hơn để giải thích: giữ h1 ngắn trùng menu, thêm một dòng mô tả bên dưới.
- Đổi tên một trang thì đổi cùng lúc ở menu, h1, `<title>` và breadcrumb.

## Vì sao
Người dùng bấm một chữ và chờ thấy lại đúng chữ đó để chắc mình đã tới nơi. Gặp tên khác, họ phải dừng lại tự hỏi có bấm nhầm không. `<title>` là thứ trình đọc màn hình đọc đầu tiên và là tên của tab, của dấu trang, của lịch sử duyệt.

## Sai và đúng
**Sai:** Bấm "Báo cáo" trên menu, trang mở ra tên "Tổng hợp hiệu suất"; bấm "Kênh" ra "Quản lý tài khoản". Tab trình duyệt lúc nào cũng chỉ ghi "Bee Studio".
**Đúng:** Bấm "Báo cáo" ra trang h1 "Báo cáo", tab ghi "Báo cáo · Bee Studio"; dòng mô tả bên dưới giải thích thêm. Mục menu đang mở được nhấn.
**Tại sao khác:** Chữ đã bấm xuất hiện lại ở đúng chỗ mắt nhìn, nên người dùng biết ngay đã tới nơi. Nhiều tab mở cùng lúc vẫn phân biệt được bằng tên.

## Ngoại lệ
- Trang chi tiết của một mục (một bài, một hoá đơn) lấy tên của mục đó làm h1, không lấy tên menu.
- Trang tổng quan / trang chủ có thể dùng tên workspace làm h1.

## Cách kiểm
- Bấm lần lượt từng mục menu: h1 trùng đúng chữ của mục.
- Nhìn tab trình duyệt sau mỗi lần bấm: `<title>` đổi theo, bắt đầu bằng tên trang.
- Mở trang chi tiết: `<title>` có tên mục và tên khu chứa nó.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { useState, type MouseEvent } from "react";
import { k } from "../demo-kit";

const MENU = [
  { label: "Lịch đăng", href: "/schedule", other: "Kế hoạch nội dung", desc: "Các bài sẽ đăng tuần này" },
  { label: "Kênh", href: "/channel", other: "Quản lý tài khoản", desc: "Các trang và tài khoản đã kết nối" },
  { label: "Báo cáo", href: "/bao-cao", other: "Tổng hợp hiệu suất", desc: "Kết quả các bài đã đăng" },
];
const APP = "Bee Studio";

/** heading: tiêu đề trang ứng với mục menu; tabTitle: <title> hiện trên tab trình duyệt */
function Screen({ heading, tabTitle }: { heading: (i: number) => string; tabTitle: (i: number) => string }) {
  const [cur, setCur] = useState(0);
  const go = (i: number) => (e: MouseEvent) => { e.preventDefault(); setCur(i); };
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100%" }}>
      {/* Mô phỏng tab trình duyệt để thấy <title>. Code thật: document.title */}
      <div aria-hidden="true" style={{ padding: "6px 10px 0", background: "var(--k-line)" }}>
        <span style={{ display: "inline-block", maxWidth: 220, padding: "4px 10px", borderRadius: "6px 6px 0 0", background: "var(--k-bg)", fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tabTitle(cur)}</span>
      </div>
      <div style={{ display: "flex", background: "var(--k-bg)" }}>
        <nav aria-label="Điều hướng chính" style={{ width: 118, borderRight: "1px solid var(--k-line)", padding: "12px 8px" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
            {MENU.map((m, i) => (
              <li key={m.href}>
                <a href={m.href} onClick={go(i)} aria-current={i === cur ? "page" : undefined}
                  style={{ display: "block", padding: "8px 10px", borderRadius: 8, fontSize: 14, textDecoration: "none", color: "var(--k-fg)", ...(i === cur ? { background: "var(--k-line)", fontWeight: 600 } : {}) }}>
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ flex: 1, padding: 16, display: "grid", gap: 4, alignContent: "start" }}>
          <h1 style={{ margin: 0, fontSize: 18 }}>{heading(cur)}</h1>
          <p className={k.muted} style={{ margin: 0 }}>{MENU[cur].desc}</p>
        </div>
      </div>
    </div>
  );
}

/** Sai: bấm "Báo cáo" mà trang tên "Tổng hợp hiệu suất"; tab trình duyệt luôn chỉ ghi tên app. */
export function Wrong() {
  return <Screen heading={(i) => MENU[i].other} tabTitle={() => APP} />;
}

/** Đúng: tiêu đề trang và <title> dùng đúng chữ của mục menu vừa bấm. */
export function Right() {
  return <Screen heading={(i) => MENU[i].label} tabTitle={(i) => `${MENU[i].label} · ${APP}`} />;
}
```

Nguồn: [WCAG 2.2 Understanding 2.4.2 Page Titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html) · [NN/g — Navigation: You Are Here](https://www.nngroup.com/articles/navigation-you-are-here/)
