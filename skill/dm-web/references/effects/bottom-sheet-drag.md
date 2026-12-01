<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# bottom-sheet-drag — Bottom sheet kéo để đóng (Bottom sheet drag)
Vào/ra & lớp phủ · moderate · cost low · a11y low

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ ở bản mobile của app (bộ lọc, hành động nhanh). Trên desktop dùng modal hoặc popover; sheet kéo bằng chuột là ngược thói quen. |
| marketing | ◐ restrained | Ít khi cần. Hợp cho chọn ngôn ngữ/chia sẻ trên mobile; không dùng để chứa form đăng ký dài. |
| ecommerce | ● recommended | Mẫu chuẩn trên mobile: chọn size, giỏ hàng nhanh, chọn phương thức giao. Ngón cái với tới, vuốt xuống là đóng. |
| fintech | ● recommended | Hợp cho chọn tài khoản nguồn, phương thức. Bước xác nhận chuyển tiền thì KHÔNG cho vuốt đóng nhầm: tắt drag hoặc hỏi lại. |

- **Thông số:** Vào/ra spring.smooth (visualDuration 350ms, bounce 0.1). Backdrop vào dur.md (240ms), ra dur.sm (150ms); easing spring.smooth cho sheet (bị kéo, bị ngắt); backdrop ease.standard vào, ease.exit ra; drag='y', dragConstraints top 0 bottom 0, dragElastic top 0.05 / bottom 1. Đóng khi offset.y > 56px (~1/3 chiều cao) HOẶC velocity.y > 500px/s; dưới ngưỡng spring về 0
- **Reduced motion:** Giữ kéo theo tay (người dùng tự điều khiển, WCAG 2.3.3 không cấm). Thay spring vào/ra bằng fade opacity dur.sm, hoặc MotionConfig reducedMotion='user'.
- **Liên quan:** `modal-scale-fade`, `drawer-slide`, `swipe-actions`, `pull-to-refresh`, `gesture-has-alternative`

## Là gì
Tấm panel trượt lên từ đáy màn hình. Có thể đóng bằng nút, chạm nền tối, hoặc kéo xuống. Kéo đủ xa hoặc vuốt đủ nhanh thì sheet trôi xuống đóng; kéo ít thì sheet bật về chỗ cũ.

## So với bản thuần
**Bản thuần:** Sheet bật ra trong 1 frame, đóng chỉ bằng nút "Đóng" hoặc chạm nền. Ngón tay kéo vào sheet không có tác dụng gì.

**Có hiệu ứng:** Sheet trồi lên từ đáy, bám theo ngón tay 1:1 khi kéo xuống. Thả nhanh là nó trôi tiếp theo đà; thả chậm, chưa đủ xa thì nó lò xo về.

**Tại sao khác:**
- *Thao tác trực tiếp:* vật đi theo tay không trễ là phản hồi mạnh nhất có thể. Người dùng không cần tìm nút "Đóng" ở góc khó với.
- *Trọng lượng/vật lý:* đóng theo *vận tốc* chứ không chỉ khoảng cách, nên một cú vuốt ngắn mà nhanh cũng đóng được. Đây là kỳ vọng hình thành từ hệ điều hành mobile. Exit dùng spring nên tiếp tục đúng vận tốc ngón tay, không bị "giật phanh" rồi chạy lại.
- *Định hướng:* sheet đến từ đáy, nằm đè lên trang và đi về đáy. Người dùng hiểu trang phía sau vẫn còn và không mất ngữ cảnh.
- *Có thể huỷ:* kéo dở rồi đổi ý thì thả ra, sheet về chỗ cũ. Ngưỡng 1/3 chiều cao tránh đóng nhầm khi chỉ chạm cuộn.

**Khi bản thuần tốt hơn:** Desktop có chuột: kéo panel là thao tác lạ, nút đóng + Esc nhanh hơn. Sheet chứa form đã nhập dở hoặc bước xác nhận tiền: vuốt nhầm làm mất dữ liệu, nên tắt kéo để đóng.

## Khi dùng / khi tránh
- **Dùng:** lựa chọn ngắn trên mobile (size, phương thức thanh toán, bộ lọc), hành động phụ của một mục.
- **Tránh:** nội dung cuộn dài bên trong sheet mà không xử lý xung đột cuộn/kéo; nội dung chính của luồng (nên là trang riêng); desktop.

## Thông số
- `drag="y"`, `dragConstraints={{ top: 0, bottom: 0 }}`, `dragElastic={{ top: 0.05, bottom: 1 }}`: không kéo lên được, kéo xuống bám tay.
- Ngưỡng đóng: offset > ~1/3 chiều cao (56px với sheet 168px) **hoặc** velocity > 500px/s. Đặt tên hằng số, không rải số.
- Dưới ngưỡng: `animate(y, 0, spring.smooth)`. Vào/ra: `spring.smooth`; backdrop chỉ fade opacity.
- Tuỳ chọn: liên kết opacity backdrop với `y` bằng `useTransform` để nền sáng dần khi kéo.

