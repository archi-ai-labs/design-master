<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sentence-case — Viết hoa kiểu câu, không in hoa cả câu
Ngôn ngữ & chữ · Nội dung & chữ (content design) · nên

> Tiêu đề, nút, tab, nhãn, thông báo viết hoa kiểu câu: chỉ hoa chữ đầu và tên riêng ("Tạo bài mới"). Không viết Hoa Mọi Chữ, không IN HOA cả câu, kể cả bằng text-transform.

- **Liên quan:** `action-button-labels`, `one-ui-language`, `plain-words`


## Quy tắc
- Mọi chữ giao diện viết hoa kiểu câu: chỉ hoa **chữ cái đầu** và **tên riêng**. "Lịch đăng bài", "Tạo bài mới", "Đã lên lịch".
- Không viết hoa chữ đầu mọi từ ("Tạo Bài Mới", "Đã Lên Lịch").
- Không IN HOA cả câu hay cả nhãn ("LỊCH ĐĂNG BÀI", "LƯU THÀNH CÔNG"). Tính cả `text-transform: uppercase` trong CSS.
- Giữ nguyên cách viết của tên riêng và viết tắt: TikTok, YouTube, IELTS, KPI, SEO.
- Cần nhấn tiêu đề nhóm thì dùng cỡ chữ, độ đậm, màu xám, không dùng in hoa.

## Vì sao
Chữ in hoa toàn bộ khó đọc hơn, và viết hoa mọi chữ làm câu trông như tên riêng. GOV.UK ghi rõ không dùng chữ in hoa cho khối chữ lớn vì "khá khó đọc", và yêu cầu luôn viết hoa kiểu câu, kể cả tiêu đề trang. Tiếng Việt in hoa còn dồn dấu sát nhau ("ĐÃ LÊN LỊCH"), càng khó đọc ở cỡ chữ nhỏ.

## Sai và đúng
**Sai:** Trang lịch đăng có tiêu đề "LỊCH ĐĂNG BÀI", nút "+ TẠO BÀI MỚI", tab "Đã Lên Lịch" / "Bản Nháp", nhãn nhóm "BÀI SẮP ĐĂNG".
**Đúng:** Cùng trang: "Lịch đăng bài", "+ Tạo bài mới", "Đã lên lịch" / "Bản nháp", "Bài sắp đăng" in đậm màu xám. "TikTok" và "IELTS" giữ nguyên.
**Tại sao khác:** Mắt đọc theo hình dạng chữ quen thuộc nên đọc nhanh hơn. Chữ hoa chỉ còn ở tên riêng, nên nhìn là biết đó là tên.

## Ngoại lệ
- Tên riêng, thương hiệu, viết tắt: viết đúng như gốc.
- Ô nhập mã (mã giảm giá, mã xác nhận) có thể hiện chữ in hoa vì giá trị vốn in hoa.
- Huy hiệu một hai ký tự (ví dụ "MỚI" rất ngắn): chấp nhận được nếu dự án ghi rõ trong DESIGN.md.

## Cách kiểm
- Tìm `text-transform: uppercase` và `uppercase` (Tailwind) trong code: mỗi chỗ phải là ngoại lệ ở trên.
- Đọc mọi tiêu đề, nút, tab: chỉ chữ đầu và tên riêng viết hoa.
- Tìm các chuỗi giao diện viết hoa toàn bộ dài hơn 4 ký tự mà không phải viết tắt.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

type Copy = { title: string; create: string; tabs: [string, string]; group: string; upper: boolean };

const posts = [
  { title: "Ra mắt khoá IELTS", meta: "TikTok · 19:30" },
  { title: "Video hậu trường lớp học", meta: "YouTube · 20:00" },
];

function Page({ c }: { c: Copy }) {
  return (
    <div style={{ padding: 14, display: "grid", gap: 10, alignContent: "start" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>{c.title}</h2>
        <button type="button" className={k.btn} style={{ background: "var(--k-fg)", padding: "7px 12px", fontSize: 13 }}>{c.create}</button>
      </div>
      <div role="tablist" aria-label="Lọc bài" style={{ display: "flex", gap: 6 }}>
        {c.tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={i === 0} className={k.chip}
            style={i === 0 ? { background: "var(--k-fg)", color: "#fff", borderColor: "var(--k-fg)" } : undefined}>{t}</button>
        ))}
      </div>
      <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "var(--k-muted)", textTransform: c.upper ? "uppercase" : undefined, letterSpacing: c.upper ? ".04em" : undefined }}>{c.group}</h3>
      <ul className={k.list}>
        {posts.map((p) => (
          <li key={p.title} className={k.card} style={{ padding: "8px 12px", display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span>{p.title}</span><span style={{ fontSize: 12, color: "var(--k-muted)" }}>{p.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Sai: tiêu đề và nút IN HOA, tab Hoa Mọi Chữ, nhãn nhóm in hoa bằng text-transform. */
export function Wrong() {
  return <Page c={{ title: "LỊCH ĐĂNG BÀI", create: "+ TẠO BÀI MỚI", tabs: ["Đã Lên Lịch", "Bản Nháp"], group: "Bài sắp đăng", upper: true }} />;
}

/** Đúng: hoa kiểu câu ở mọi chỗ; tên riêng (TikTok, IELTS) giữ nguyên; nhãn nhóm nhấn bằng đậm + xám. */
export function Right() {
  return <Page c={{ title: "Lịch đăng bài", create: "+ Tạo bài mới", tabs: ["Đã lên lịch", "Bản nháp"], group: "Bài sắp đăng", upper: false }} />;
}
```

Nguồn: [GOV.UK — A to Z style guide: Capitalisation](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/) · [GOV.UK Design System — Button: sentence case](https://design-system.service.gov.uk/components/button/)
