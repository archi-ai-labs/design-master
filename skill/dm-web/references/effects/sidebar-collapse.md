<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sidebar-collapse — Thu gọn thanh bên (Sidebar collapse)
Điều hướng & chuyển trang · subtle · cost medium · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Thu từ 140–240px về rail 48–64px để nhường chỗ cho bảng. Spring snappy, không nảy; nhãn ẩn ngay khi bắt đầu thu. |
| marketing | ◐ restrained | Ít site marketing có sidebar. Dùng cho docs/portfolio có mục lục; giữ ngắn như SaaS. |
| ecommerce | ◐ restrained | Bộ lọc dạng cột trái trên desktop. Trên mobile bộ lọc nên là sheet/drawer, không phải sidebar thu gọn. |
| fintech | ● recommended | Dashboard nội bộ, back-office. Khi thu gọn phải giữ icon kèm tooltip; không để người dùng đoán icon nghĩa là gì. |

- **Thông số:** spring.snappy (~200ms, bounce 0); nhãn ra dur.xs (100ms), vào dur.sm (150ms) sau delay dur.sm; easing spring.snappy cho layout; nhãn: vào ease.enter, ra ease.exit; Đổi width bằng style + prop layout (FLIP), KHÔNG animate width. Con dùng layout='position' để không méo
- **Reduced motion:** Tắt layout animation (layout={false}): bề rộng đổi tức thì, nhãn chỉ fade.
- **Liên quan:** `drawer-slide`, `accordion-expand`, `tab-indicator-shared`, `recognizable-icons`

## Là gì
Thanh điều hướng bên trái thu từ dạng đầy đủ (icon + nhãn) về dạng rail chỉ còn icon, và ngược lại. Vùng nội dung giãn ra lấp phần trống cùng nhịp. Nút điều khiển là nút tròn có chevron vắt qua giữa mép phải sidebar, trượt theo mép (rule `recognizable-icons`).

## So với bản thuần
**Bản thuần:** Bấm nút tròn ‹ ở giữa mép sidebar thì sidebar co về 48px trong 1 frame, nhãn biến mất, toàn bộ vùng nội dung nhảy sang trái 92px. Mắt mất chỗ đang đọc trong bảng, phải tìm lại cột mình vừa xem.

**Có hiệu ứng:** Nhãn mờ đi trước, rồi sidebar co lại và nội dung trượt theo trong ~200ms. Mắt bám được mép trái của nội dung khi nó di chuyển.

**Tại sao khác:**
- *Liên tục vật thể:* bảng dữ liệu là cùng một vật, chỉ dịch chỗ. Chuyển động cho mắt theo dõi nó; nhảy tức thì làm não coi đó là "màn hình mới" và quét lại từ đầu.
- *Nhân quả:* nút nằm trên mép đang dịch chuyển và trượt theo mép, nên biết ngay rail ở đâu và bấm › chỗ nào để mở lại.
- *Nhãn ẩn trước khi co, hiện sau khi mở:* không bao giờ thấy chữ bị cắt nửa chừng ("Khách h…"), thứ trông như lỗi layout.
- *Spring:* người dùng hay bấm mở–đóng liên tiếp; spring nối tiếp từ vận tốc hiện tại thay vì giật về điểm đầu.

**Khi bản thuần tốt hơn:** Màn hình dữ liệu nặng (bảng 1.000 dòng, biểu đồ canvas): layout animation phải đo và transform cả vùng nội dung, có thể rớt frame; đổi tức thì còn hơn chuyển động giật. Cũng thừa nếu sidebar chỉ thu khi resize cửa sổ (người dùng không chủ động, không cần nhân quả).

## Khi dùng / khi tránh
- **Dùng:** sidebar app SaaS/back-office, mục lục tài liệu, panel thuộc tính bên phải trong editor.
- **Tránh:** mobile (dùng drawer-slide phủ lên trên); sidebar tự thu/mở khi hover (rung liên tục khi chuột đi qua); thu gọn khi sidebar chứa input đang được nhập.