## Lỗi thường gặp
- Chỉ xét offset, bỏ velocity → vuốt nhanh mà sheet bật ngược lại, cảm giác "không nghe lời".
- Exit bằng tween cố định thay vì spring → khi thả tay đang nhanh, sheet chững lại rồi mới chạy.
- Sheet có nội dung cuộn: kéo xuống luôn đóng sheet thay vì cuộn lên. Chỉ cho kéo-đóng khi nội dung đang ở đỉnh, hoặc chỉ kéo từ tay nắm (`useDragControls`).
- Dùng mép dưới sát 0: spring nảy nhẹ làm lộ khe ở đáy. Cho sheet dư xuống dưới vài px.

## Ghi chú nền tảng
- **iOS:** `UISheetPresentationController` có sẵn detents (medium/large) và kéo-đóng; dùng native thay vì tự làm.
- **Android:** Material `BottomSheetDialog`/`ModalBottomSheet` (Compose) có hành vi tương tự.
- **Web mobile:** cẩn thận vùng vuốt về của trình duyệt và thanh địa chỉ co giãn; đặt `touch-action` phù hợp trên tay nắm.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type CSSProperties } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, k } from "../demo-kit";

const SHEET_H = 168;
// Ngưỡng đóng: kéo quá ~1/3 chiều cao HOẶC vuốt nhanh (px/s). Dưới ngưỡng → spring về chỗ cũ.
const CLOSE_OFFSET = 56;
const CLOSE_VELOCITY = 500;

const sheetStyle: CSSProperties = {
  position: "absolute", left: 0, right: 0, bottom: -16, height: SHEET_H + 16, // dư 16px phía dưới: spring nảy nhẹ lên không lộ khe
  borderRadius: "14px 14px 0 0", padding: "8px 16px 0", zIndex: 2, boxSizing: "border-box",
};
const handleStyle: CSSProperties = { width: 36, height: 4, borderRadius: 2, background: "var(--k-line)", margin: "0 auto 10px" };

function SheetBody({ onClose }: { onClose: () => void }) {
  return (
    <>
      <div style={handleStyle} />
      <div className={k.row} style={{ justifyContent: "space-between", marginBottom: 8 }}>
        <strong>Phương thức thanh toán</strong>
        <button className={k.btnGhost} style={{ padding: "6px 10px" }} onClick={onClose}>Đóng</button>
      </div>
      <ul className={k.list}>
        <li className={k.card}>Thẻ Visa •••• 4821</li>
        <li className={k.card}>Ví điện tử</li>
      </ul>
    </>
  );
}

export function Plain() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở sheet</button>
      {open && (
        <>
          <div className={k.backdrop} onClick={() => setOpen(false)} />
          <div className={k.panel} style={sheetStyle} role="dialog" aria-modal="true" aria-label="Thanh toán">
            <SheetBody onClose={() => setOpen(false)} />
          </div>
        </>
      )}
    </Center>
  );
}

function DraggableSheet({ onClose }: { onClose: () => void }) {
  // Giữ motion value để tự spring về 0 bằng spring.smooth khi thả dưới ngưỡng
  const y = useMotionValue(0);
  return (
    <motion.div
      className={k.panel}
      style={{ ...sheetStyle, y }}
      role="dialog"
      aria-modal="true"
      aria-label="Thanh toán"
      // Vào/ra đều bằng spring: nếu đóng bằng cú vuốt, exit tiếp tục từ vận tốc của ngón tay
      initial={{ y: SHEET_H }}
      animate={{ y: 0 }}
      exit={{ y: SHEET_H }}
      transition={spring.smooth}
      drag="y"
      // Không kéo lên quá vị trí mở (gần như cứng); kéo xuống bám tay 1:1
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.05, bottom: 1 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > CLOSE_OFFSET || info.velocity.y > CLOSE_VELOCITY) onClose();
        else animate(y, 0, spring.smooth);
      }}
    >
      <SheetBody onClose={onClose} />
    </motion.div>
  );
}

export function Animated() {
  const [open, setOpen] = useState(false);
  return (
    <Center>
      <button className={k.btn} onClick={() => setOpen(true)}>Mở sheet</button>
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className={k.backdrop}
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: dur.md, ease: ease.standard } }}
            exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
          />
        )}
        {open && <DraggableSheet key="sheet" onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </Center>
  );
}
```

Nguồn: [NN/g — Bottom Sheets: Definition and UX Guidelines](https://www.nngroup.com/articles/bottom-sheet/) · [Apple HIG — Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [Motion — Drag](https://motion.dev/docs/react-drag)
