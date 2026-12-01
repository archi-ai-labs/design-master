<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# progress-indicator — Thanh tiến độ nội suy mượt (Progress indicator)
Trạng thái & chờ tải · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Upload, import CSV, export báo cáo, job chạy nền. Luôn kèm % hoặc x/y bản ghi. Nội suy dur.md, không nảy. |
| marketing | ◐ restrained | Hiếm khi có tác vụ dài. Thanh bước của form nhiều bước là trường hợp hợp lý; đừng dùng thanh giả để kéo dài màn loading trang trí. |
| ecommerce | ● recommended | Tải ảnh đánh giá, xử lý thanh toán nhiều bước. Thanh tiến độ giảm bỏ dở so với spinner khi chờ >10s. |
| fintech | ● recommended | Upload giấy tờ KYC, sao kê. Chỉ hiển thị tiến độ thật từ server; không dùng thanh giả cho bước chuyển tiền (người dùng tưởng đã xong). |

- **Thông số:** Nội suy giữa hai bước dur.md (240ms); phải nhỏ hơn khoảng cách giữa hai lần cập nhật; easing ease.standard (đổi giá trị tại chỗ); Animate scaleX với transform-origin trái (không animate width); số % dùng tabular-nums; role=progressbar + aria-valuenow
- **Reduced motion:** Giữ nguyên hoặc bỏ nội suy (nhảy bước). Thanh lớn dần tại chỗ không gây khó chịu tiền đình; thanh indeterminate lặp vô hạn thì phải dừng.
- **Liên quan:** `skeleton-shimmer`, `button-state-morph`, `scroll-progress-bar`, `number-ticker`, `response-time-feedback`

## Là gì
Thanh tiến độ xác định (determinate) cho tác vụ dài: mỗi khi server báo % mới, thanh trượt mượt tới giá trị mới trong 240ms thay vì nhảy cóc. Số % hiển thị bên cạnh.

Khi nào cần thanh % (từ ~10s) và nút Huỷ là việc của rule `response-time-feedback`. Hiệu ứng này chỉ lo cách thanh nội suy giữa hai giá trị.

## So với bản thuần
**Bản thuần:** Thanh nhảy cóc theo từng bước server gửi về: 8% → 23% → 31%, mỗi lần giật một đoạn. Giữa các bước thanh đứng yên hoàn toàn, nhất là khi bước cách nhau >1s trông như bị treo.

**Có hiệu ứng:** Thanh tăng liên tục, mượt. Các bước không đều vẫn đọc thành một dòng tiến tới.

**Tại sao khác:**
- *Cảm nhận chờ:* chuyển động liên tục cho cảm giác hệ thống đang làm việc; thanh đứng yên dù chỉ 1s cũng làm người dùng nghi treo. NN/g: tác vụ >10s cần chỉ báo có tiến độ, nếu không người dùng bỏ đi.
- *Liên tục:* nhảy cóc là chuỗi trạng thái rời rạc, mắt phải so sánh trước/sau. Nội suy là một vật đang lớn lên, theo dõi bằng ngoại vi mà không cần nhìn kỹ.
- *Trung thực:* nội suy chỉ làm mượt **giữa hai giá trị thật**. Thời lượng nội suy < khoảng cách cập nhật, nên thanh không bao giờ tụt sau hay vượt trước số %.

**Khi bản thuần tốt hơn:** Bước cập nhật quá dày (mỗi 50ms): thanh đã mượt sẵn, nội suy chỉ gây trễ. Bước rời rạc có nghĩa (bước 2/5 của wizard): nhảy rõ từng bậc tốt hơn trượt mượt. Tác vụ <1s: không cần thanh nào (NN/g).

## Khi dùng / khi tránh
- **Dùng:** upload, import/export, xử lý hàng loạt, cài đặt: tác vụ đo được tiến độ và dự kiến từ ~10s, kèm nút Huỷ (`response-time-feedback`). Dưới ~10s: chữ "Đang …" và spinner trên nút (button-state-morph).
- **Tránh:** thanh giả chạy theo thời gian không gắn với tiến độ thật (đặc biệt fintech); thanh đứng ở 99% hàng chục giây; thanh indeterminate khi có thể đo được tiến độ; tác vụ <1s.

