<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# header-shrink — Header gọn lại khi cuộn (Header shrink on scroll)
Theo cuộn (scroll-driven) · subtle · cost medium · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Trang danh sách/chi tiết có header lớn (tiêu đề + mô tả): gọn từ 88px còn 52px trả lại 36px (khoảng một dòng bảng) cho nội dung; đáng kể trên laptop 13 inch và mobile. |
| marketing | ● recommended | Header trang chủ cao có logo lớn gọn lại thành thanh mảnh. Không ẩn hẳn CTA chính khi gọn. |
| ecommerce | ● recommended | Mobile: giữ ô tìm kiếm và giỏ hàng trong phần dính, chỉ để banner/eyebrow cuộn khuất. |
| fintech | ● recommended | Kiểu large title của iOS cho màn tài khoản. Số dư không nằm trong phần bị thu nhỏ; chỉ thu tiêu đề. |

- **Thông số:** Không có duration: scale/opacity gắn scrollY trong 36px đầu (scroll-linked); easing Tuyến tính theo vị trí cuộn; Header sticky top = -(cao đầy - cao gọn) = -36px; tiêu đề scale 1 → 0.8 (transformOrigin trái); eyebrow opacity 1 → 0; viền đáy hiện khi đã gọn
- **Reduced motion:** Header vẫn gọn lại (cuộn native), bỏ scale tiêu đề, chỉ giữ đổi opacity.
- **Liên quan:** `scroll-progress-bar`, `parallax-layers`, `sticky-scrollytelling`

## Là gì
Header ở đầu trang cao (tiêu đề lớn, dòng phụ). Khi bắt đầu cuộn, nó gọn lại thành thanh mảnh: dòng phụ mờ đi, tiêu đề thu nhỏ, viền đáy xuất hiện. Phần gọn vẫn dính trên cùng.

## So với bản thuần
**Bản thuần:** Header 88px dính trên cùng suốt quá trình cuộn. Trong khung 220px, nó chiếm 40% chiều cao mãi mãi; chỉ còn ~3 dòng dữ liệu thấy được. Hoặc (một kiểu bản thuần khác) header cuộn mất hẳn, người dùng mất tiêu đề và nút Tạo.

**Có hiệu ứng:** Ở đầu trang header đầy đủ, rõ ngữ cảnh. Sau 36px cuộn, nó còn 52px: tiêu đề vẫn đọc được, nút Tạo vẫn ở đó, thêm ~1 dòng dữ liệu.

**Tại sao khác:**
- *Phân cấp theo ngữ cảnh:* ở đầu trang người dùng cần định hướng ("mình ở đâu"), nên tiêu đề lớn. Khi đã cuộn, họ đang làm việc với nội dung, nên nội dung được nhường chỗ. Header đổi vai trò theo hành vi.
- *Liên tục vật thể:* tiêu đề co lại tại chỗ thay vì biến mất rồi xuất hiện bản nhỏ ở chỗ khác. Mắt biết đó vẫn là cùng một tiêu đề.
- *Gắn cuộn, không theo thời gian:* tay cuộn bao nhiêu thì header gọn bấy nhiêu, dừng giữa chừng thì đứng giữa chừng. Người dùng điều khiển, nên không có cảm giác "tự nhiên giật".
- *Viền đáy xuất hiện khi gọn:* báo hiệu "có nội dung đang trượt bên dưới", mà ở đầu trang thì không cần.

**Khi bản thuần tốt hơn:** Header vốn đã thấp (≤56px): không có gì để thu. Trang ngắn không cuộn quá một màn. Và trên trang đọc dài, NN/g khuyên header dính càng nhỏ càng tốt hoặc chỉ hiện lại khi cuộn ngược lên; một header chiếm chỗ dù đã gọn vẫn là chi phí.

## Khi dùng / khi tránh
- **Dùng:** màn danh sách/chi tiết có tiêu đề lớn (kiểu iOS large title), trang chủ có header cao, app mobile có top app bar.
- **Tránh:** animate `height` của header (reflow, nội dung bên dưới nhảy theo); thu nhỏ chữ dưới ~14px; ẩn điều hướng chính hoặc ô tìm kiếm khi gọn.

## Thông số
- Không animate chiều cao: header cao cố định, `position: sticky; top: -(FULL - COMPACT)`. Phần chênh tự cuộn khuất theo trình duyệt.
- Mọi giá trị map trong đúng quãng [0, FULL - COMPACT] của `scrollY`: tiêu đề `scale` 1 → 0.8, `transformOrigin: 0% 50%`; dòng phụ opacity 1 → 0 trong 60% đầu quãng.
- Viền/bóng: animate opacity của một lớp riêng, không animate `boxShadow`.
- Container cuộn đặt `padding: 0` (hoặc tính padding vào `top`), nếu không header dính lệch.

