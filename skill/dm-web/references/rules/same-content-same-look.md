<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# same-content-same-look — Cùng loại nội dung, cùng cách thể hiện trên mọi trang
Phong cách, chống na ná · Hướng dẫn sử dụng (usage guideline) · bắt buộc

> Nội dung cùng loại (bước, hỏi đáp, thẻ, đầu phần) thể hiện cùng một cách trên mọi trang; đổi một trang thì đổi mọi chỗ cùng loại trong lần đó. Kiểu vẽ đã chọn (vd. vẽ tay) áp cho tranh, icon, nút, ảnh bài viết và video.

Người dùng: “tôi k muốn những sản phẩm sau thiết kế không đồng bộ thế này”

- **Liên quan:** `consistent-placement`, `illustration-beside-text`


## Quy tắc
- Cùng loại nội dung thì cùng component, cùng kiểu tranh và icon, cùng mức chi tiết ở mọi trang. Vd. các bước ở trang chủ có tranh thì các bước ở trang giá và trang giới thiệu cũng có tranh.
- Người dùng duyệt một kiểu mới ở một trang: **tìm mọi chỗ cùng loại trong sản phẩm và đổi trong cùng lần làm**. Chưa đổi được chỗ nào thì nói rõ chỗ đó, không im lặng.
- Làm phần mới thì xem trang khác đã có phần cùng loại chưa; có rồi thì dùng lại component đó, không dựng kiểu thứ hai.
- Tranh, icon là một phần của kiểu: component dùng chung nên **bắt buộc** nhận tranh (kiểu dữ liệu không cho bỏ trống), để trang mới không thể thiếu.
- Nội dung tranh đổi theo trang (hỏi về giá thì vẽ chuyện giá), cách vẽ giữ nguyên.
- **Một thương hiệu, một kiểu vẽ.** Khi dự án chọn một kiểu vẽ riêng (vẽ tay, nét chì, màu sáp…), kiểu đó áp cho mọi loại hình trong cùng khu: tranh, icon, nút, ảnh bài viết, và video của thương hiệu. Đổi kiểu thì liệt kê mọi loại hình đang có rồi đổi hết trong một lần.
- Ảnh và video cùng nội dung thì xuất từ cùng một nguồn vẽ (vd. ảnh trong bài lấy từ chính cảnh của video), để hai bản không lệch nhau.
- **Kiểu vẽ tay là tuỳ chọn, không phải mặc định.** Nó hợp phần công khai của sản phẩm cho trẻ em, trang marketing, thương hiệu có tranh vẽ tay. App làm việc, SaaS, fintech giữ nét sạch. Dự án chọn kiểu nào thì ghi trong DESIGN.md.

## Vì sao
Một trang được làm đẹp còn trang bên cạnh để kiểu cũ thì cả sản phẩm trông như ghép từ nhiều nơi. Người dùng phải đi từng trang và nhắc lại cùng một góp ý, trong khi ý đó đã được duyệt từ lần đầu.

## Sai và đúng
**Sai:** Trang chủ kể ba bước bằng ba ô tranh. Trang giá cũng có ba bước nhưng chỉ là ba số nối bằng một đường kẻ.
**Đúng:** Cả hai trang kể ba bước bằng cùng kiểu ô tranh, tên bước nằm dưới. Tranh khác nhau theo nội dung từng trang.
**Tại sao khác:** Người xem nhận ra ngay đây là cùng một sản phẩm, và chỉ cần học cách đọc một lần.

## Ngoại lệ
- Khu làm việc (quản trị, bảng điều khiển) và trang giới thiệu được khác kiểu khi DESIGN.md ghi rõ hai khu; trong mỗi khu vẫn phải cùng một cách.
- Bản thử để người dùng chọn phong cách: đổi một trang trước, chọn xong thì áp cho mọi trang.
- Đã chọn vẽ tay cho phần công khai: khu đăng nhập, quản trị vẫn giữ nút phẳng, icon nét sạch. Chữ thân bài vẫn dùng font dễ đọc, không dùng chữ viết tay.