## Thông số
- Nội suy `dur.md` (240ms) `ease.standard`. Thời lượng phải nhỏ hơn khoảng cách giữa hai lần cập nhật (demo: 240ms < 450ms).
- Animate `scaleX` + `transform-origin: left`. Không animate `width` (reflow mỗi frame).
- Số %: `font-variant-numeric: tabular-nums` để chữ số không nhảy ngang.
- Indeterminate (không đo được): dải chạy lặp vô hạn, `ease.linear` hoặc standard, bắt buộc dừng khi reduced motion.
- `role="progressbar"`, `aria-valuenow/min/max`, nhãn mô tả việc đang làm.

## Lỗi thường gặp
- Spring có bounce: thanh vượt quá giá trị thật rồi lùi lại, đọc như tiến độ bị mất.
- Thanh 100% xong nhưng không có trạng thái hoàn tất (chữ/icon): người dùng không biết đã xong hay đang xử lý bước cuối.
- Dùng tween dài (1s) với cập nhật dày: thanh luôn đi sau số %.
- Đổi `width` theo % thay vì transform.

## Ghi chú nền tảng
- **iOS:** `ProgressView(value:)` hệ thống đã nội suy. Dùng native.
- **Android:** Material 3 `LinearProgressIndicator` có animation tiến độ sẵn và dạng indeterminate.
- **Web:** `<progress>` gốc khó style và không nội suy; tự vẽ thì giữ đủ thuộc tính ARIA.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k } from "../demo-kit";

// Giả lập upload: server báo tiến độ theo từng bước không đều (như thực tế), mỗi 450ms
const STEPS = [0, 8, 23, 31, 52, 60, 78, 91, 100];
const STEP_MS = 450;

function useUpload() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= STEPS.length - 1) return;
    const t = setTimeout(() => setI(i + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [i]);
  return STEPS[i];
}

const track = { position: "relative", width: 260, height: 6, borderRadius: 999, background: "var(--k-line)", overflow: "hidden" } as const;
// Thanh đầy đủ chiều rộng, thu bằng scaleX từ mép trái → chỉ transform, không animate width
const fill = { position: "absolute", inset: 0, background: "var(--k-accent)", transformOrigin: "0% 50%" } as const;

function Label({ p }: { p: number }) {
  return (
    <div style={{ width: 260, display: "flex", justifyContent: "space-between" }}>
      <span>{p < 100 ? "Đang tải lên hoa-don-q3.pdf" : "Đã tải lên hoa-don-q3.pdf"}</span>
      <span className={k.muted} style={{ fontVariantNumeric: "tabular-nums" }}>{p}%</span>
    </div>
  );
}

export function Plain() {
  const p = useUpload();
  return (
    <Center>
      <Label p={p} />
      <div style={track} role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ tải lên">
        {/* Bản thuần: thanh nhảy cóc theo từng bước */}
        <div style={{ ...fill, transform: `scaleX(${p / 100})` }} />
      </div>
    </Center>
  );
}

export function Animated() {
  const p = useUpload();
  return (
    <Center>
      <Label p={p} />
      <div style={track} role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ tải lên">
        <motion.div
          style={fill}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: p / 100 }}
          // Nội suy giữa 2 bước: dur.md (240ms) < STEP_MS → thanh luôn tới đích trước khi có bước mới, không tụt lại sau số %
          // ease.standard: đổi giá trị tại chỗ, tăng tốc nhẹ rồi chậm lại ở đích
          transition={{ duration: dur.md, ease: ease.standard }}
        />
      </div>
    </Center>
  );
}
```

Nguồn: [NN/g — Progress Indicators Make a Slow System Less Insufferable](https://www.nngroup.com/articles/progress-indicators/) · [NN/g — Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) · [Carbon — Progress bar (usage)](https://carbondesignsystem.com/components/progress-bar/usage/)
