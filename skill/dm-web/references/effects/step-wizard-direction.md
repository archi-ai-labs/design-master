<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# step-wizard-direction — Trượt theo hướng bước (Step wizard directional slide)
Điều hướng & chuyển trang · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Onboarding, tạo workspace, cấu hình tích hợp 3–5 bước. Trượt ngắn 32px, ra 150ms vào 240ms, không chậm thao tác điền form. |
| marketing | ● recommended | Form đăng ký nhiều bước, quiz chọn gói. Có thể dùng personality expressive nhưng giữ quãng trượt ngắn. |
| ecommerce | ● recommended | Checkout nhiều bước (giao hàng → thanh toán → xác nhận). Hướng lùi rõ giúp người mua dám quay lại sửa địa chỉ. |
| fintech | ● recommended | KYC, mở tài khoản, chuyển tiền nhiều bước. Không nảy; bước xác nhận cuối không nên có hiệu ứng nổi bật hơn các bước khác. |

- **Thông số:** Vào dur.md (240ms); ra dur.sm (150ms). mode wait → tổng ~390ms; easing Vào ease.enter; ra ease.exit; x ±distance.lg (32px) + opacity; hướng = custom={direction} (+1 tiến, -1 lùi)
- **Reduced motion:** direction = 0 → bỏ trượt ngang, chỉ crossfade opacity giữa các bước.
- **Liên quan:** `stack-push-slide`, `page-crossfade`, `progress-indicator`

## Là gì
Trong form nhiều bước, bấm "Tiếp" thì bước cũ trượt ngắn sang trái và mờ đi, bước mới vào từ bên phải. Bấm "Quay lại" thì hướng đảo ngược. Hệ motion của Material gọi đây là *shared axis X*.

## So với bản thuần
**Bản thuần:** Bấm Tiếp hay Quay lại, nội dung thẻ đổi tức thì. Hai hướng trông giống hệt nhau. Nếu hai bước có bố cục tương tự (cùng vài ô input), người dùng có thể không nhận ra đã sang bước khác, chỉ thanh tiến trình nhỏ ở trên là dấu hiệu duy nhất.

**Có hiệu ứng:** Tiến = nội dung chạy sang trái như lật trang tới; lùi = chạy sang phải như lật về. Hướng chuyển động khớp với hướng của nút bấm và của thanh tiến trình.

**Tại sao khác:**
- *Định hướng không gian:* các bước là một dải ngang có thứ tự. Hướng trượt cho biết mình vừa đi tới hay đi lùi trên dải đó mà không cần đọc số bước.
- *Nhân quả:* nút "Tiếp" bên phải → nội dung đến từ phải. Chuyển động nối hành động với kết quả, giảm "mình vừa bấm nhầm nút à?".
- *Chống change blindness:* hai bước giống nhau về bố cục vẫn được đánh dấu là "đã đổi" nhờ nhịp ra–vào.
- *Quãng ngắn (32px), không trượt cả bề rộng:* chỉ cần gợi hướng. Trượt 100% bắt mắt theo dõi một vật đi xa, mỏi và chậm.

**Khi bản thuần tốt hơn:** Wizard chỉ 2 bước, hoặc bước tiếp theo có bố cục khác hẳn (chọn gói → nhập thẻ): thay đổi đã đủ rõ. Form rất dài mà người dùng thường nhảy thẳng tới bước bất kỳ qua stepper: nhảy 1 → 4 bằng trượt một lần đánh lừa cảm giác khoảng cách, đổi tức thì hoặc fade trung thực hơn.

## Khi dùng / khi tránh
- **Dùng:** onboarding, checkout, KYC, cấu hình nhiều bước, carousel giới thiệu có nút Tiếp.
- **Tránh:** tab cùng cấp (không có thứ tự → page-crossfade); điều hướng sâu nông (stack-push-slide); bước báo lỗi validation (giữ nguyên bước, dùng validation-shake hoặc thông báo tại chỗ).

## Thông số
- Quãng trượt distance.lg (32px): đủ gợi hướng, không bắt mắt đuổi theo vật đi xa.
- Ra dur.sm + ease.exit, vào dur.md + ease.enter. `mode="wait"` để không chồng hai bước.
- Hướng truyền qua `custom` ở **cả** `AnimatePresence` và phần tử con. Variant viết dạng hàm `(d) => ({ x: d * 32 })`.
- Đặt `aria-live="polite"` ở khung bước hoặc chuyển focus tới tiêu đề bước mới để screen reader biết đã sang bước.

