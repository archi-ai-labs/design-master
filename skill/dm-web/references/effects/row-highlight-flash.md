<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# row-highlight-flash — Loé nền dòng vừa đổi (Row highlight flash)
Thu hút chú ý & nhấn mạnh · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Chuẩn cho bảng realtime: trạng thái đơn, ticket, job chạy xong. Flash cả dòng khi bản ghi đổi; flash ô khi chỉ 1 giá trị đổi. |
| marketing | ○ avoid | Landing không có dữ liệu sống. Bảng giá giả lập nhấp nháy để tạo cảm giác 'đang hot' là thao túng. |
| ecommerce | ◐ restrained | Dòng giỏ hàng khi giá/khuyến mãi được áp lại, dòng đơn hàng đổi trạng thái. Không flash lưới sản phẩm. |
| fintech | ● recommended | Giá, trạng thái lệnh, số dư sau giao dịch. Throttle: ô đổi >1 lần/giây thì bỏ flash, chỉ giữ mũi tên ▲▼. Không chỉ dựa vào màu xanh/đỏ. |

- **Thông số:** Tổng dur.xl × 2 (1.4s): giữ ~40% rồi mờ dần. Vượt token có chủ đích, xem Thông số; easing ease.standard (đổi trạng thái tại chỗ); Lớp tint ấm nhạt var(--k-warn-soft), opacity 1 → 0. Chỉ animate opacity của lớp phủ, không animate backgroundColor. Không dùng accent
- **Reduced motion:** Giữ: chỉ là thay đổi opacity tại chỗ, không có dịch chuyển. Có thể bỏ pha giữ màu, chỉ mờ dần.
- **Liên quan:** `optimistic-update`, `number-ticker`, `badge-pulse`, `attention-is-warm`, `mostly-neutral-color`, `attention-budget`

## Là gì
Khi dữ liệu của một dòng thay đổi (từ server, từ người khác, từ tác vụ nền), nền dòng đó loé màu vàng cam nhạt rồi mờ dần trong ~1.4s. Kiểu "yellow fade" kinh điển.

Màu của vệt loé do rule màu quyết: ấm nhạt (`attention-is-warm`) hoặc xám trung tính, không dùng accent (`mostly-neutral-color`), không dùng đỏ trừ khi dòng đó vừa lỗi (`red-means-danger`). Hiệu ứng này chỉ lo nhịp giữ và mờ dần.

## So với bản thuần
**Bản thuần:** Giá trị trong dòng đổi tức thì. Người dùng đang nhìn dòng khác sẽ không bao giờ biết có gì đã đổi, trừ khi họ nhớ giá trị cũ của từng dòng.

**Có hiệu ứng:** Dòng vừa đổi sáng lên. Mắt bị kéo tới đó, đọc giá trị mới, và vệt màu biến mất khi không còn cần.

**Tại sao khác:**
- *Change blindness:* não không phát hiện thay đổi nếu nó xảy ra ngoài điểm nhìn hoặc cùng lúc với một gián đoạn khác. Trong bảng 20 dòng, đổi 1 ô gần như vô hình. Flash biến thay đổi thành một sự kiện thị giác.
- *Mờ dần chứ không tắt phụt:* màu còn lại vài trăm ms là "vết" giúp mắt tìm tới kịp nếu đang nhìn chỗ khác. Tắt đột ngột lại là một thay đổi mới gây chú ý.
- *Hết hạn tự động:* sau 1.4s dòng về bình thường, không để lại trạng thái phải "đánh dấu đã đọc".

**Khi bản thuần tốt hơn:** Dữ liệu cập nhật liên tục với tần suất cao (order book, giá tick từng giây): flash khắp nơi thành nhấp nháy, mất hết tín hiệu và có thể chạm ngưỡng chớp sáng. Cũng không cần flash cho thay đổi do chính người dùng vừa gõ: họ đã biết.

## Khi dùng / khi tránh
- **Dùng:** cập nhật từ bên ngoài (websocket, polling, người cộng tác), bản ghi vừa lưu xong sau khi đóng form, dòng vừa được thêm vào bảng.
- **Tránh:** thay đổi do chính người dùng gõ tại chỗ; giá trị nhảy >1 lần/giây; flash cả bảng khi refresh toàn bộ (nên flash chỉ dòng có diff).

## Thông số
- Màu tint: vàng cam nhạt (`--k-warn-soft`) ở opacity 1, hoặc xám trung tính. Nếu lấy màu đậm làm tint thì opacity 0.15-0.25: đậm hơn che chữ, nhạt hơn không thấy trên màn hình kém. Không dùng accent.
- Tổng 1-1.5s, vượt dur.xl có chủ đích: người dùng có thể đang nhìn chỗ khác, cần thời gian liếc tới. Giữ ~40% rồi mờ (`times: [0, 0.4, 1]`).
- `key` theo phiên bản dữ liệu để cùng dòng đổi 2 lần liên tiếp vẫn flash lại.
- Kèm thông báo cho screen reader (`aria-live="polite"` ở mức bảng hoặc tóm tắt) nếu thay đổi quan trọng: flash chỉ là kênh thị giác.

