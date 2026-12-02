<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# stack-push-slide — Đẩy màn mới vào chồng (Stack push / pop slide)
Điều hướng & chuyển trang · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ cho panel chi tiết trên mobile hoặc drawer nhiều tầng. Trên desktop nhiều cột, chi tiết mở ở cột phải, không cần trượt cả màn. |
| marketing | ○ avoid | Website marketing không có ngăn xếp màn hình; trượt route kiểu app trên web desktop trông như slideshow và làm nút Back trình duyệt khó hiểu. |
| ecommerce | ● recommended | Danh sách → chi tiết sản phẩm → đánh giá trên mobile. Người dùng app đã quen mô hình này từ iOS/Android. |
| fintech | ● recommended | Tài khoản → giao dịch → chi tiết giao dịch. Hướng trượt nhất quán giúp biết đang ở tầng nào. Không nảy. |

- **Thông số:** Push dur.lg (400ms); pop dur.md (240ms); easing Push ease.enter; pop ease.exit; Màn mới x 100% → 0; màn dưới x 0 → -30% và tối 18%; bóng tĩnh ở mép trái màn mới
- **Reduced motion:** Bỏ trượt ngang, màn mới chỉ fade (dur.sm–dur.md); màn dưới đứng yên, vẫn tối nhẹ.
- **Liên quan:** `page-crossfade`, `step-wizard-direction`, `drawer-slide`, `clear-breadcrumb`

## Là gì
Đi sâu một tầng (danh sách → chi tiết): màn mới trượt vào từ phải và đè lên, màn cũ lùi sang trái một đoạn ngắn và tối đi. Quay lại thì ngược lại. Đây là điều hướng ngăn xếp (navigation stack) của iOS.

## So với bản thuần
**Bản thuần:** Chạm một hoá đơn, màn chi tiết thay thế danh sách trong 1 frame. Bấm "‹ Hoá đơn" thì danh sách hiện lại. Không có gì cho biết chi tiết nằm "sâu hơn" danh sách, hay danh sách vẫn còn giữ vị trí cuộn.

**Có hiệu ứng:** Chi tiết đi vào từ phải, danh sách vẫn thấy được ở mép trái, tối và lùi lại. Khi quay về, chi tiết trượt ra phải và danh sách tiến lên đúng chỗ cũ.

**Tại sao khác:**
- *Bản đồ không gian:* trục ngang mã hoá độ sâu: phải = sâu hơn, trái = nông hơn. Sau vài lần, người dùng đoán được nút lùi và vuốt mép trái sẽ đưa họ đi đâu mà không cần đọc.
- *Liên tục vật thể:* màn dưới không biến mất mà lùi và tối lại, nên não hiểu nó vẫn ở đó, chờ quay lại. Đây cũng là lý do người dùng tin vị trí cuộn được giữ.
- *Phân cấp lớp:* bóng đổ ở mép và lớp tối 18% cho biết màn nào ở trên, cùng ngôn ngữ độ sâu như modal.
- *Pop nhanh hơn push:* quay lại là thao tác người dùng đã chủ đích, họ biết mình về đâu nên không cần thời gian định hướng.

**Khi bản thuần tốt hơn:** Web desktop có nhiều cột hoặc master–detail cạnh nhau: chi tiết chỉ cần hiện ở cột phải, trượt cả màn là thừa. Cũng không nên khi người dùng nhảy ngang giữa các mục cùng cấp (dùng page-crossfade), vì trượt sẽ gán sai quan hệ sâu/nông.

## Khi dùng / khi tránh
- **Dùng:** điều hướng phân cấp trên mobile: danh sách → chi tiết → chi tiết con, cài đặt nhiều tầng.
- **Tránh:** tab bar/bottom nav (cùng cấp); mở form tạo mới (dùng modal/sheet từ dưới lên vì đó là tác vụ tạm, không phải tầng sâu hơn); trượt khoảng cách toàn màn trên desktop rộng.

## Thông số
- Push dur.lg (400ms, ease.enter), pop dur.md (240ms, ease.exit). personality precise có thể dùng 300ms cho cả push.
- Màn dưới lùi 25–33% bề rộng (parallax nhẹ), không lùi 100%: phải còn thấy nó.
- Lớp tối màn dưới 10–20% opacity. Bóng màn trên là bóng tĩnh, không animate `boxShadow`.
- Màn dưới cần `inert`/`aria-hidden` khi bị phủ để focus và screen reader không lọt xuống.

## Lỗi thường gặp
- Đảo hướng: push trượt từ trái, hoặc pop cũng trượt vào từ phải. Phá vỡ bản đồ không gian ngay lập tức.
- Màn cũ unmount khi push: mất vị trí cuộn và state, quay lại thì danh sách về đầu.
- Dùng cùng hướng trượt cho cả nút Back trình duyệt và link sâu: cần biết hướng điều hướng (push/pop) để chọn hướng animation.
- Thời lượng ≥500ms: người dùng mở 10 chi tiết liên tiếp sẽ thấy app ì.

