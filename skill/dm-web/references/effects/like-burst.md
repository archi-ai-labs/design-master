<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# like-burst — Tim nảy + bắn hạt khi thích (Like burst)
Phản hồi & microinteraction · expressive · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ○ avoid | Công cụ làm việc không có khoảnh khắc ăn mừng khi đánh dấu sao. Đổi màu icon là đủ; bắn hạt lặp lại 50 lần/ngày thành nhiễu. |
| marketing | ◐ restrained | Chỉ khi có tương tác thích/bình chọn thật (gallery, showcase). Không gắn vào CTA chính để tạo vẻ sinh động. |
| ecommerce | ● recommended | Wishlist, thích sản phẩm/bài đánh giá: khoảnh khắc cảm xúc nhỏ, khuyến khích lưu sản phẩm. Bỏ thích thì đổi tức thì. |
| fintech | ○ avoid | Không có hành động nào nên được ăn mừng bằng hạt bay trong app tiền. Thêm vào danh bạ thụ hưởng, ghim tài khoản: chỉ đổi icon. |

- **Thông số:** Tim spring.bouncy (visualDuration 450ms, bounce 0.3); hạt dur.lg (400ms); easing Tim spring.bouncy; hạt ease.enter (bay ra rồi chậm dần); Tim scale 0.6 → 1; 6 hạt toả 360°, bán kính 34px, scale 1 → 0.4, opacity 1 → 0; chỉ chạy khi thích, không chạy khi bỏ thích
- **Reduced motion:** Không hạt, không nảy. Giữ đổi icon ♡ → ♥ và đổi màu.
- **Liên quan:** `press-scale`, `celebration-confetti`, `badge-pulse`, `red-means-danger`, `mostly-neutral-color`, `attention-budget`

## Là gì
Bấm tim: icon co nhỏ rồi nảy về kích thước thật, đồng thời 6 chấm màu mực bắn ra xung quanh và tan đi. Tim đã thích là ♥ đặc màu mực, không dùng đỏ: đỏ chỉ dành cho lỗi và xoá (`red-means-danger`). Bỏ thích: icon đổi về rỗng ngay, không hiệu ứng.

## So với bản thuần
**Bản thuần:** ♡ đổi thành ♥ đặc màu mực trong 1 frame. Đúng chức năng, rõ trạng thái. Nhưng thích một sản phẩm và tắt một cài đặt có cùng "cảm giác".

**Có hiệu ứng:** Hành động thích có trọng lượng: tim bật lên, hạt toả ra. Bỏ thích thì im lặng. Hai hướng của cùng một toggle có hai sắc thái cảm xúc khác nhau.

**Tại sao khác:**
- *Phần thưởng cảm xúc:* đây là hiệu ứng delight thuần, không thêm thông tin. Giá trị là khiến hành động thích trở nên dễ chịu → làm lại nhiều hơn (lý do app mạng xã hội dùng nó).
- *Bất đối xứng có chủ đích:* chỉ ăn mừng hành động tích cực. Bỏ thích mà cũng nổ hạt thì vô lý; đổi tức thì nói "đã gỡ" trung tính.
- *Phản hồi tại điểm chạm:* trên mobile không có hover; hạt bắn ra vượt khỏi ngón tay nên vẫn thấy được dù ngón tay che icon.
- *Trọng lượng:* spring nảy (bounce 0.3) đọc như vật nhẹ, vui. Chính vì vậy nó không hợp với ngữ cảnh nghiêm túc.

**Khi bản thuần tốt hơn:** Mọi công cụ làm việc (SaaS), app tài chính, và bất kỳ nơi người dùng bấm hành động này hàng chục lần liên tiếp (gắn sao email hàng loạt): phần thưởng lặp lại hết là phần thưởng, chỉ còn là độ trễ thị giác. Người dùng bật reduced motion.

## Khi dùng / khi tránh
- **Dùng:** thích, wishlist, vote, lưu bài trong app tiêu dùng/cộng đồng. Một chỗ duy nhất trên màn hình.
- **Tránh:** SaaS, fintech, admin; nút lặp lại trong danh sách dài (mỗi dòng một tim nổ khi bấm nhanh); gắn hạt cho hành động huỷ/bỏ; dùng thay cho trạng thái rõ ràng (icon phải đổi đặc/rỗng).