## Cách kiểm
- Liệt kê mọi trang cùng khu (vd. các mục trên menu) và mọi phần cùng loại với phần vừa sửa.
- Chụp các trang đó ở cùng bề rộng, xếp cạnh nhau: không trang nào còn kiểu cũ.
- Tìm trong code: mỗi loại nội dung chỉ có một component, không có hai component cùng việc.
- Dự án có kiểu vẽ riêng: xếp tranh, icon, nút, ảnh bài viết và một khung video của khu công khai cạnh nhau: cùng một kiểu vẽ.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties, ReactNode } from "react";
import { k } from "../demo-kit";

const PAGES = [
  { title: "Trang chủ", steps: ["Nhận bài", "Làm bài", "Góp ý"], colors: ["#fdf3dc", "#dff0f7", "#e6f3dd"] },
  { title: "Bảng giá", steps: ["Đăng ký", "Trao đổi", "Bắt đầu"], colors: ["#f9e2d6", "#e9e2f6", "#fdf3dc"] },
];
const SHAPES = ["M14 12h20v24H14zM18 19h12M18 25h9", "M12 34l4-9 14-14 5 5-14 14zM27 14l5 5", "M10 12h28v18H24l-8 7v-7h-6z"];

const page: CSSProperties = { display: "grid", gap: 10, padding: 12 };
const steps: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: 0, padding: 0, listStyle: "none", fontSize: 12 };

/** Các bước có tranh: tranh trên, tên bước dưới. */
function PictureSteps({ items, colors }: { items: string[]; colors: string[] }) {
  return (
    <ol style={steps}>
      {items.map((name, i) => (
        <li key={name} style={{ display: "grid", gap: 4, justifyItems: "center" }}>
          <svg viewBox="0 0 48 48" aria-hidden="true" style={{ width: "100%", height: 44, borderRadius: 8, background: colors[i] }}>
            <path d={SHAPES[i]} fill="#fff" stroke="var(--k-fg)" strokeWidth={2} strokeLinejoin="round" />
          </svg>
          {name}
        </li>
      ))}
    </ol>
  );
}

/** Các bước chỉ có số và đường kẻ. */
function NumberSteps({ items }: { items: string[] }) {
  return (
    <ol style={steps}>
      {items.map((name, i) => (
        <li key={name} style={{ display: "grid", gap: 4, justifyItems: "center", borderTop: "2px solid var(--k-line)", paddingTop: 6 }}>
          <span className={k.badge}>{i + 1}</span>
          {name}
        </li>
      ))}
    </ol>
  );
}

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={k.card} style={page} aria-label={title}>
      <h3 style={{ margin: 0, fontSize: 13 }}>{title}</h3>
      {children}
    </section>
  );
}

/** Sai: trang chủ có tranh, bảng giá cùng loại nội dung mà chỉ có số và đường kẻ. */
export function Wrong() {
  return (
    <div style={{ display: "grid", gap: 8, padding: 10 }}>
      <Page title={PAGES[0].title}>
        <PictureSteps items={PAGES[0].steps} colors={PAGES[0].colors} />
      </Page>
      <Page title={PAGES[1].title}>
        <NumberSteps items={PAGES[1].steps} />
      </Page>
    </div>
  );
}

/** Đúng: hai trang dùng cùng một component, tranh đổi theo nội dung. */
export function Right() {
  return (
    <div style={{ display: "grid", gap: 8, padding: 10 }}>
      {PAGES.map((p) => (
        <Page key={p.title} title={p.title}>
          <PictureSteps items={p.steps} colors={p.colors} />
        </Page>
      ))}
    </div>
  );
}
```

Nguồn: [NN/g — 10 Usability Heuristics (#4 Consistency and Standards)](https://www.nngroup.com/articles/ten-usability-heuristics/)
