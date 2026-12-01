<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# card-expand-shared — Thẻ mở rộng thành chi tiết (Card expand (shared element))
Danh sách & bố cục · expressive · cost medium · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Hợp cho thẻ dashboard mở thành chi tiết. spring.smooth hơi mềm cho tool làm việc; dùng spring.snappy và chỉ khi không mở/đóng liên tục. |
| marketing | ● recommended | Thẻ case study, gói giá, thành viên đội ngũ mở rộng. Đây là chuyển cảnh đẹp nhất đáng đầu tư trên landing. |
| ecommerce | ● recommended | Thẻ sản phẩm → trang/sheet chi tiết, ảnh giữ nguyên vật thể. Người dùng không mất món hàng vừa chọn giữa lưới. |
| fintech | ○ avoid | Mở chi tiết giao dịch/thẻ: khung giãn 350ms kèm chữ dời chỗ làm chậm việc đọc số. Dùng drawer hoặc trang chi tiết đổi nhanh. |

- **Thông số:** spring.smooth (visualDuration 350ms, bounce 0.1) cho khung; nội dung phụ fade dur.sm (150ms), trễ dur.sm; easing spring.smooth (có thể bị ngắt khi đóng giữa chừng); nội dung phụ ease.enter; Cùng layoutId giữa thẻ trong lưới và panel chi tiết; chữ bên trong layout='position'; borderRadius trong style; ô giữ chỗ trong lưới; LayoutGroup id riêng
- **Reduced motion:** Thay chuyển cảnh giãn khung bằng fade chéo opacity (crossfade) dur.sm; MotionConfig reducedMotion='user' tắt layout animation.
- **Liên quan:** `tab-indicator-shared`, `modal-scale-fade`, `accordion-expand`, `page-crossfade`

## Là gì
Bấm một thẻ trong lưới, chính thẻ đó giãn ra (vị trí + kích thước) thành panel chi tiết. Tiêu đề và giá trượt theo, nội dung chi tiết mờ dần vào khi khung gần giãn xong. Đóng thì panel co về đúng ô cũ trong lưới. Còn gọi là shared element transition / container transform.

## So với bản thuần
**Bản thuần:** Bấm thẻ, một panel chi tiết đè lên trong 1 frame. Đóng thì panel biến mất và lưới hiện lại. Hai trạng thái không có liên hệ nhìn thấy được; người dùng phải nhớ mình vừa mở thẻ nào.

**Có hiệu ứng:** Thẻ "Pro" lớn lên thành chi tiết "Pro". Đóng lại, nó thu về đúng ô của mình trong lưới, nơi mắt người dùng muốn tiếp tục.

**Tại sao khác:**
- *Object constancy (liên tục vật thể):* não theo dõi một vật qua chuyển động liên tục như một thực thể duy nhất. Khi khung thẻ nội suy liên tục từ ô nhỏ thành panel lớn, người dùng *thấy* chi tiết là thẻ đó chứ không phải một màn hình mới thay thế. `layoutId` thực hiện điều này: Motion đo hai khung có cùng id và nội suy vị trí + kích thước bằng transform.
- *Định hướng hai chiều:* chuyển cảnh nói luôn đường về. Đóng là "thu nhỏ về chỗ cũ", nên người dùng không mất vị trí trong lưới dài.
- *Phân cấp:* nội dung chỉ có ở trạng thái chi tiết hiện *sau* khi khung đã giãn, nên mắt đọc tiêu đề đã quen trước, rồi tới thông tin mới.
- *Chi phí:* đây là chuyển động lớn nhất trong nhóm layout (dịch chuyển + scale toàn khung). Đẹp nhưng chậm hơn mở drawer, và dễ gây khó chịu tiền đình nếu panel phủ cả màn hình.

**Khi bản thuần tốt hơn:** Duyệt nhanh nhiều bản ghi liên tiếp (mở, đọc, đóng, mở tiếp), dữ liệu tài chính cần đọc ngay, và khi thẻ và chi tiết khác nhau nhiều về nội dung đến mức "cùng một vật" là giả.

## Khi dùng / khi tránh
- **Dùng:** thẻ sản phẩm → chi tiết, gói giá → so sánh, ảnh thumbnail → lightbox, thẻ dashboard → phóng to.
- **Tránh:** nội dung bên trong thay đổi bố cục hoàn toàn (chữ sẽ nhảy); lưới cuộn dài mà không xử lý `layoutScroll`; nhiều lớp shared element lồng nhau.

## Thông số
- Thẻ trong lưới và panel chi tiết dùng cùng `layoutId`; khi mở, thay thẻ trong lưới bằng ô giữ chỗ cùng kích thước (`visibility: hidden`) để lưới không sập.
- Chữ bên trong: `layout="position"` để chỉ dời vị trí, không bị scale méo theo khung.
- `borderRadius` (và `boxShadow` nếu có) đặt trong `style` để Motion bù méo khi scale.
- `transition={spring.smooth}`; nội dung phụ fade dur.sm với delay dur.sm.
- Thẻ vừa đóng có `zIndex` cao hơn để bay về không bị thẻ bên cạnh đè.
- `<LayoutGroup id={useId()}>` vì `layoutId` toàn cục trên trang.

