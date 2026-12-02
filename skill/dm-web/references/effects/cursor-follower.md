<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# cursor-follower — Vòng tròn đi theo con trỏ (Cursor follower)
Thương hiệu & biểu cảm · expressive · cost medium · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Thêm một vật luôn chuyển động cạnh con trỏ trong công cụ dùng 8 tiếng/ngày là nhiễu thuần, và có độ trễ so với con trỏ thật. |
| marketing | ◐ restrained | Portfolio, studio sáng tạo, trang trình diễn sản phẩm nghệ thuật. Phải có lý do thương hiệu, không phải trang trí mặc định. |
| ecommerce | ○ avoid | Người mua cần quét sản phẩm nhanh. Follower che ảnh/giá và không tồn tại trên mobile, nơi phần lớn đơn hàng đến. |
| fintech | ○ avoid | Không có lý do. Gây cảm giác trang trí, thiếu nghiêm túc, và cản trở người dùng dùng kính lúp/zoom. |

- **Thông số:** Theo: useSpring spring.snappy (~200ms). Đổi kích thước/hiện-ẩn: dur.sm (150ms), ease.standard; easing spring.snappy cho vị trí; ease.standard cho scale/opacity; Vòng 28px, scale 1.8 trên phần tử bấm được; pointerEvents none; giữ con trỏ hệ thống
- **Reduced motion:** Không render follower. Con trỏ hệ thống đã đủ.
- **Liên quan:** `magnetic-button`, `hover-lift`, `tilt-3d-card`

## Là gì
Một vòng tròn (hoặc chấm) bám theo con trỏ với độ trễ nhẹ, phình to khi lướt qua phần tử bấm được. Hay gặp ở portfolio và site agency.

## So với bản thuần
**Bản thuần:** Con trỏ hệ thống. Hover vào card đổi con trỏ thành bàn tay. Không có gì thêm.

**Có hiệu ứng:** Một vòng tròn trôi theo con trỏ, đuổi kịp sau ~200ms, phình to khi vào card. Trang có cảm giác "được thiết kế riêng".

**Tại sao khác:**
- *Cá tính, không phải chức năng:* follower không báo thêm điều gì mà con trỏ dạng bàn tay chưa báo. Giá trị của nó hoàn toàn là thẩm mỹ và thương hiệu.
- *Độ trễ là đặc tính và cũng là lỗi:* độ trễ tạo cảm giác mềm mại, nhưng cũng là hai thứ chỉ vị trí lệch nhau. Mắt phải chọn theo dõi cái nào; khi nhắm chính xác, người dùng bỏ qua follower.
- *Chuyển động thường trực:* mọi lần di chuột đều kéo theo một vật động ở điểm nhìn. Với người nhạy cảm tiền đình hoặc khó tập trung, đây là gánh nặng liên tục.
- *Dấu hiệu "AI slop":* cursor follower là hiệu ứng template của landing "sáng tạo". Không có lý do thương hiệu, nó chỉ nói "trang này dùng template".

**Khi bản thuần tốt hơn:** Mọi giao diện làm việc, mọi trang cần đọc nhiều, mọi thiết bị cảm ứng (hiệu ứng không tồn tại), và mọi lúc người dùng cần nhắm chính xác (form, bảng, bản đồ).

## Khi dùng / khi tránh
- **Dùng:** portfolio, trang trình diễn tác phẩm, campaign microsite, khi follower mang hình ảnh thương hiệu (vd hiện chữ "Xem" trên ảnh dự án).
- **Tránh:** ẩn con trỏ hệ thống (`cursor: none`); app; trang có form; trang dài nhiều chữ; kết hợp với magnetic và tilt trên cùng trang.

## Thông số
- **Không bao giờ `cursor: none`:** con trỏ hệ thống tôn trọng cài đặt cỡ/màu con trỏ của người dùng (trợ năng). Follower chỉ đi kèm.
- `pointerEvents: none` và `aria-hidden` trên follower: không chặn click, không bị đọc.
- Toạ độ tương đối với container (`clientX - rect.left`), dùng motion value trong `style`, không setState mỗi lần di chuột.
- Chỉ `pointerType === "mouse"`. **Không tồn tại trên touch.**
- Spring nhanh (spring.snappy). Trễ >300ms trông như lag.

