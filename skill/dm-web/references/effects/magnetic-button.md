<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# magnetic-button — Nút hút theo con trỏ (Magnetic button)
Thương hiệu & biểu cảm · expressive · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Nút di chuyển làm giảm độ chính xác khi bấm và không mang thông tin gì. Công cụ làm việc cần nút đứng yên. |
| marketing | ◐ restrained | Một CTA chính trên hero của site agency/portfolio, khi thương hiệu cần cảm giác vui tay. Không áp cho mọi nút. |
| ecommerce | ○ avoid | Phần lớn traffic là mobile, không có hover. Trên desktop, nút Thêm vào giỏ trôi đi làm chậm thao tác chính. |
| fintech | ○ avoid | Nút xác nhận chuyển tiền phải đứng yên, chắc chắn. Kể cả trên trang marketing, nó đọc ra là thiếu nghiêm túc. |

- **Thông số:** useSpring theo spring.smooth (~350ms, bounce 0.1); về tâm cùng spring khi rời vùng; easing spring.smooth; Lực hút 0.3 khoảng cách từ tâm (≤0.4); vùng hút rộng hơn nút ~28px; chỉ pointerType mouse
- **Reduced motion:** Tắt hoàn toàn: nút đứng yên. Hover vẫn có đổi màu/hover-lift tiêu chuẩn.
- **Liên quan:** `hover-lift`, `press-scale`, `cursor-follower`, `tilt-3d-card`

## Là gì
Khi con trỏ tới gần, nút trượt một phần quãng đường về phía con trỏ như bị nam châm hút; rời vùng thì bật về chỗ cũ.

## So với bản thuần
**Bản thuần:** Nút đứng yên. Hover đổi màu (hoặc không). Người dùng di chuột tới, bấm, xong.

**Có hiệu ứng:** Nút "đón" con trỏ, nghiêng về phía nó vài pixel và theo con trỏ trong vùng hút. Trông sống và vui tay.

**Tại sao khác:**
- *Phản hồi trước khi chạm:* nút phản ứng từ lúc con trỏ còn cách nó vài chục pixel, tạo cảm giác vật lý, có trọng lượng.
- *Không mang thông tin:* khác hover-lift (báo "bấm được"), magnetic không nói thêm gì về chức năng. Giá trị của nó là cá tính thương hiệu, không phải khả dụng.
- *Chi phí khả dụng:* mục tiêu bấm di chuyển trong lúc người dùng nhắm. Theo định luật Fitts, nhắm vào vật đang động chậm hơn và dễ trượt hơn, nhất là với người run tay.
- *Dấu hiệu "AI slop":* magnetic button là một trong những hiệu ứng template phổ biến nhất của landing page sinh tự động. Dùng mặc định, không có lý do thương hiệu, trang trông như mọi trang khác.

**Khi bản thuần tốt hơn:** Gần như mọi nơi: app, form, nút phụ, nút trong danh sách. Và luôn luôn trên thiết bị cảm ứng, nơi hiệu ứng này không tồn tại.

## Khi dùng / khi tránh
- **Dùng:** 1 CTA chính trên hero của site có cá tính thương hiệu rõ (agency, studio, portfolio), khi đội thiết kế chủ đích chọn nó.
- **Tránh:** nhiều nút trên cùng trang; nút trong form; nút hành động nguy hiểm; mọi app làm việc; dùng thay cho hover state rõ ràng.

## Thông số
- Lực hút 0.2-0.35 lần khoảng cách. >0.4 nút như "chạy theo" con trỏ, mất vị trí cố định.
- Đo vị trí trên wrapper **đứng yên**, di chuyển phần tử bên trong. Đo trên chính nút đang chạy gây vòng phản hồi rung.
- Lọc `e.pointerType === "mouse"`. **Không tồn tại trên touch:** ngón tay không có trạng thái "ở gần".
- `useSpring` cho cả hai chiều để chuyển động mượt và về tâm tự nhiên khi rời vùng.

## Lỗi thường gặp
- Áp cho mọi nút trên trang: trang như đang trôi, không có điểm nhấn.
- Nút chạy ra khỏi vùng con trỏ → `pointerleave` → bật về → con trỏ lại vào: vòng giật. Vùng hút phải chứa trọn quãng nút đi được.
- Chữ trong nút di chuyển khác tốc độ nút (parallax trong nút): nhìn đẹp trên Dribbble, khó đọc khi dùng.
- Quên tắt khi `prefers-reduced-motion`.

## Ghi chú nền tảng
- **Web desktop:** chỉ nơi này có ý nghĩa. Bọc bằng `@media (hover: hover) and (pointer: fine)` nếu làm bằng CSS.
- **Web mobile / iOS / Android:** không áp dụng. Dùng press-scale cho phản hồi chạm.
- **Bàn phím:** focus không kích hoạt magnetic; đảm bảo focus ring rõ ràng thay thế.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { spring } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

/** Nút đi theo 30% khoảng cách từ tâm tới con trỏ. >0.4 trông như nút "chạy trốn". */
const PULL = 0.3;
// Vùng hút rộng hơn nút một chút (padding trên wrapper đứng yên)
const zone = { padding: 28, borderRadius: 16 } as const;

export function Plain() {
  return (
    <Center>
      <div style={zone}>
        <button className={k.btn}>Bắt đầu dự án</button>
      </div>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Spring làm mượt: con trỏ giật thì nút vẫn trôi êm; rời vùng thì spring kéo về tâm
  const x = useSpring(mx, spring.smooth);
  const y = useSpring(my, spring.smooth);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    // Chỉ chuột: trên cảm ứng không có hover, ngón tay chạm là bấm luôn
    if (reduce || e.pointerType !== "mouse") return;
    // Đo trên wrapper ĐỨNG YÊN, không đo trên nút đang di chuyển (tránh vòng phản hồi gây rung)
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * PULL);
    my.set((e.clientY - (r.top + r.height / 2)) * PULL);
  }
  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <Center>
      <div style={zone} onPointerMove={onMove} onPointerLeave={reset}>
        <motion.button className={k.btn} style={{ x, y }}>Bắt đầu dự án</motion.button>
      </div>
    </Center>
  );
}
```

Nguồn: [Motion — useSpring](https://motion.dev/docs/react-use-spring) · [MDN — @media (hover)](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-usability/)