## Lỗi thường gặp
- Góc bo méo thành elip trong lúc giãn: `borderRadius` chỉ nằm trong class CSS.
- Chữ bị kéo giãn như ảnh: quên `layout="position"` trên con.
- Thẻ gốc vẫn hiển thị trong lưới khi panel mở → hai bản sao cùng lúc.
- Nội dung chi tiết hiện ngay từ đầu, bị bóp méo trong khung đang giãn.
- Quên focus trap/Esc vì panel trông như "chỉ là thẻ to ra": về hành vi nó là dialog.

## Ghi chú nền tảng
- **iOS:** zoom navigation transition (iOS 18+) và matchedGeometryEffect (SwiftUI) là bản native.
- **Android:** Material container transform; Compose `SharedTransitionLayout`.
- **Web:** View Transitions API (`view-transition-name`) là lựa chọn không cần thư viện cho chuyển trang; trong cùng component, `layoutId` đơn giản hơn.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useId, useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "../demo-kit";

const plans = [
  { id: "basic", name: "Cơ bản", price: "99.000 ₫", desc: "1 người dùng, 100 hoá đơn/tháng, xuất CSV." },
  { id: "pro", name: "Pro", price: "299.000 ₫", desc: "5 người dùng, không giới hạn hoá đơn, đối soát tự động." },
  { id: "biz", name: "Doanh nghiệp", price: "Liên hệ", desc: "SSO, phân quyền chi tiết, hỗ trợ riêng 24/7." },
];
type Plan = (typeof plans)[number];

const grid: CSSProperties = { position: "absolute", inset: 16, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, alignItems: "start" };
// borderRadius đặt trong style (không chỉ trong class) để Motion bù méo góc khi scale
const cardStyle: CSSProperties = { font: "inherit", color: "inherit", textAlign: "left", cursor: "pointer", display: "flex", flexDirection: "column", gap: 2, borderRadius: 10, position: "relative" };
const detailStyle: CSSProperties = { position: "absolute", inset: 10, zIndex: 3, display: "flex", flexDirection: "column", gap: 4, borderRadius: 10, boxShadow: "0 12px 32px rgb(16 24 40 / .18)" };

export function Plain() {
  const [sel, setSel] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === sel);
  return (
    <>
      <div style={grid}>
        {plans.map((p) =>
          p.id === sel ? (
            <div key={p.id} className={k.card} style={{ ...cardStyle, visibility: "hidden" }}><Face p={p} /></div>
          ) : (
            <button key={p.id} className={k.card} style={cardStyle} onClick={() => setSel(p.id)}><Face p={p} /></button>
          ),
        )}
      </div>
      {plan && (
        <div className={k.card} style={detailStyle} role="dialog" aria-label={plan.name}>
          <Face p={plan} />
          <p className={k.muted}>{plan.desc}</p>
          <Actions onClose={() => setSel(null)} />
        </div>
      )}
    </>
  );
}

function Face({ p, animated = false }: { p: Plan; animated?: boolean }) {
  // layout="position": chữ chỉ dời vị trí, không bị scale méo theo khung đang giãn
  const Strong = animated ? motion.strong : "strong";
  const Span = animated ? motion.span : "span";
  return (
    <>
      <Strong layout={animated ? "position" : undefined}>{p.name}</Strong>
      <Span layout={animated ? "position" : undefined} className={k.muted}>{p.price}</Span>
    </>
  );
}

function Actions({ onClose }: { onClose: () => void }) {
  return (
    <div className={k.row} style={{ marginTop: "auto" }}>
      <button className={k.btnGhost} onClick={onClose}>Đóng</button>
      <button className={k.btn}>Chọn gói</button>
    </div>
  );
}

export function Animated() {
  const [sel, setSel] = useState<string | null>(null);
  // Card vừa đóng nằm trên các card khác khi bay về, không bị card bên phải đè
  const [last, setLast] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === sel);
  const group = useId(); // layoutId là toàn cục → cô lập theo từng instance demo
  return (
    <LayoutGroup id={group}>
      <div style={grid}>
        {plans.map((p) =>
          p.id === sel ? (
            // Ô giữ chỗ: lưới không sập khi card đang "ở" trạng thái mở rộng
            <div key={p.id} className={k.card} style={{ ...cardStyle, visibility: "hidden" }}><Face p={p} /></div>
          ) : (
            <motion.button
              key={p.id}
              layoutId={`plan-${p.id}`}
              className={k.card}
              style={{ ...cardStyle, zIndex: p.id === last ? 2 : 1 }}
              transition={spring.smooth}
              onClick={() => { setSel(p.id); setLast(p.id); }}
            >
              <Face p={p} animated />
            </motion.button>
          ),
        )}
      </div>
      {plan && (
        // Cùng layoutId với card trong lưới: Motion đo 2 khung và nội suy vị trí + kích thước → cùng MỘT vật giãn ra
        <motion.div key={plan.id} layoutId={`plan-${plan.id}`} className={k.card} style={detailStyle} transition={spring.smooth} role="dialog" aria-label={plan.name}>
          <Face p={plan} animated />
          {/* Nội dung chỉ có ở trạng thái mở: hiện sau khi khung đã giãn gần xong */}
          <motion.p className={k.muted} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: dur.sm, delay: dur.sm, ease: ease.enter } }}>
            {plan.desc}
          </motion.p>
          <Actions onClose={() => setSel(null)} />
        </motion.div>
      )}
    </LayoutGroup>
  );
}
```

Nguồn: [Motion — Layout animations (shared layout, layoutId)](https://motion.dev/docs/react-layout-animations) · [Material 3 — Transition patterns (container transform)](https://m3.material.io/styles/motion/transitions/transition-patterns) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/)
