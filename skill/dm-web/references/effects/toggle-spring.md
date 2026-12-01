<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# toggle-spring — Công tắc trượt bằng spring (Toggle spring)
Phản hồi & microinteraction · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Trang cài đặt, bật/tắt tính năng. spring.snappy (bounce 0): núm tới đích trong ~200ms, không lắc. |
| marketing | ◐ restrained | Ít khi có toggle. Toggle Tháng/Năm ở bảng giá là ngoại lệ hợp lý; khi đó có thể dùng spring.smooth. |
| ecommerce | ● recommended | Bộ lọc (Còn hàng, Freeship), cài đặt app. Có thể dùng spring.smooth (nảy nhẹ 0.1) cho cảm giác xúc giác. |
| fintech | ● recommended | Khoá thẻ, bật thanh toán online: núm phải tới đích dứt khoát, không nảy. Trạng thái cuối phải rõ bằng màu + chữ, không chỉ vị trí núm. |

- **Thông số:** Núm spring.snappy (visualDuration 200ms); lớp màu dur.sm (150ms); easing Núm spring.snappy (bounce 0); màu ease.standard; Track 44×24, núm 20px, đi 20px; animate x của núm, opacity của lớp màu
- **Reduced motion:** Giữ nguyên: núm dịch 20px trong 200ms tại chỗ không gây khó chịu. Nếu muốn tuyệt đối, đổi vị trí tức thì và chỉ fade màu.
- **Liên quan:** `press-scale`, `tab-indicator-shared`

## Là gì
Núm của công tắc trượt từ trái sang phải bằng spring, đồng thời nền đổi sang màu accent. Bấm lại thì trượt về.

## So với bản thuần
**Bản thuần:** Núm nhảy sang đầu kia trong 1 frame, màu đổi đột ngột. Nhìn được trạng thái cuối nhưng không thấy "công tắc đã được gạt".

**Có hiệu ứng:** Núm trượt sang trong ~200ms, dừng dứt khoát. Màu nền tràn vào cùng lúc. Bấm nhanh liên tục, núm đổi hướng giữa chừng mà không giật.

**Tại sao khác:**
- *Mô hình vật lý:* switch mô phỏng công tắc thật. Thấy núm *di chuyển* giúp hiểu đây là điều khiển hai trạng thái, không phải nhãn đổi màu. Liên tục vật thể: cùng một núm, chỉ đổi vị trí.
- *Nhân quả <100ms:* chuyển động bắt đầu ngay frame kế tiếp sau khi bấm; người dùng thấy hệ thống phản ứng trước cả khi núm tới đích.
- *Spring thay vì tween:* spring giữ vận tốc khi bị ngắt. Bấm-bấm nhanh, tween sẽ khởi động lại từ 0 và giật; spring đổi hướng mượt.
- *Hướng = ý nghĩa:* phải là bật. Chuyển động sang phải củng cố quy ước này.

**Khi bản thuần tốt hơn:** Danh sách dài nhiều toggle bị bật/tắt hàng loạt (nút Bật tất cả): 20 núm trượt cùng lúc là nhiễu, đổi tức thì rõ hơn. Toggle mà kết quả cần chờ server (xem Lỗi thường gặp): chuyển động mượt tạo cảm giác "đã xong" sai.

## Khi dùng / khi tránh
- **Dùng:** cài đặt bật/tắt có hiệu lực ngay, bộ lọc nhị phân.
- **Tránh:** lựa chọn cần bấm Lưu mới có hiệu lực (dùng checkbox, theo NN/g); toggle gọi server lâu mà không có trạng thái pending; bounce rõ trong SaaS/fintech.

## Thông số
- Núm: `spring.snappy` (visualDuration 0.2s, bounce 0). App tiêu dùng: `spring.smooth` (bounce 0.1).
- Màu nền: lớp phủ opacity, `dur.sm` (150ms) `ease.standard`.
- Chỉ animate `x` của núm, không animate `left`/`margin-left`.
- `initial={false}`: switch đang bật khi tải trang không trượt từ trái sang.

## Lỗi thường gặp
- Dùng `left` hoặc `justify-content` + `layout` cho núm: reflow mỗi frame hoặc layout animation không cần thiết.
- Quên `role="switch"` + `aria-checked`: screen reader không biết trạng thái.
- Toggle gọi API: núm trượt sang bật, API lỗi, núm âm thầm trượt về. Người dùng không thấy lỗi. Cần thông báo khi rollback (xem optimistic-update).
- Bounce 0.3: núm lắc qua lại ở đích, nhìn như chưa chắc chắn.

## Ghi chú nền tảng
- **iOS:** `Toggle` hệ thống đã có spring riêng. Dùng native, đừng tự vẽ lại.
- **Android:** Material 3 Switch có núm phóng to khi bật và icon trong núm. Dùng component hệ thống.
- **Web:** tự vẽ switch thì bắt buộc dùng `<button role="switch">` hoặc `<input type="checkbox" role="switch">`, điều khiển được bằng Space.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center } from "../demo-kit";

// Kích thước switch: track 44×24, núm 20, lề 2 → núm đi 20px
const TRAVEL = 20;
const track = { position: "relative", width: 44, height: 24, borderRadius: 999, background: "var(--k-line)", border: 0, padding: 0, cursor: "pointer", overflow: "hidden" } as const;
const fill = { position: "absolute", inset: 0, background: "var(--k-accent)" } as const;
const knob = { position: "absolute", top: 2, left: 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgb(0 0 0 / .25)" } as const;

function Row({ children }: { children: ReactNode }) {
  return (
    <Center>
      <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span>Thông báo email</span>
        {children}
      </label>
    </Center>
  );
}

export function Plain() {
  const [on, setOn] = useState(false);
  return (
    <Row>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        <span style={{ ...fill, opacity: on ? 1 : 0 }} />
        <span style={{ ...knob, transform: `translateX(${on ? TRAVEL : 0}px)` }} />
      </button>
    </Row>
  );
}

export function Animated() {
  const [on, setOn] = useState(false);
  return (
    <Row>
      <button role="switch" aria-checked={on} style={track} onClick={() => setOn(!on)}>
        {/* Màu nền: lớp phủ accent fade tại chỗ → ease.standard */}
        <motion.span style={fill} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: dur.sm, ease: ease.standard }} />
        {/* Núm: spring vì người dùng bấm liên tục → spring nối tiếp vận tốc, không giật khi bị ngắt giữa chừng */}
        <motion.span style={knob} initial={false} animate={{ x: on ? TRAVEL : 0 }} transition={spring.snappy} />
      </button>
    </Row>
  );
}
```

Nguồn: [Apple HIG — Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) · [NN/g — Toggle-Switch Guidelines](https://www.nngroup.com/articles/toggle-switch-guidelines/) · [Motion — Transitions (spring)](https://motion.dev/docs/react-transitions)