## Thông số
- Bề rộng đổi qua `style={{ width }}`, prop `layout` lo phần animation bằng transform. Không đặt `width` trong `animate`.
- Phần tử con (icon, nút) dùng `layout="position"` để Motion bù scale, không bị kéo méo. Vùng nội dung bên cạnh cũng phải có layout animation; dùng `layout="position"` cho nó (bề rộng đổi ngay, chỉ vị trí trượt), vì `layout` đầy đủ sẽ scale ngang cả bảng/chữ bên trong trong lúc chuyển.
- Nhãn: ra dur.xs khi bắt đầu thu; vào dur.sm sau delay dur.sm khi mở (đợi sidebar gần rộng xong).
- Rail tối thiểu 48px để icon có vùng chạm 32–40px. Thêm `title`/tooltip cho icon khi thu gọn.
- Nút thu gọn: hình dạng, vị trí, nhãn theo rule `recognizable-icons` (nút tròn, chevron ‹ / ›, giữa mép phải, `aria-expanded`, `aria-controls`). Đặt nút ngoài phần tử có `overflow: hidden` để không bị cắt nửa, cho nó `layout="position"` cùng spring để trượt theo mép.

## Lỗi thường gặp
- `animate={{ width }}`: reflow mỗi frame, nội dung bên cạnh tính lại layout 60 lần/giây.
- Layout animation chỉ trên sidebar, quên vùng nội dung: sidebar co mượt nhưng nội dung vẫn nhảy.
- Thiếu `layout="position"` ở con: chữ và icon bị bóp méo theo tỉ lệ co của cha trong lúc chuyển.
- Thiếu `aria-expanded` trên nút thu gọn; trạng thái chỉ thể hiện bằng hình.
- Không lưu trạng thái thu gọn: tải lại trang lại mở, sidebar "nhảy" lúc khởi động.

## Ghi chú nền tảng
- **Web desktop:** chỗ chính của hiệu ứng này. Lưu trạng thái vào localStorage và render đúng trạng thái ngay frame đầu (không animate khi mount).
- **iPadOS/macOS:** sidebar hệ thống ẩn/hiện bằng trượt cả cột, nội dung giãn theo; cùng nguyên tắc liên tục.
- **Android (tablet):** M3 chuyển navigation drawer ↔ navigation rail theo bề rộng màn hình; animation tương tự.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

const nav = [
  { icon: "▦", label: "Tổng quan" },
  { icon: "◧", label: "Hoá đơn" },
  { icon: "◉", label: "Khách hàng" },
  { icon: "⚙", label: "Cài đặt" },
];
const W_OPEN = 140;
const W_CLOSED = 48;

const asideStyle = { flexShrink: 0, display: "flex", flexDirection: "column" as const, gap: 4, padding: 8, background: "var(--k-bg)", borderRight: "1px solid var(--k-line)", overflow: "hidden" };
const itemStyle = { display: "flex", alignItems: "center", gap: 10, height: 32, padding: "0 8px", borderRadius: 6, whiteSpace: "nowrap" as const, fontSize: 13 };
const iconStyle = { width: 16, textAlign: "center" as const, flexShrink: 0 };
// Nút thu gọn theo rule recognizable-icons: nút tròn có viền, chevron, vắt qua giữa mép phải sidebar.
// Nằm NGOÀI <aside> (aside có overflow: hidden) nên không bị cắt nửa.
const TOGGLE = 24;
const toggleStyle = (open: boolean): CSSProperties => ({
  position: "absolute", zIndex: 3, top: "50%", marginTop: -TOGGLE / 2, left: (open ? W_OPEN : W_CLOSED) - TOGGLE / 2,
  width: TOGGLE, height: TOGGLE, padding: 0, borderRadius: "50%", border: "1px solid var(--k-line)",
  background: "var(--k-bg)", color: "var(--k-fg)", font: "600 14px/1 inherit", display: "grid", placeItems: "center",
  cursor: "pointer", boxShadow: "0 1px 3px rgb(16 24 40 / .12)",
});
// Chevron chỉ hướng sidebar sẽ đi: ‹ khi đang mở (thu vào), › khi đang thu (mở ra)
const toggleProps = (open: boolean, sideId: string, onToggle: () => void) => ({
  style: toggleStyle(open),
  "aria-expanded": open,
  "aria-controls": sideId,
  "aria-label": open ? "Thu gọn thanh bên" : "Mở rộng thanh bên",
  onClick: onToggle,
});