## Lỗi thường gặp
- Animate `backgroundColor` của chính dòng: xung đột với màu hover/selected, và không phải transform/opacity. Dùng lớp phủ riêng.
- Chỉ dùng xanh = tăng, đỏ = giảm: người mù màu đỏ-lục không phân biệt được. Thêm ▲▼ hoặc dấu +/-.
- Flash cả dòng khi chỉ 1 ô đổi trong bảng rộng: mắt phải tự tìm ô nào. Flash ô.
- Tint nằm trên chữ làm chữ nhạt đi: đặt lớp tint dưới (chữ `position: relative`).

## Ghi chú nền tảng
- **iOS/Android:** cell/row có thể dùng cùng kỹ thuật (overlay alpha). Có thể kèm haptic chỉ khi thay đổi do chính người dùng kích hoạt.
- **Web:** bảng virtualized có thể unmount dòng đang flash khi cuộn; gắn trạng thái flash theo id + thời điểm, không theo index.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, sampleItems, useReduced } from "../demo-kit";

const rows = sampleItems.slice(0, 3);
const updates = ["3.120.000 ₫", "1.150.000 ₫", "11.900.000 ₫", "2.600.000 ₫", "870.000 ₫", "12.050.000 ₫"];
/** Giữ màu ~40% thời gian rồi mờ dần: tổng dur.xl×2 = 1.4s. */
const FLASH_S = dur.xl * 2;

const rowStyle = { position: "relative", overflow: "hidden", display: "flex", justifyContent: "space-between", padding: "8px 12px" } as const;
// Tint ấm nhạt ("yellow fade"), không dùng accent: màu chỉ mang nghĩa cố định, cam/vàng = cần chú ý (rule attention-is-warm, mostly-neutral-color)
const tint = { position: "absolute", inset: 0, background: "var(--k-warn-soft)", pointerEvents: "none" } as const;
const text = { position: "relative" } as const; // chữ nằm trên lớp tint

function useFeed() {
  const [metas, setMetas] = useState(rows.map((r) => r.meta));
  const [tick, setTick] = useState(0);
  const changed = tick === 0 ? -1 : (tick * 2) % rows.length; // dòng vừa đổi (cố định để demo lặp lại được)
  function next() {
    const t = tick + 1;
    const idx = (t * 2) % rows.length;
    setMetas((m) => m.map((v, i) => (i === idx ? updates[t % updates.length] : v)));
    setTick(t);
  }
  return { metas, tick, changed, next };
}

export function Plain() {
  const { metas, next } = useFeed();
  return (
    <Center>
      <ul className={k.list}>
        {rows.map((r, i) => (
          <li key={r.id} className={k.card} style={rowStyle}>
            <span style={text}>{r.title}</span>
            <strong style={text}>{metas[i]}</strong>
          </li>
        ))}
      </ul>
      <button className={k.btn} onClick={next}>Nhận cập nhật</button>
    </Center>
  );
}

export function Animated() {
  const { metas, tick, changed, next } = useFeed();
  const reduce = useReduced();
  return (
    <Center>
      <ul className={k.list}>
        {rows.map((r, i) => (
          <li key={r.id} className={k.card} style={rowStyle}>
            {i === changed && (
              // Lớp tint riêng, chỉ animate opacity (không animate backgroundColor của dòng).
              // key={tick}: cùng một dòng đổi 2 lần liên tiếp vẫn flash lại.
              <motion.span
                key={tick}
                aria-hidden
                style={tint}
                initial={{ opacity: 1 }}
                // Reduced motion: opacity không gây khó chịu tiền đình nên vẫn giữ, chỉ bỏ pha "giữ màu"
                animate={{ opacity: reduce ? 0 : [1, 1, 0] }}
                // motion-lint-allow duration-too-long: 1.4s cố ý — mắt có thể đang nhìn chỗ khác, cần thời gian để kịp liếc tới
                transition={{ duration: FLASH_S, ease: ease.standard, times: reduce ? undefined : [0, 0.4, 1] }}
              />
            )}
            <span style={text}>{r.title}</span>
            <strong style={text}>{metas[i]}</strong>
          </li>
        ))}
      </ul>
      <button className={k.btn} onClick={next}>Nhận cập nhật</button>
    </Center>
  );
}
```

Nguồn: [NN/g — Change Blindness in UX: Definition](https://www.nngroup.com/articles/change-blindness-definition/) · [WCAG 2.2 — Understanding 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) · [WCAG 2.2 — Understanding 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