## Ghi chú nền tảng
- **iOS:** UINavigationController làm sẵn, kèm vuốt mép trái để pop có thể ngắt giữa chừng. Web mô phỏng nên hỗ trợ cả cử chỉ này hoặc ít nhất không xung đột với vuốt back của Safari.
- **Android:** Material Components thường dùng shared axis X (trượt ngắn + fade) thay vì trượt cả màn; cả hai đều giữ đúng hướng sâu/nông.
- **Web mobile:** Safari/Chrome có cử chỉ back riêng; nếu đồng thời chạy animation pop sẽ thấy hai lần trượt. Kiểm tra `popstate` có đến từ cử chỉ hệ thống để bỏ animation.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { k, sampleItems, useReduced } from "../demo-kit";

type Item = (typeof sampleItems)[number];

const screen = { position: "absolute" as const, inset: 0, background: "var(--k-soft)", display: "flex", flexDirection: "column" as const };
const bar = { height: 44, flexShrink: 0, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", fontWeight: 600 };

function ListScreen({ onOpen }: { onOpen: (it: Item) => void }) {
  return (
    <>
      <div style={bar}>Hoá đơn</div>
      <ul className={k.list} style={{ padding: 12 }}>
        {sampleItems.slice(0, 3).map((it) => (
          <li key={it.id}>
            <button className={k.card} style={{ width: "100%", display: "flex", justifyContent: "space-between", font: "inherit", color: "inherit", cursor: "pointer" }} onClick={() => onOpen(it)}>
              <span>{it.title}</span>
              <span className={k.muted}>{it.meta} ›</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function DetailScreen({ item, onBack }: { item: Item; onBack: () => void }) {
  return (
    <>
      <div style={bar}>
        {/* Nút lùi ghi TÊN màn trước: cùng với hướng trượt, cho biết "đi lùi sẽ về đâu" */}
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={onBack}><span aria-hidden="true">‹ </span>Hoá đơn</button>
        {item.title}
      </div>
      <div style={{ padding: 16 }}>
        <strong style={{ fontSize: 24 }}>{item.meta}</strong>
        <p className={k.muted}>Hạn thanh toán 15/12 · Chưa thanh toán</p>
      </div>
    </>
  );
}

export function Plain() {
  const [item, setItem] = useState<Item | null>(null);
  return (
    <div style={screen}>
      {item ? <DetailScreen item={item} onBack={() => setItem(null)} /> : <ListScreen onOpen={setItem} />}
    </div>
  );
}

export function Animated() {
  const [item, setItem] = useState<Item | null>(null);
  const reduce = useReduced();
  const pushed = item !== null;
  // Push dùng dur.lg + ease.enter (màn mới "đáp xuống"); pop nhanh hơn với ease.exit
  const t = pushed ? { duration: dur.lg, ease: ease.enter } : { duration: dur.md, ease: ease.exit };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Màn dưới KHÔNG biến mất: lùi sang trái 30% (parallax nhẹ) và tối đi → vẫn "nằm dưới" chồng */}
      <motion.div
        style={screen}
        animate={{ x: pushed && !reduce ? "-30%" : 0 }}
        transition={t}
        aria-hidden={pushed}
        inert={pushed}
      >
        <ListScreen onOpen={setItem} />
        <motion.div
          style={{ position: "absolute", inset: 0, background: "rgb(16 18 24 / .18)", pointerEvents: "none" }}
          initial={false}
          animate={{ opacity: pushed ? 1 : 0 }}
          transition={t}
        />
      </motion.div>
      <AnimatePresence>
        {item && (
          <motion.div
            key="detail"
            // Bóng đổ tĩnh ở mép trái: nhấn mạnh màn mới nằm TRÊN màn cũ (không animate boxShadow)
            style={{ ...screen, boxShadow: "-8px 0 24px rgb(16 24 40 / .15)" }}
            // Reduced motion: bỏ trượt ngang, chỉ fade
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0, transition: { duration: dur.sm, ease: ease.exit } } : { x: "100%", transition: { duration: dur.md, ease: ease.exit } }}
            transition={{ duration: dur.lg, ease: ease.enter }}
          >
            <DetailScreen item={item} onBack={() => setItem(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

Nguồn: [Material 3 — Transitions](https://m3.material.io/styles/motion/transitions/transition-patterns) · [NN/g — The Role of Animation and Motion in UX](https://www.nngroup.com/articles/animation-purpose-ux/) · [Motion — AnimatePresence](https://motion.dev/docs/react-animate-presence)
