<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# nudge-wiggle — Lắc nhẹ để gợi ý (Nudge wiggle)
Thu hút chú ý & nhấn mạnh · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Gợi ý tính năng mới hoặc bước onboarding tiếp theo, tối đa 1-2 lần mỗi phiên, dừng ngay khi người dùng đã tương tác. |
| marketing | ◐ restrained | Có thể cho nút chat/hỗ trợ sau khi người dùng đứng yên lâu. Lắc liên tục để ép click là dark pattern. |
| ecommerce | ◐ restrained | Icon giỏ hàng lắc 1 lần khi thêm sản phẩm từ chỗ xa giỏ. Không lắc banner khuyến mãi. |
| fintech | ○ avoid | Lắc gợi cảm giác đùa giỡn hoặc lỗi, làm giảm tin cậy. Gợi ý bằng chú thích tĩnh hoặc coachmark có nút đóng. |

- **Thông số:** Một lần lắc dur.lg (400ms). Chờ 1-3s người dùng đứng yên (demo giả lập bằng delay 1.2s từ lúc mount); lắc lại tối đa 1 lần sau dur.xl × 3 (2.1s); easing ease.standard; rotate keyframes [0, -6, 6, -4, 4, 0] độ. Tổng < 5s. Dừng ngay khi hover/focus/click
- **Reduced motion:** Bỏ lắc. Giữ chỉ báo tĩnh (viền màu nhấn, nhãn Mới) để gợi ý vẫn tồn tại.
- **Liên quan:** `validation-shake`, `badge-pulse`, `tooltip-delay`, `attention-budget`

## Là gì
Một phần tử xoay qua lại vài độ trong 400ms, 1-2 lần, khi người dùng đứng yên và chưa dùng tới nó. Nhắc khéo "thứ này ở đây".

## So với bản thuần
**Bản thuần:** Chip "Mới: Xuất CSV" nằm yên trên toolbar. Màu nhấn khác biệt, nhưng người dùng quen toolbar sẽ không nhìn lại nó.

**Có hiệu ứng:** Khi người dùng dừng tay (demo giả lập bằng 1.2s sau khi mount), chip lắc nhẹ. Mắt bị kéo về, người dùng thấy có tính năng mới. Rê chuột vào là thôi lắc.

**Tại sao khác:**
- *Thói quen làm mù:* giao diện quen thuộc được não "bỏ qua" (banner blindness). Phần tử tĩnh thêm vào toolbar quen hiếm khi được thấy. Chuyển động phá thói quen đó.
- *Xoay, không trượt ngang:* lắc ngang (validation-shake) đã gắn với "sai/từ chối". Xoay quanh tâm đọc như "gọi", tách nghĩa khỏi lỗi.
- *Chờ đứng yên:* nhắc khi người dùng đang thao tác là cắt ngang. Đợi họ dừng tay thì nhắc ít xâm lấn hơn.
- *Chi phí:* mỗi lần lắc lấy một ít sự chú ý. Lặp lại thì từ "gợi ý" thành "quấy rầy".

**Khi bản thuần tốt hơn:** Hầu hết mọi lúc trong công cụ chuyên nghiệp. Nếu tính năng mới thật sự quan trọng, một dòng giới thiệu tĩnh hoặc coachmark có nút đóng truyền tải nhiều thông tin hơn (cái gì, để làm gì) mà không gây xao nhãng.

## Khi dùng / khi tránh
- **Dùng:** tính năng mới chưa ai dùng, bước tiếp theo trong onboarding mà người dùng đang bỏ qua, icon đích khi một vật vừa "bay" vào đó (giỏ hàng).
- **Tránh:** lắc vô hạn; lắc mỗi lần tải trang; lắc trong lúc người dùng đang gõ; lắc để ép mua/nâng cấp; lắc phần tử báo lỗi (dùng validation-shake).