## Thông số
- Tim: `spring.bouncy` (visualDuration 0.45s, bounce 0.3) từ scale 0.6. Đây là token duy nhất được phép nảy rõ, và chỉ cho khoảnh khắc vui.
- Hạt: 5–8 hạt, bán kính ≈ 0.6× kích thước nút ra ngoài viền; `dur.lg` (400ms) `ease.enter`; scale và opacity giảm cùng lúc.
- Đổi `key` mỗi lần thích để hạt bắn lại từ đầu, kể cả khi bấm nhanh.
- Màu: tim đặc và hạt cùng màu chữ chính (ink). Không đỏ, không accent (`red-means-danger`, `mostly-neutral-color`).
- Nút cần đủ chỗ quanh nó (không `overflow: hidden` ở cha), nếu không hạt bị cắt.

## Lỗi thường gặp
- Chạy hiệu ứng cả khi bỏ thích.
- Hạt dùng `filter: blur` hoặc hàng chục hạt: tốn GPU trên máy yếu, nhất là trong danh sách cuộn.
- Thiếu `aria-pressed`: screen reader không biết đã thích hay chưa; hiệu ứng không thay được trạng thái.
- Cập nhật số lượt thích bằng hiệu ứng nhưng không đợi/rollback khi server lỗi (xem optimistic-update).

## Ghi chú nền tảng
- **iOS:** kèm haptic `.light` hoặc `.soft`. SF Symbols có hiệu ứng `.bounce` dựng sẵn cho icon.
- **Android:** Material không có like-burst chuẩn; `AnimatedVectorDrawable` là cách native để vẽ tim + hạt.
- **Web:** đặt hạt trong lớp `pointer-events: none` để không chặn lần bấm tiếp theo.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, useReduced } from "../demo-kit";

const btn = {
  position: "relative", width: 56, height: 56, borderRadius: "50%", border: "1px solid var(--k-line)",
  background: "var(--k-bg)", cursor: "pointer", fontSize: 26, lineHeight: 1, display: "grid", placeItems: "center",
} as const;

// 6 hạt toả đều 360°, bán kính 34px (ra ngoài viền nút ~6px)
const RADIUS = 34;
const particles = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
// Tim và hạt màu mực (ink), không đỏ: đỏ chỉ dành cho lỗi và xoá (rule red-means-danger, mostly-neutral-color)
const dot = { position: "absolute", left: "50%", top: "50%", width: 6, height: 6, margin: -3, borderRadius: "50%", background: "var(--k-fg)", pointerEvents: "none" } as const;

export function Plain() {
  const [liked, setLiked] = useState(false);
  return (
    <Center>
      <button style={{ ...btn, color: liked ? "var(--k-fg)" : "var(--k-muted)" }} aria-pressed={liked} aria-label="Yêu thích" onClick={() => setLiked(!liked)}>
        <span>{liked ? "♥" : "♡"}</span>
      </button>
    </Center>
  );
}

export function Animated() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0); // đổi key mỗi lần thích → hạt bắn lại từ đầu
  const reduce = useReduced();
  const toggle = () => {
    if (!liked) setBurst((b) => b + 1);
    setLiked(!liked);
  };
  return (
    <Center>
      <button style={{ ...btn, color: liked ? "var(--k-fg)" : "var(--k-muted)" }} aria-pressed={liked} aria-label="Yêu thích" onClick={toggle}>
        {/* Tim: chỉ nảy khi THÍCH (khoảnh khắc vui). Bỏ thích thì đổi tức thì — không ăn mừng việc huỷ */}
        <motion.span
          key={reduce ? "static" : `heart-${burst}`}
          initial={liked && !reduce ? { scale: 0.6 } : false}
          animate={{ scale: 1 }}
          // spring.bouncy (bounce 0.3): chỉ dùng cho khoảnh khắc vui, đây là chỗ hợp lệ
          transition={spring.bouncy}
        >
          {liked ? "♥" : "♡"}
        </motion.span>
        {/* Hạt: bay ra rồi mờ, giảm tốc (ease.enter). Reduced motion → không render */}
        {liked && !reduce && burst > 0 &&
          particles.map((a, i) => (
            <motion.span
              key={`${burst}-${i}`}
              aria-hidden
              style={dot}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x: Math.cos(a) * RADIUS, y: Math.sin(a) * RADIUS, scale: 0.4, opacity: 0 }}
              transition={{ duration: dur.lg, ease: ease.enter }}
            />
          ))}
      </button>
    </Center>
  );
}
```

Nguồn: [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/) · [Motion — Animation (keyframes, transitions)](https://motion.dev/docs/react-animation) · [WCAG 2.2 — Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
