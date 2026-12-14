<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# hover-lift — Nâng lên khi rê chuột (Hover lift)
Phản hồi & microinteraction · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Card bấm được (project, template) và hàng của danh sách ngắn bấm được hoặc mở thẻ giải thích khi rê chuột. Không áp cho bảng dày, widget dashboard tĩnh hay card không có hành động: nâng lên là lời hứa có thể click. |
| marketing | ● recommended | Card bảng giá, case study, bài blog. Có thể nâng 6–8px với card lớn, nhưng giữ dur.sm để rê chuột qua lưới không thấy lề mề. |
| ecommerce | ● recommended | Lưới sản phẩm desktop: nâng 4px + bóng giúp tách sản phẩm đang xét khỏi lưới dày. Trên mobile không có hover, dùng press-scale. |
| fintech | ◐ restrained | Chỉ cho card chọn sản phẩm (thẻ, gói tiết kiệm). Không áp cho card số dư/giao dịch: thứ trông nhấc lên được sẽ bị bấm thử. |

- **Thông số:** dur.sm (150ms) cả vào và ra; easing ease.standard (đổi trạng thái tại chỗ); y -4px (distance.nudge), card lớn tối đa -8px; bóng là lớp riêng chỉ đổi opacity; tap: y 0 + scale 0.99
- **Reduced motion:** Bỏ dịch chuyển y, giữ bóng (opacity) hoặc đổi viền. Dịch 4px gần như không gây khó chịu, nhưng đổi bóng là đủ thông tin.
- **Liên quan:** `press-scale`, `tilt-3d-card`, `magnetic-button`

## Là gì
Khi con trỏ vào một card bấm được, card nhích lên 4px và bóng đổ đậm dần, như được nhấc khỏi mặt bàn. Rời chuột thì hạ xuống.

## So với bản thuần
**Bản thuần:** Card đứng yên. Có thể có bóng bật lên tức thì khi hover. Người dùng chỉ biết card bấm được nhờ con trỏ đổi thành bàn tay.

**Có hiệu ứng:** Card nâng lên mượt trong 150ms, bóng lan rộng. Card đang trỏ tách rõ khỏi các card xung quanh.

**Tại sao khác:**
- *Affordance qua vật lý:* vật nhấc lên được là vật cầm được. Nâng + bóng nói "cái này tương tác được" mà không cần chữ.
- *Phân cấp chú ý:* trong lưới 8–12 card giống nhau, độ sâu (z) là kênh tách vật nhanh nhất, nhanh hơn đổi màu viền 1px.
- *Phản hồi liên tục:* chuyển động ngắn xác nhận hệ thống đang theo dõi con trỏ. Bóng bật tức thì vẫn báo được, nhưng nháy khi rê chuột nhanh qua cả lưới.

**Khi bản thuần tốt hơn:** Card không bấm được (nâng lên là lời hứa sai). Bảng dày, nơi con trỏ lướt qua hàng chục dòng: mỗi dòng nhảy lên gây rung cả vùng nhìn, dùng đổi nền (state layer) thay thế. Mọi màn cảm ứng: hover không tồn tại, hiệu ứng có thể "dính" sau khi chạm.

## Khi dùng / khi tránh
- **Dùng:** card sản phẩm, bảng giá, card dự án/template, tile điều hướng lớn.
- **Dùng cho hàng trong danh sách ngắn** (vài hàng, vd. các hạn mức trong một thẻ) khi hàng bấm được hoặc mở thẻ giải thích lúc rê chuột: điều cần giữ là **hàng đang trỏ nổi bật**, và nâng nhẹ 2–4px là đủ khác biệt. Giữ màu nền như cũ cũng được; làm mờ các hàng còn lại là tuỳ trường hợp, không bắt buộc.
- **Tránh:** dòng của bảng dày (hàng chục dòng), item menu, nút nhỏ (dùng đổi màu nền), card chứa nhiều nút con (nâng cả card làm mơ hồ vùng click), thiết bị cảm ứng.

## Thông số
- y: `-distance.nudge` (4px); card >300px có thể `-distance.sm` (8px). Không quá 8px.
- `dur.sm` (150ms) `ease.standard` cho cả vào và ra: hover là đổi trạng thái tại chỗ, vào và ra có vai trò ngang nhau.
- Bóng: lớp absolute riêng, chỉ đổi `opacity`. Animate `box-shadow` trực tiếp gây repaint mỗi frame.
- Kết hợp `whileTap` (y 0, scale 0.99) để có đủ 3 trạng thái: nghỉ → nâng → ấn.

