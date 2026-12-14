<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# touch-target-size — Vùng bấm đủ lớn
Điều khiển & nhận biết · Hướng dẫn sử dụng (usage guideline) · cố định (DESIGN.md không ghi đè được)

> Mọi nút, link, ô chọn có vùng bấm ≥ 24×24 px (WCAG 2.5.8); màn cảm ứng nhắm 44×44 pt. Không phóng to nút, chỉ nới vùng bấm: nút nhìn vẫn nhỏ gọn, một lớp vô hình (::before) phủ rộng ra để nhận cú bấm.

- **Liên quan:** `icon-first`, `delete-on-item`, `recognizable-icons`, `visible-focus`, `gesture-has-alternative`


## Quy tắc
- **Không phóng to nút, chỉ nới vùng bấm.** Nút giữ cỡ nhìn nhỏ gọn; phần nhận cú bấm là một lớp vô hình phủ rộng hơn nút.
- Cách làm: nút `position: relative`, thêm `::before` (hoặc `::after`) `content: ""; position: absolute; inset: -12px`. Bấm vào lớp đó là bấm vào nút. Không thêm nền, viền hay padding nhìn thấy được.
- Mọi đích bấm (nút chỉ có icon, link đứng riêng, checkbox, chip) có vùng bấm **≥ 24×24 px**. Đây là mức tối thiểu, bắt buộc.
- Giao diện dùng trên điện thoại, máy tính bảng: nhắm **44×44 pt**, là cỡ mặc định Apple đưa cho iOS/iPadOS. Không xuống dưới 28×28 pt, cỡ tối thiểu Apple đưa ra.
- Hai nút đứng gần nhau (sửa, xoá trên cùng dòng): vùng bấm của chúng chạm mép nhau nhưng không chồng lên nhau. Muốn mỗi vùng đủ 44 px thì để hai icon cách nhau đủ (icon 20 px cách 24 px), chứ không phóng to icon.
- Nút nhỏ hơn 24 px mà không nới được vùng bấm chỉ chấp nhận khi có khoảng trống quanh nó: vòng tròn đường kính 24 px đặt giữa nút không chạm nút khác.

## Vì sao
Nút nhỏ làm người dùng bấm trượt hoặc bấm nhầm sang nút bên cạnh, nhất là trên điện thoại, khi run tay hay khi đang di chuyển. Bấm nhầm ✕ thay vì ✎ rất khó chịu, kể cả khi có dialog xác nhận. Ngón tay cần một vùng đủ rộng, nhưng mắt không cần nút to: phóng to nút làm giao diện thô, còn nới vùng bấm vô hình thì không ai thấy.

## Sai và đúng
**Sai:** Hai bài trong lịch đăng, mỗi dòng có ✎ và ✕ cỡ 20×20 px, cách nhau 2 px. Viền chấm cho thấy vùng bấm chỉ bằng cái icon.
**Đúng:** Cùng hai dòng, ✎ và ✕ nhìn vẫn 20×20 px, không nền, không phóng to. Viền chấm cho thấy vùng bấm vô hình 44×44 px quanh mỗi nút, hai vùng chạm mép nhau mà không chồng lên nhau.
**Tại sao khác:** Mắt thấy hai nút nhỏ gọn như cũ, nhưng ngón tay có chỗ đặt. Viền chấm chỉ để minh hoạ; code thật vùng bấm vô hình.

## Ngoại lệ
- Link nằm trong câu văn: cỡ do dòng chữ quyết định, được miễn.
- Cùng chức năng đã có một nút khác đủ lớn trên trang: nút nhỏ được miễn.
- Điều khiển để nguyên kiểu mặc định của trình duyệt (tác giả không chỉnh) được miễn.
- Bản đồ, bản vẽ cần đúng vị trí điểm (ghim trên bản đồ) được miễn.
- Màn chỉ dùng chuột (công cụ quản trị trên máy bàn): đạt 24 px là đủ, 44 pt là khuyến nghị cho màn cảm ứng.

## Cách kiểm
- So nút với thiết kế: cỡ nhìn thấy không đổi, không thêm nền hay padding nhìn thấy được.
- DevTools › chọn `::before` của từng nút chỉ có icon: kích thước ≥ 24×24 (màn cảm ứng ≥ 44×44). Hộp của chính nút có thể nhỏ hơn.
- Tạm thêm `outline: 1px dashed` cho `::before`: vùng bấm của hai nút cạnh nhau không chồng lên nhau, và không đè lên nút hay link khác.
- Bật giả lập điện thoại, chạm vào mép giữa hai nút: chỉ một nút phản hồi.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import { k } from "../demo-kit";

const POSTS = [
  { title: "Bài ra mắt khoá học", meta: "Facebook · 9:00 thứ Hai" },
  { title: "Video hậu trường", meta: "TikTok · 19:30 thứ Tư" },
];
const ICON = 20; // cỡ NHÌN THẤY của nút: Sai và Đúng như nhau

/**
 * Vùng bấm vô hình: ::before phủ ra ngoài nút. Bấm vào ::before = bấm vào nút.
 * Nút 20 px + 12 px mỗi phía = 44×44. Hai nút cách nhau 24 px để hai vùng bấm chạm mép, không chồng lên nhau.
 * Viền chấm chỉ để người duyệt THẤY vùng bấm; code thật bỏ dòng outline.
 */
const CSS = `
.tt-hit { position: relative; }
.tt-hit::before { content: ""; position: absolute; inset: var(--hit-out); border-radius: 2px;
  outline: 1px dashed rgb(47 91 234 / .4); outline-offset: -1px; }
`;

function Rows({ out, gap }: { out: number; gap: number }) {
  const btn = { width: ICON, height: ICON, padding: 0, border: 0, borderRadius: 4, background: "transparent", fontSize: 15, lineHeight: 1, cursor: "pointer", display: "inline-grid", placeItems: "center", flex: "none", "--hit-out": `-${out}px` } as const;
  return (
    <div style={{ padding: 16, display: "grid", gap: 10, alignContent: "start" }}>
      <style>{CSS}</style>
      <ul className={k.list}>
        {POSTS.map((p) => (
          <li key={p.title} className={k.card} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px" }}>
            <span style={{ flex: 1, display: "grid" }}>
              <span style={{ fontWeight: 600 }}>{p.title}</span>
              <span className={k.muted}>{p.meta}</span>
            </span>
            <span style={{ display: "flex", gap }}>
              <button type="button" className="tt-hit" aria-label={`Sửa ${p.title}`} title={`Sửa ${p.title}`} style={{ ...btn, color: "var(--k-muted)" }}>✎</button>
              <button type="button" className="tt-hit" aria-label={`Xoá ${p.title}`} title={`Xoá ${p.title}`} style={{ ...btn, color: "var(--k-danger)" }}>✕</button>
            </span>
          </li>
        ))}
      </ul>
      <p className={k.muted} style={{ margin: 0 }}>Viền chấm = vùng bấm được (thật ra vô hình)</p>
    </div>
  );
}

/** Sai: vùng bấm chỉ bằng cái icon, 20×20 px, hai nút cách nhau 2 px. Ngón tay chạm trúng cả hai. */
export function Wrong() {
  return <Rows out={0} gap={2} />;
}

/** Đúng: nút nhìn vẫn 20×20 px, không phóng to; chỉ vùng bấm vô hình (::before) nới ra 44×44 px. */
export function Right() {
  return <Rows out={12} gap={24} />;
}
```

Nguồn: [WCAG 2.2 Understanding 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Apple HIG — Accessibility (Mobility: control size)](https://developer.apple.com/design/human-interface-guidelines/accessibility)