## Lỗi thường gặp
- Chỉ truyền `custom` cho phần tử con: phần tử đang exit đã rời cây React nên giữ hướng CŨ. Bấm Tiếp rồi Lùi nhanh → bước cũ ra sai hướng.
- Lưu direction ở state riêng rồi setState hai lần: render trung gian dùng hướng cũ. Gộp `[step, direction]` vào một state.
- Không khoá khung chứa (`overflow: hidden`, chiều cao cố định): bước cao thấp khác nhau làm nút Tiếp nhảy lên xuống.
- Animate cả thanh tiến trình và nút bằng trượt: chỉ nội dung bước di chuyển, khung (nút, stepper) đứng yên làm mốc.

## Ghi chú nền tảng
- **iOS:** wizard native thường là push trong navigation stack; khi đó dùng stack-push-slide để có vuốt mép quay lại.
- **Android:** Material Components có sẵn `MaterialSharedAxis` (trục X).
- **Web:** nếu mỗi bước là một URL, đọc hướng từ lịch sử (bước mới lớn hơn hay nhỏ hơn bước cũ) chứ không chỉ từ nút bấm, để nút Back trình duyệt cũng trượt đúng hướng.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { k, useReduced } from "../demo-kit";

const steps = [
  { title: "1. Thông tin công ty", body: "Tên, mã số thuế, địa chỉ." },
  { title: "2. Người liên hệ", body: "Email nhận hoá đơn, số điện thoại." },
  { title: "3. Xác nhận", body: "Kiểm tra lại rồi bấm Hoàn tất." },
];

function Dots({ step }: { step: number }) {
  return (
    <div style={{ display: "flex", gap: 6 }} aria-hidden>
      {steps.map((_, i) => (
        <span key={i} style={{ width: 24, height: 4, borderRadius: 2, background: i <= step ? "var(--k-accent)" : "var(--k-line)" }} />
      ))}
    </div>
  );
}

function Shell({ step, go, children }: { step: number; go: (d: 1 | -1) => void; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      <Dots step={step} />
      {/* overflow hidden: bước mới trượt vào không tràn ra ngoài khung */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }} aria-live="polite">
        {children}
      </div>
      <div className={k.row}>
        <button className={k.btnGhost} disabled={step === 0} onClick={() => go(-1)}>Quay lại</button>
        <button className={k.btn} disabled={step === steps.length - 1} onClick={() => go(1)}>Tiếp</button>
      </div>
    </div>
  );
}

function StepCard({ i }: { i: number }) {
  return (
    <>
      <strong>{steps[i].title}</strong>
      <p className={k.muted}>{steps[i].body}</p>
    </>
  );
}

export function Plain() {
  const [step, setStep] = useState(0);
  return (
    <Shell step={step} go={(d) => setStep((s) => s + d)}>
      <div className={k.card} style={{ position: "absolute", inset: 0 }}>
        <StepCard i={step} />
      </div>
    </Shell>
  );
}

// direction: +1 = tiến (bước mới vào từ phải, bước cũ ra bên trái), -1 = lùi (ngược lại).
// Dùng hàm theo `custom` để CÙNG một variant cho ra hai hướng.
const stepVariants: Variants = {
  enter: (d: number) => ({ x: d * distance.lg, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: dur.md, ease: ease.enter } },
  // Ra nhanh hơn vào; đi về phía ngược hướng bước mới tới
  exit: (d: number) => ({ x: -d * distance.lg, opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }),
};

export function Animated() {
  const [[step, direction], setState] = useState<[number, number]>([0, 1]);
  const reduce = useReduced();
  // Reduced motion: hướng = 0 → x luôn 0, chỉ còn crossfade opacity
  const d = reduce ? 0 : direction;
  return (
    <Shell step={step} go={(dir) => setState(([s]) => [s + dir, dir])}>
      {/* custom ở AnimatePresence là BẮT BUỘC: phần tử đang exit đã bị gỡ khỏi cây,
          chỉ AnimatePresence mới truyền được hướng MỚI cho nó. Thiếu → bấm Lùi ngay sau Tiến
          thì bước cũ vẫn ra theo hướng cũ. mode="wait": bước cũ ra xong bước mới mới vào. */}
      <AnimatePresence mode="wait" custom={d} initial={false}>
        <motion.div
          key={step}
          className={k.card}
          style={{ position: "absolute", inset: 0 }}
          custom={d}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <StepCard i={step} />
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}
```

Nguồn: [Material 3 — Transitions](https://m3.material.io/styles/motion/transitions/transition-patterns) · [Motion — AnimatePresence (custom, mode)](https://motion.dev/docs/react-animate-presence) · [NN/g — Wizards: Definition and Design Recommendations](https://www.nngroup.com/articles/wizards/)
