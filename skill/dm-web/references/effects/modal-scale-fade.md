<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# modal-scale-fade — Dialog phóng nhẹ + mờ dần (Modal scale + fade)
Vào/ra & lớp phủ · subtle · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Chuẩn cho confirm/form dialog. Giữ ≤240ms vào, ≤150ms ra: người dùng mở/đóng dialog hàng trăm lần mỗi ngày. |
| marketing | ● recommended | Có thể dài hơn (dur.lg) cho lightbox/video. Vẫn không bay từ mép màn hình. |
| ecommerce | ● recommended | Trên mobile ưu tiên bottom-sheet-drag thay cho modal giữa màn hình. |
| fintech | ● recommended | Dialog xác nhận giao dịch: không nảy, không chậm. Sự chắc chắn quan trọng hơn sự mềm mại. |

- **Thông số:** Vào dur.md (240ms); ra dur.sm (150ms). Ra luôn nhanh hơn vào; easing Vào ease.enter (decelerate); ra ease.exit (accelerate); backdrop ease.standard; scale 0.96 → 1 (không dùng 0 hoặc 0.5); backdrop chỉ animate opacity
- **Reduced motion:** Bỏ scale, giữ fade opacity (MotionConfig reducedMotion='user' tự làm việc này).
- **Liên quan:** `bottom-sheet-drag`, `popover-origin-scale`, `confirm-delete-and-edit`, `entry-form-in-dialog`, `unsaved-changes-guard`

## Là gì
Dialog xuất hiện bằng cách mờ dần vào và phóng từ ~96% lên 100%, đồng thời nền phía sau tối dần. Khi đóng thì làm ngược lại nhưng nhanh hơn.

## So với bản thuần
**Bản thuần:** Dialog và lớp tối bật ra trong 1 frame. Cả màn hình đổi độ sáng đột ngột như "chớp". Khi đóng, nội dung biến mất và mắt phải tìm lại mình đang ở đâu.

**Có hiệu ứng:** Nền tối dần trong khi dialog "nổi lên" phía trên. Mắt thấy rõ có một lớp mới đè lên lớp cũ, và lớp cũ vẫn còn đó.

**Tại sao khác:**
- *Mô hình không gian (độ sâu):* scale nhỏ → lớn + nền tối là ngôn ngữ của "vật thể tiến lại gần". Người dùng hiểu dialog nằm *trên* trang, đóng nó sẽ quay lại trang. Bản thuần không truyền được quan hệ lớp này.
- *Chống giật thị giác:* thay đổi độ sáng toàn màn hình trong 1 frame gây chói. 240ms đủ để mắt thích nghi.
- *Ra nhanh hơn vào:* khi đóng, người dùng đã có ý định đi tiếp; bắt họ chờ animation ra là cản trở. Vào cần đủ thời gian để định hướng.

**Khi bản thuần tốt hơn:** Khi dialog mở do lỗi hệ thống khẩn (mất kết nối, phiên hết hạn) và mở rất thường xuyên trong tác vụ lặp (power user): có thể rút còn opacity 100ms.

## Khi dùng / khi tránh
- **Dùng:** confirm, form ngắn, lightbox, mọi dialog modal.
- **Tránh:** scale từ 0 hoặc xoay; trượt từ mép trên màn hình xuống (trông như banner quảng cáo); bounce cho dialog xác nhận nguy hiểm.

## Thông số
- Thời lượng so với `tokens.ts`: thang chung để `dur.lg` (400ms) cho modal, sheet. `dur.md` ở đây là mức `surface` của personality precise và tactile, hợp với dialog nhỏ giữa màn hình như demo. Modal lớn, toàn màn hình, hoặc personality expressive: vào `dur.lg`, ra `dur.md`.
- Scale khởi đầu 0.95–0.97. Nhỏ hơn 0.9 trông "zoom" quá đà.
- Backdrop: chỉ opacity. Không blur động trên mobile (đắt; nếu cần blur, để blur tĩnh và chỉ fade opacity).
- Dùng `AnimatePresence` để có animation exit. Thiếu nó, dialog biến mất tức thì dù có `exit`.

## Lỗi thường gặp
- Exit dài bằng hoặc hơn enter → app cảm giác ì.
- Animate `top`/`margin` để căn giữa → giật, tốn layout. Dùng transform.
- Quên focus trap / trả focus về nút mở. Chuyển động không thay được accessibility của dialog.

## Ghi chú nền tảng
- **iOS:** alert hệ thống dùng scale ~1.1 → 1 (phóng *xuống*). Sheet là mặc định cho hầu hết tác vụ, không phải modal giữa màn hình.
- **Android:** Material 3 dialog dùng fade + scale nhẹ, enter emphasized decelerate.
- **Web mobile:** cân nhắc chuyển sang `bottom-sheet-drag`. Vùng ngón cái ở đáy màn hình.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k } from "../demo-kit";

function Dialog({ onClose }: { onClose: () => void }) {
  return (
    <>
      <p style={{ margin: 0, fontWeight: 600 }}>Xoá 3 hoá đơn?</p>
      <p className={k.muted}>Không thể hoàn tác.</p>
      <div className={k.row}>
        <button className={k.btnGhost} onClick={onClose}>Huỷ</button>
        <button className={k.btn} onClick={onClose}>Xoá</button>
      </div>
    </>
  );
}

export function Plain() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở dialog</button>
      {open && (
        <>
          <div className={k.backdrop} onClick={() => setOpen(false)} />
          <div className={k.surface} role="dialog" aria-modal="true">
            <Dialog onClose={() => setOpen(false)} />
          </div>
        </>
      )}
    </Center>
  );
}

export function Animated() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở dialog</button>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop chỉ fade: nó là "ánh sáng", không phải vật thể */}
            <motion.div
              key="backdrop"
              className={k.backdrop}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.standard } }}
              exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
            />
            {/* Dialog: vào chậm-dần (decelerate) từ 96%, ra nhanh hơn vào (accelerate) */}
            <motion.div
              key="dialog"
              className={k.surface}
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: dur.md, ease: ease.enter } }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: dur.sm, ease: ease.exit } }}
            >
              <Dialog onClose={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Center>
  );
}
```

Nguồn: [Material 3 — Easing and duration (enter/exit)](https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration) · [NN/g — Executing UX Animations: Duration and Motion Characteristics](https://www.nngroup.com/articles/animation-duration/) · [Motion — AnimatePresence](https://motion.dev/docs/react-animate-presence)
