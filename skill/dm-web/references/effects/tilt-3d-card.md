<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# tilt-3d-card — Card nghiêng 3D theo con trỏ (3D tilt card)
Thương hiệu & biểu cảm · expressive · cost medium · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Card dữ liệu nghiêng làm chữ và số méo phối cảnh, khó đọc. Không mang thông tin gì cho công việc. |
| marketing | ◐ restrained | Trưng bày 1 vật có tính vật thể: thẻ thành viên, vé sự kiện, bìa sản phẩm. Một chỗ trên trang, không áp cho lưới card. |
| ecommerce | ◐ restrained | Ảnh hero của sản phẩm sưu tầm/thẻ quà tặng trên desktop. Không áp cho lưới sản phẩm: card nghiêng khi rê chuột qua là nhiễu. |
| fintech | ○ avoid | Trong app thì không. Trang marketing của thẻ (card issuer) là ngoại lệ duy nhất hợp lý, và vẫn nên nghiêng nhẹ ≤6°. |

- **Thông số:** useSpring spring.smooth (~350ms, bounce 0.1); về phẳng cùng spring khi rời; easing spring.smooth; Nghiêng tối đa 8° (rotateX/rotateY); perspective 800px trên wrapper; chỉ pointerType mouse
- **Reduced motion:** Tắt nghiêng: card đứng phẳng. Hover có thể dùng hover-lift (dịch y nhỏ) hoặc chỉ đổi bóng.
- **Liên quan:** `hover-lift`, `magnetic-button`, `cursor-follower`, `parallax-layers`

## Là gì
Card xoay quanh trục X/Y theo vị trí con trỏ, như một tấm thẻ được cầm và nghiêng dưới ánh sáng. Rời chuột thì card trở về phẳng.

## So với bản thuần
**Bản thuần:** Card phẳng, đứng yên. Thông tin đọc được ngay, không méo.

**Có hiệu ứng:** Card nghiêng về phía con trỏ, có chiều sâu. Một tấm thẻ trông như vật thật có thể cầm.

**Tại sao khác:**
- *Gợi vật thể:* phối cảnh 3D và phản ứng với tay làm não xếp card vào nhóm "vật" chứ không phải "hình". Hợp khi sản phẩm chính là một vật (thẻ, vé, bìa).
- *Đánh đổi khả năng đọc:* chữ trên mặt phẳng nghiêng bị co giãn phối cảnh. 8° đã đủ làm số dài khó đọc hơn; 15° là không đọc được.
- *Chuyển động liên tục theo tay:* mọi lần lướt chuột qua đều kéo theo xoay. Xoay là dạng chuyển động dễ gây khó chịu tiền đình nhất.
- *Dấu hiệu "AI slop":* tilt card là hiệu ứng template phổ biến của landing sinh tự động, nhất là trên lưới tính năng. Áp cho card chứa chữ thường mà không có lý do vật thể, nó chỉ thêm nhiễu.

**Khi bản thuần tốt hơn:** Card chứa thông tin cần đọc (giá, số liệu, mô tả), lưới nhiều card, mọi app, và mọi thiết bị cảm ứng, nơi hiệu ứng không tồn tại.

## Khi dùng / khi tránh
- **Dùng:** 1 vật trưng bày duy nhất trên trang: thẻ thành viên, thẻ ngân hàng ở trang giới thiệu, vé, bìa album/sách.
- **Tránh:** lưới card tính năng; card có form/nút bên trong (mục tiêu bấm xoay theo); nghiêng >12°; dùng gyroscope trên mobile (cần quyền, tốn pin, gây chóng mặt khi cầm đi bộ).

## Thông số
- Tối đa 6-8°. `perspective` 600-1000px trên wrapper; nhỏ hơn méo mạnh.
- Đo con trỏ trên wrapper **đứng yên**: rect của card đang xoay thay đổi liên tục và gây rung.
- Chuẩn hoá vị trí 0..1, map bằng `useTransform` sang góc, rồi `useSpring` để mượt và về phẳng khi rời.
- Chỉ `pointerType === "mouse"`. **Không tồn tại trên touch.** Bàn phím focus không kích hoạt nghiêng.
- Lớp "glare" (ánh sáng) nếu có: animate opacity/transform của gradient, không animate `filter`.

## Lỗi thường gặp
- Đặt `perspective` trên chính phần tử xoay thay vì cha: hiệu ứng 3D không đúng hoặc không có.
- Chữ bị mờ khi xoay do rasterization; thêm `will-change: transform` có chừng mực, kiểm trên Safari.
- Chiều xoay ngược trực giác (con trỏ ở trên mà mép dưới lùi ra).
- Quên reset khi `pointerleave`: card kẹt ở góc nghiêng.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất áp dụng hợp lý.
- **iOS / Android / web mobile:** không có hover; không thay bằng gyroscope. iOS có parallax hệ thống cho icon; app tự làm thường bị coi là thừa.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { spring } from "../tokens";
import { Center, useReduced } from "../demo-kit";

/** Nghiêng tối đa 8°. >12° trông như card "lật", chữ khó đọc. */
const MAX_DEG = 8;

// perspective đặt trên wrapper đứng yên: nhỏ = méo mạnh, 800px là vừa cho vật ~220px
const wrap = { perspective: 800, width: 220, height: 132 } as const;
const cardStyle = {
  width: "100%",
  height: "100%",
  borderRadius: 14,
  padding: 16,
  boxSizing: "border-box",
  color: "var(--k-accent-fg)",
  // lint-ui-allow no-default-gradient mặt thẻ ngân hàng là hình minh hoạ vật thể, không phải nền thẻ dữ liệu
  background: "linear-gradient(135deg, var(--k-accent), var(--k-fg))",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxShadow: "0 12px 28px rgb(16 24 40 / .25)",
} as const;

function Face() {
  return (
    <>
      <strong>Thẻ Platinum</strong>
      <span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>•••• 4821</span>
    </>
  );
}

export function Plain() {
  return (
    <Center>
      <div style={wrap}>
        <div style={cardStyle}>
          <Face />
        </div>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Vị trí con trỏ chuẩn hoá 0..1 trong card; 0.5 = giữa (phẳng)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  // Con trỏ ở trên → mép trên lùi ra xa (rotateX dương). Spring làm mượt và kéo về phẳng khi rời.
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_DEG, -MAX_DEG]), spring.smooth);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_DEG, MAX_DEG]), spring.smooth);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return; // chỉ chuột; reduced motion: card đứng yên
    // Đo trên wrapper đứng yên (card đang xoay sẽ cho rect sai)
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <Center>
      <div style={wrap} onPointerMove={onMove} onPointerLeave={reset}>
        <motion.div style={{ ...cardStyle, rotateX, rotateY }}>
          <Face />
        </motion.div>
      </div>
    </Center>
  );
}
```

Nguồn: [Motion — useTransform](https://motion.dev/docs/react-use-transform) · [MDN — perspective](https://developer.mozilla.org/en-US/docs/Web/CSS/perspective) · [WCAG 2.2 — Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