## Lỗi thường gặp
- Đổi giữa hai trạng thái bằng ngưỡng (scrollY > 50 → class compact) mà animate theo thời gian: cuộn quanh ngưỡng làm header giật qua lại. Hoặc dùng scroll-linked, hoặc thêm hysteresis.
- Animate `height`/`padding` header: nội dung bên dưới nhảy, gây cuộn ngược, có thể tạo vòng lặp rung.
- `transformOrigin` mặc định (giữa): tiêu đề trôi vào giữa khi co.
- Quên phần dính phải chứa hành động chính: người dùng phải cuộn ngược lên để bấm Tạo.

## Ghi chú nền tảng
- **iOS:** large title của UINavigationBar làm đúng việc này (tiêu đề lớn cuộn khuất, tiêu đề nhỏ hiện ở thanh). Web mô phỏng nên tôn trọng cùng ngưỡng.
- **Android:** M3 top app bar (medium/large) thu gọn theo cuộn qua `exitUntilCollapsed`, cùng nguyên tắc scroll-linked.
- **Web mobile:** cân nhắc kiểu ẩn khi cuộn xuống, hiện khi cuộn lên để tối đa diện tích; nhưng đừng kết hợp cả hai kiểu.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { k, sampleItems, useReduced } from "../demo-kit";

// Header cao 88px, gọn lại còn 52px. Phần chênh (36px) KHÔNG animate height:
// header là sticky với top âm → 36px trên cùng tự cuộn khuất theo trình duyệt (0 reflow).
const FULL = 88;
const COMPACT = 52;
const COLLAPSE = FULL - COMPACT;

const rows = [...sampleItems, ...sampleItems.map((r) => ({ ...r, id: r.id + 10 }))];

const headerStyle = {
  position: "sticky" as const,
  zIndex: 1,
  height: FULL,
  boxSizing: "border-box" as const,
  padding: "0 16px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "flex-end",
  background: "var(--k-bg)",
};

function List() {
  return (
    <ul className={k.list} style={{ padding: 16 }}>
      {rows.map((r) => (
        <li key={r.id} className={k.card} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{r.title}</span>
          <span className={k.muted}>{r.meta}</span>
        </li>
      ))}
    </ul>
  );
}

export function Plain() {
  // Header cố định 88px: luôn chiếm 40% chiều cao khung 220px
  return (
    <div className={k.scroller} style={{ padding: 0 }}>
      <header style={{ ...headerStyle, top: 0, borderBottom: "1px solid var(--k-line)" }}>
        <p className={k.muted}>Tháng 11 · 8 hoá đơn</p>
        <div style={{ height: COMPACT, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Hoá đơn</h2>
          <button className={k.btn}>Tạo</button>
        </div>
      </header>
      <List />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  // scrollY tính bằng px trong container của demo (không phải window)
  const { scrollY } = useScroll({ container: ref });
  // Tiêu đề thu nhỏ đúng trong quãng 36px header đang gọn lại — gắn cuộn nên tự "dừng" khi người dùng dừng.
  // Reduced motion: bỏ scale (header vẫn gọn lại vì đó là cuộn native), chỉ giữ đổi opacity.
  const titleScale = useTransform(scrollY, [0, COLLAPSE], reduce ? [1, 1] : [1, 0.8]);
  const eyebrowOpacity = useTransform(scrollY, [0, COLLAPSE * 0.6], [1, 0]);
  // Viền đáy chỉ hiện khi header đã gọn: báo "nội dung đang cuộn bên dưới"
  const lineOpacity = useTransform(scrollY, [COLLAPSE - 8, COLLAPSE], [0, 1]);

  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      <header style={{ ...headerStyle, top: -COLLAPSE }}>
        <motion.p className={k.muted} style={{ opacity: eyebrowOpacity }}>Tháng 11 · 8 hoá đơn</motion.p>
        <div style={{ height: COMPACT, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* transformOrigin trái: chữ co về phía mép, không trôi vào giữa */}
          <motion.h2 style={{ margin: 0, fontSize: 22, scale: titleScale, transformOrigin: "0% 50%" }}>Hoá đơn</motion.h2>
          <button className={k.btn}>Tạo</button>
        </div>
        <motion.div
          aria-hidden
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 1, background: "var(--k-line)", opacity: lineOpacity }}
        />
      </header>
      <List />
    </div>
  );
}
```

Nguồn: [NN/g — Sticky Headers: 5 Ways to Make Them Better](https://www.nngroup.com/articles/sticky-headers/) · [Motion — useScroll](https://motion.dev/docs/react-use-scroll) · [Material 3 — Top app bar](https://m3.material.io/components/top-app-bar/overview)