## Thông số
- Biên độ ±4-6°. Lớn hơn trông như rung lỗi.
- Hữu hạn: `repeat: 1` (2 lần), tổng < 5s. Không bao giờ `repeat: Infinity` cho nhắc nhở.
- Hủy ngay khi người dùng hover/focus/click vào phần tử: đã thấy rồi thì không nhắc nữa. Lưu cờ đã-xem để phiên sau không lắc lại.
- Delay theo thời gian đứng yên (1-3s), không theo thời gian từ lúc mount.

## Lỗi thường gặp
- Lắc ngay khi trang tải: người dùng chưa kịp định hướng đã bị kéo đi.
- Hẹn giờ không dọn khi unmount → lắc trên màn hình khác.
- Lắc nhiều thứ cùng lúc (badge + nút + icon): không còn biết nhìn đâu.
- Dùng cùng chuyển động cho lỗi và gợi ý: người dùng tưởng mình làm sai.

## Ghi chú nền tảng
- **iOS:** wiggle gắn với chế độ chỉnh sửa màn hình chính (icon lắc = có thể xoá/di chuyển). Tránh lắc icon kiểu đó trong app để không gây hiểu nhầm.
- **Android:** Material ưu tiên chỉ báo tĩnh (badge, dot) hoặc feature discovery tap target.
- **Web:** đặt `transform-origin` hợp lý (đáy cho icon chuông, tâm cho chip).

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, useReduced } from "../demo-kit";

/**
 * Demo GIẢ LẬP "đứng yên" bằng delay 1.2s tính từ lúc mount. Sản phẩm thật: đếm thời gian
 * không có pointermove/keydown (idle detection), reset khi người dùng thao tác.
 */
const IDLE_S = 1.2;

const toolbar = { display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" } as const;
const newChip = { borderColor: "var(--k-accent)", color: "var(--k-accent)", fontWeight: 600 } as const;

export function Plain() {
  return (
    <Center>
      <strong>Báo cáo tháng 11</strong>
      <div style={toolbar}>
        <span className={k.chip}>Lọc</span>
        <span className={k.chip}>Sắp xếp</span>
        <button className={k.chip} style={newChip}><span aria-hidden="true">✨ </span>Mới: Xuất CSV</button>
      </div>
      <p className={k.muted}>Chip lắc sau ~1s (giả lập người dùng đứng yên)</p>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Người dùng đã chạm/rê vào tính năng → thôi nhắc ngay, không lắc tiếp
  const [seen, setSeen] = useState(false);
  const wiggle = !reduce && !seen;
  return (
    <Center>
      <strong>Báo cáo tháng 11</strong>
      <div style={toolbar}>
        <span className={k.chip}>Lọc</span>
        <span className={k.chip}>Sắp xếp</span>
        <motion.button
          className={k.chip}
          style={newChip}
          onPointerEnter={() => setSeen(true)}
          onFocus={() => setSeen(true)}
          onClick={() => setSeen(true)}
          // Lắc xoay nhỏ ±6° (không phải lắc ngang như validation-shake: đây là "gợi ý", không phải "lỗi")
          animate={wiggle ? { rotate: [0, -6, 6, -4, 4, 0] } : { rotate: 0 }}
          // Hữu hạn: 2 lần lắc rồi thôi (tổng ~4s). Không bao giờ repeat: Infinity cho nhắc nhở.
          transition={wiggle ? { duration: dur.lg, ease: ease.standard, delay: IDLE_S, repeat: 1, repeatDelay: dur.xl * 3 } : { duration: dur.sm, ease: ease.standard }}
        >
          ✨ Mới: Xuất CSV
        </motion.button>
      </div>
      <p className={k.muted}>Chip lắc sau ~1s (giả lập người dùng đứng yên)</p>
    </Center>
  );
}
```

Nguồn: [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-usability/) · [WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [Motion — Animation (keyframes, repeat)](https://motion.dev/docs/react-animation)