## Lỗi thường gặp
- Gắn `mousemove` lên `window` và `setState` mỗi event: re-render toàn trang 60 lần/giây.
- Follower nằm dưới modal/overlay hoặc trên tooltip: cần z-index rõ ràng.
- Dùng `mix-blend-mode: difference` trên vùng lớn: tốn paint và đảo màu nội dung khó đọc.
- Follower vẫn hiện khi con trỏ đã rời cửa sổ hoặc container.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất áp dụng. Kiểm `@media (pointer: fine)` trước khi mount.
- **Web mobile / iOS / Android:** không áp dụng. iPadOS có pointer effects riêng của hệ thống khi dùng trackpad; đừng mô phỏng lại.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "../demo-kit";

const SIZE = 28;
const area = { position: "absolute", inset: 0, display: "flex", gap: 12, alignItems: "center", justifyContent: "center" } as const;
const cardStyle = { width: 120, cursor: "pointer" } as const;
// pointerEvents none: vòng tròn KHÔNG được chặn click của phần tử bên dưới
const ringStyle = { position: "absolute", left: 0, top: 0, width: SIZE, height: SIZE, borderRadius: "50%", border: "1.5px solid var(--k-accent)", pointerEvents: "none" } as const;

function Cards({ onTarget }: { onTarget?: (on: boolean) => void }) {
  return (
    <>
      {[["aurora", "Dự án Aurora"], ["nimbus", "Dự án Nimbus"]].map(([slug, t]) => (
        <a key={slug} href={`/projects/${slug}`} className={k.card} style={cardStyle} onClick={(e) => e.preventDefault()} onPointerEnter={() => onTarget?.(true)} onPointerLeave={() => onTarget?.(false)}>
          <strong>{t}</strong>
          <p className={k.muted}>Xem case study →</p>
        </a>
      ))}
    </>
  );
}

export function Plain() {
  return (
    <div style={area}>
      <Cards />
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Spring tạo độ trễ "đuổi theo". Đây là thứ phân biệt follower với con trỏ thật, nhưng cũng là độ trễ thật.
  const x = useSpring(mx, spring.snappy);
  const y = useSpring(my, spring.snappy);
  const [inside, setInside] = useState(false);
  const [onTarget, setOnTarget] = useState(false);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return; // cảm ứng: không có con trỏ để theo
    const r = e.currentTarget.getBoundingClientRect(); // toạ độ tương đối với khung, không phải viewport
    const nx = e.clientX - r.left - SIZE / 2;
    const ny = e.clientY - r.top - SIZE / 2;
    if (!inside) {
      // Lần đầu vào khung: đặt thẳng tại con trỏ (jump), không để spring "bay" từ góc (0,0) tới
      mx.jump(nx);
      my.jump(ny);
      x.jump(nx);
      y.jump(ny);
      setInside(true);
    } else {
      mx.set(nx);
      my.set(ny);
    }
  }

  return (
    // Con trỏ hệ thống GIỮ NGUYÊN (không cursor: none): follower chỉ là lớp trang trí đi kèm
    <div style={area} onPointerMove={onMove} onPointerLeave={() => setInside(false)}>
      <Cards onTarget={setOnTarget} />
      {/* Reduced motion: không render follower (vật trôi theo có độ trễ gây khó chịu) */}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ ...ringStyle, x, y }}
          initial={{ opacity: 0, scale: 1 }}
          // Phình to trên phần tử bấm được: phần thưởng hover duy nhất follower thêm vào
          animate={{ opacity: inside ? 1 : 0, scale: onTarget ? 1.8 : 1 }}
          transition={{ duration: dur.sm, ease: ease.standard }}
        />
      )}
    </div>
  );
}
```

Nguồn: [Motion — useSpring](https://motion.dev/docs/react-use-spring) · [MDN — @media (pointer)](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer) · [WCAG 2.2 — Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