## Lỗi thường gặp
- Animate `top`/`margin-top` thay vì `y`: đẩy layout các card bên dưới, giật.
- Dùng `scale` lớn (1.05+) thay vì nâng: card che card bên cạnh, chữ bị nhoè do raster.
- Vùng hover chính là phần tử đang dịch: con trỏ ở mép dưới có thể rơi khỏi card khi nó nâng lên → nhấp nháy vào/ra. Đặt hover lên wrapper đứng yên nếu thấy lỗi này.
- Lớp nền hay bóng trang trí tràn ra ngoài phần tử (`::before`/`::after` với `inset` âm) mà vẫn bắt chuột: rê vào phần tử bên cạnh (vd. tiêu đề nhóm ngay dưới) lại bật hover và thẻ giải thích của hàng phía trên. Lớp trang trí luôn có `pointer-events: none`. Lớp vô hình cố ý nới vùng bấm (`touch-target-size`) thì khác: nó phải bắt chuột, và không được chồng lên phần tử khác.
- Áp trên mobile: hover "dính" sau khi chạm. Giới hạn bằng `@media (hover: hover)` nếu dùng CSS.

## Ghi chú nền tảng
- **Web desktop:** nơi duy nhất hiệu ứng này có nghĩa. Có thể dùng CSS `transform` + `transition` thuần, không cần JS.
- **Web mobile / iOS / Android:** không có hover. Dùng `press-scale` cho phản hồi chạm. iPadOS với trackpad có hover effect hệ thống (`.hoverEffect(.lift)`) nếu làm native.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k } from "../demo-kit";

// Bóng đổ là lớp riêng phía sau card; chỉ đổi opacity của lớp này (không animate boxShadow → không repaint mỗi frame)
const shadowStyle = {
  position: "absolute", inset: 0, borderRadius: 10,
  boxShadow: "0 10px 24px rgb(16 24 40 / .16)",
} as const;

function CardBody() {
  return (
    <>
      <strong>Gói Business</strong>
      <p className={k.muted}>Không giới hạn người dùng · 490.000 ₫/tháng</p>
    </>
  );
}

export function Plain() {
  const [hover, setHover] = useState(false);
  return (
    <Center>
      <div
        style={{ position: "relative", width: 240, cursor: "pointer" }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Bản thuần: bóng bật/tắt tức thì, card không dịch chuyển */}
        <div style={{ ...shadowStyle, opacity: hover ? 1 : 0 }} />
        <div className={k.card} style={{ position: "relative" }}>
          <CardBody />
        </div>
      </div>
    </Center>
  );
}

const liftVariants = {
  rest: { y: 0 },
  // Nâng 4px (distance.nudge): đủ thấy, không "bay". Card lớn hơn cũng không nên quá 8px
  hover: { y: -distance.nudge },
};
const shadowVariants = { rest: { opacity: 0 }, hover: { opacity: 1 } };

export function Animated() {
  return (
    <Center>
      {/* Wrapper ĐỨNG YÊN nhận hover: nếu chính phần tử đang nâng nhận hover, con trỏ ở mép dưới
          sẽ rơi ra khi card nhích lên → hover bật/tắt liên tục (nhấp nháy) */}
      <motion.div style={{ width: 240, cursor: "pointer" }} initial="rest" animate="rest" whileHover="hover">
        <motion.div
          style={{ position: "relative" }}
          variants={liftVariants}
          // Ấn xuống khi click: nối tiếp tự nhiên với trạng thái nâng (xem press-scale)
          whileTap={{ y: 0, scale: 0.99, transition: { duration: dur.xs } }}
          // Đổi trạng thái tại chỗ → ease.standard; hover vào/ra cùng tốc độ để rê chuột qua lại không giật
          transition={{ duration: dur.sm, ease: ease.standard }}
        >
          <motion.div style={shadowStyle} variants={shadowVariants} transition={{ duration: dur.sm, ease: ease.standard }} />
          <div className={k.card} style={{ position: "relative" }}>
            <CardBody />
          </div>
        </motion.div>
      </motion.div>
    </Center>
  );
}
```

Nguồn: [Motion — Gestures (whileHover, variants)](https://motion.dev/docs/react-gestures) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)