function Main() {
  return (
    <div className={k.card} style={{ margin: 12 }}>
      <strong>Doanh thu tháng 11</strong>
      <p className={k.muted}>48,2 tr ₫ · tăng 12% so với tháng 10</p>
    </div>
  );
}

export function Plain() {
  const [open, setOpen] = useState(true);
  const sideId = useId();
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      <aside id={sideId} style={{ ...asideStyle, width: open ? W_OPEN : W_CLOSED }}>
        {nav.map((n) => (
          <div key={n.label} style={itemStyle} title={n.label}>
            <span style={iconStyle}>{n.icon}</span>
            {open && <span>{n.label}</span>}
          </div>
        ))}
      </aside>
      <button {...toggleProps(open, sideId, () => setOpen(!open))}>{open ? "‹" : "›"}</button>
      <div style={{ flex: 1, minWidth: 0 }}><Main /></div>
    </div>
  );
}

export function Animated() {
  const [open, setOpen] = useState(true);
  const reduce = useReduced();
  // Spring snappy: có thể bấm liên tục, spring nối tiếp vận tốc thay vì giật về đầu.
  const layoutT = spring.snappy;
  // Reduced motion: tắt layout animation → đổi bề rộng tức thì (thông tin vẫn đổi, chỉ bỏ chuyển động)
  const box = reduce ? false : true;
  const pos = reduce ? false : "position";
  const sideId = useId();
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      {/* KHÔNG animate width. Đổi width bằng style, prop `layout` đo trước/sau rồi
          tween bằng transform (FLIP) → không reflow mỗi frame. */}
      <motion.aside id={sideId} layout={box} transition={layoutT} style={{ ...asideStyle, width: open ? W_OPEN : W_CLOSED }}>
        {nav.map((n) => (
          // layout="position": icon chỉ dịch vị trí, không bị kéo méo theo scale của sidebar cha
          <motion.div key={n.label} layout={pos} transition={layoutT} style={itemStyle} title={n.label}>
            <span style={iconStyle}>{n.icon}</span>
            <AnimatePresence initial={false}>
              {open && (
                <motion.span
                  // Nhãn hiện SAU khi sidebar đã mở gần xong (delay), ẩn NGAY khi bắt đầu thu → không bao giờ thấy chữ bị cắt
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: dur.sm, ease: ease.enter, delay: reduce ? 0 : dur.sm } }}
                  exit={{ opacity: 0, transition: { duration: dur.xs, ease: ease.exit } }}
                >
                  {n.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.aside>
      {/* Nút tròn trượt cùng mép sidebar (layout="position", cùng spring) → luôn nằm trên ranh giới đang dịch chuyển */}
      <motion.button layout={pos} transition={layoutT} {...toggleProps(open, sideId, () => setOpen(!open))}>{open ? "‹" : "›"}</motion.button>
      {/* Vùng nội dung cũng có layout để trượt cùng nhịp với sidebar thay vì nhảy.
          "position": chỉ animate vị trí; bề rộng đổi ngay → card không bị kéo méo theo scale. */}
      <motion.div layout={pos} transition={layoutT} style={{ flex: 1, minWidth: 0 }}>
        <Main />
      </motion.div>
    </div>
  );
}
```

Nguồn: [Motion — Layout animation](https://motion.dev/docs/react-layout-animations) · [Apple HIG — Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) · [Material 3 — Navigation rail](https://m3.material.io/components/navigation-rail/overview)
