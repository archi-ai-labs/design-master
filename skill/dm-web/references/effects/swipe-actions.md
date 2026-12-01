<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# swipe-actions — Vuốt dòng để lộ hành động (Swipe actions)
Cử chỉ (gesture) · moderate · cost low · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ◐ restrained | Chỉ trên bản mobile của app (inbox, task). Trên desktop dùng nút hiện khi hover hoặc menu ⋯; kéo ngang bằng chuột rất lạ. |
| marketing | ○ avoid | Trang marketing không có danh sách cần thao tác nhanh trên từng dòng. |
| ecommerce | ● recommended | Giỏ hàng, wishlist, đơn hàng trên mobile: vuốt trái để xoá, vuốt phải để lưu. Luôn kèm Hoàn tác cho thao tác xoá. |
| fintech | ◐ restrained | Được cho lưu trữ thông báo, đánh dấu đã đọc. Không dùng vuốt cho hành động tiền (huỷ lệnh, xoá người nhận) mà không có bước xác nhận. |

- **Thông số:** Thả tay: spring.smooth (~350ms, bounce 0.1); reduced motion dur.xs (100ms). Dòng bị xoá: exit dur.sm (150ms); easing spring.smooth (nối vận tốc tay); exit ease.exit; dòng dưới lấp chỗ spring.snappy qua prop layout; drag='x', dragConstraints ±72px (bề rộng nút), dragElastic 0.15, dragDirectionLock; mở khi kéo > 36px hoặc vận tốc > 400px/s
- **Reduced motion:** Giữ kéo (người dùng tự điều khiển) nhưng khi thả, dòng về vị trí bằng tween dur.xs, không đà spring.
- **Liên quan:** `list-add-remove`, `bottom-sheet-drag`, `carousel-snap-drag`, `delete-on-item`, `confirm-delete-and-edit`, `gesture-has-alternative`, `undo-instead-of-confirm`

## Là gì
Kéo một dòng sang ngang để lộ các nút nằm bên dưới: vuốt trái thấy Xoá, vuốt phải thấy Lưu trữ. Thả tay quá nửa nút thì dòng dừng ở trạng thái mở; chưa tới thì bật về.

## So với bản thuần
**Bản thuần:** Muốn xoá một hoá đơn phải chạm dòng (hoặc nút ⋯) rồi nút Xoá hiện ra tức thì. Không có cử chỉ; dòng nhảy sang trái 72px trong 1 frame.

**Có hiệu ứng:** Dòng bám đúng theo ngón tay, nút Xoá lộ dần đúng theo độ kéo. Thả tay thì dòng trượt tiếp theo đà và dừng gọn ở mép nút, hoặc trôi về nếu kéo chưa đủ.

**Tại sao khác:**
- *Thao tác trực tiếp:* vật di chuyển 1:1 theo tay là phản hồi mạnh nhất có thể; người dùng thấy chính mình đang làm, không phải đang ra lệnh.
- *Liên tục vật thể:* nút không xuất hiện từ hư không, chúng *ở dưới* dòng từ đầu. Mô hình lớp rõ ràng: kéo lớp trên ra để thấy lớp dưới.
- *Trọng lượng/vật lý:* spring nhận vận tốc lúc thả, nên vuốt nhanh-ngắn vẫn mở, kéo chậm thì dừng đúng chỗ. Tween cố định sẽ khựng lại khi vận tốc tay khác vận tốc animation.
- *Tốc độ:* với người dùng quen, vuốt là 1 thao tác thay vì 2 lần chạm (⋯ → Xoá).

**Khi bản thuần tốt hơn:** Cử chỉ vuốt là ẩn: NN/g ghi nhận nhiều người không phát hiện ra, nên nó chỉ được là lối tắt, luôn phải có đường chạm/bấm tương đương. Trên desktop (chuột) và với người dùng công nghệ hỗ trợ, nút hiện rõ hoặc menu ⋯ tốt hơn hẳn. Danh sách mà vuốt ngang đã có nghĩa khác (carousel, chuyển tab) cũng không nên thêm vuốt dòng.

## Khi dùng / khi tránh
- **Dùng:** inbox, giỏ hàng, danh sách việc, thông báo trên mobile: hành động lặp lại nhiều lần trên từng dòng.
- **Tránh:** hành động duy nhất của dòng (đặt nút rõ ràng); hành động nguy hiểm không hoàn tác được; vuốt hết cỡ để xoá ngay (full swipe) mà không có Hoàn tác; desktop.

## Thông số
- Nút ≥ 64–80px bề rộng (vùng chạm ≥ 44px). `dragConstraints` = ± bề rộng nút, `dragElastic` 0.1–0.2 để kéo quá có lực cản.
- Ngưỡng mở: quãng > 50% nút HOẶC vận tốc > ~400px/s.
- Thả tay: `animate(x, đích, spring.smooth)` trên motion value. Dùng `animate` chủ động thay vì prop `animate`, vì đích có thể trùng giá trị cũ (0 → 0) và prop sẽ không chạy lại.
- `touch-action: pan-y` + `dragDirectionLock`: cuộn dọc danh sách vẫn mượt, chỉ bắt kéo ngang.
- Đường thay thế không cần kéo (WCAG 2.5.1, 2.5.7): chạm dòng để mở, hoặc nút ⋯, hoặc custom actions cho screen reader.

## Lỗi thường gặp
- Không có phương án không-vuốt: vi phạm WCAG 2.5.7, người dùng VoiceOver/TalkBack và người dùng mới không bao giờ xoá được.
- Quên `touch-action`: trên mobile trình duyệt giành cử chỉ, dòng không kéo được hoặc trang cuộn theo.
- Nhiều dòng mở cùng lúc: mở dòng mới phải đóng dòng cũ (demo giữ `openId` ở danh sách cha).
- Xoá dòng làm danh sách nhảy lên tức thì: thêm `layout` cho các dòng (xem list-add-remove).
- Xung đột với vuốt mép trái để back của iOS: đừng đặt hành động vuốt phải ở dòng sát mép.

## Ghi chú nền tảng
- **iOS:** `swipeActions` của SwiftUI/UITableView là chuẩn, có full swipe và haptic khi qua ngưỡng. Web mô phỏng nên giữ thứ tự: hành động phá huỷ ở cạnh phải.
- **Android:** Material ít dùng swipe-to-reveal; phổ biến hơn là swipe-to-dismiss kèm snackbar Hoàn tác.
- **Web mobile:** cần kiểm thử trên Safari iOS (cử chỉ back ở mép) và Chrome Android (pull-to-refresh khi kéo chéo).

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, sampleItems, useReduced } from "../demo-kit";

const ACTION_W = 72; // bề rộng mỗi nút lộ ra (≥44px vùng chạm)

type Item = (typeof sampleItems)[number];

/** Lớp nút nằm DƯỚI dòng: trái = Lưu trữ (vuốt phải), phải = Xoá (vuốt trái) */
function Actions({ onArchive, onDelete }: { onArchive: () => void; onDelete: () => void }) {
  const btn = { width: ACTION_W, border: 0, color: "#fff", font: "600 12px/1 inherit", fontFamily: "inherit", cursor: "pointer" };
  return (
    // inset 2px: lớp nút nhỏ hơn dòng một chút để màu nút không lộ ra ở góc bo khi dòng đóng
    <div style={{ position: "absolute", inset: 2, display: "flex", justifyContent: "space-between", borderRadius: 8, overflow: "hidden" }}>
      <button style={{ ...btn, background: "var(--k-ok)" }} onClick={onArchive}>Lưu trữ</button>
      <button style={{ ...btn, background: "var(--k-danger)" }} onClick={onDelete}>Xoá</button>
    </div>
  );
}

function RowContent({ item }: { item: Item }) {
  return (
    <>
      <span>{item.title}</span>
      <span className={k.muted}>{item.meta}</span>
    </>
  );
}

const rowStyle = { position: "relative" as const, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" };

export function Plain() {
  const [items, setItems] = useState(sampleItems);
  const [openId, setOpenId] = useState<number | null>(null);
  const remove = (id: number) => setItems((xs) => xs.filter((x) => x.id !== id));
  // Bản thuần: chạm dòng → nút Xoá hiện ngay (nhảy tức thì), không có cử chỉ kéo
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {items.map((it) => (
          <li key={it.id} style={{ position: "relative" }}>
            <Actions onArchive={() => remove(it.id)} onDelete={() => remove(it.id)} />
            <div
              className={k.card}
              style={{ ...rowStyle, transform: `translateX(${openId === it.id ? -ACTION_W : 0}px)` }}
              role="button"
              tabIndex={0}
              aria-expanded={openId === it.id}
              aria-label={`Hiện thao tác cho ${it.title}`}
              onClick={() => setOpenId(openId === it.id ? null : it.id)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenId(openId === it.id ? null : it.id); } }}
            >
              <RowContent item={it} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

type RowProps = { item: Item; open: boolean; onOpenChange: (open: boolean) => void; onRemove: () => void };

function SwipeRow({ item, open, onOpenChange, onRemove }: RowProps) {
  const x = useMotionValue(0);
  const reduce = useReduced();
  // Thả tay: spring tiếp nối vận tốc ngón tay. Reduced motion: chuyển nhanh, không đà.
  const move = (to: number) => animate(x, to, reduce ? { duration: dur.xs, ease: ease.standard } : spring.smooth);
  const settle = (to: number) => {
    move(to);
    onOpenChange(to !== 0);
  };
  // Chỉ một dòng mở mỗi lúc: dòng khác vừa mở → dòng này tự đóng
  useEffect(() => {
    if (!open && x.get() !== 0) move(0);
  }, [open]); // chỉ chạy khi trạng thái mở từ cha đổi

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // Quyết định bằng quãng kéo HOẶC vận tốc: vuốt nhanh nhưng ngắn vẫn tính là mở
    const flick = Math.abs(info.velocity.x) > 400;
    const far = Math.abs(x.get()) > ACTION_W / 2;
    if (far || flick) settle(Math.sign(flick ? info.velocity.x : x.get()) * ACTION_W);
    else settle(0);
  };

  return (
    <motion.li
      style={{ position: "relative" }}
      // layout: các dòng dưới trượt lên lấp chỗ khi một dòng bị xoá
      layout
      exit={{ opacity: 0, transition: { duration: dur.sm, ease: ease.exit } }}
      transition={spring.snappy}
    >
      <Actions onArchive={onRemove} onDelete={onRemove} />
      <motion.div
        className={k.card}
        style={{ ...rowStyle, x, touchAction: "pan-y" }} // pan-y: vẫn cuộn dọc được, chỉ bắt kéo ngang
        drag="x"
        dragDirectionLock // khoá trục sau vài px đầu: kéo chéo không làm dòng rung ngang
        dragConstraints={{ left: -ACTION_W, right: ACTION_W }}
        dragElastic={0.15} // kéo quá nút: có lực cản, không dừng cứng
        onDragEnd={onDragEnd}
        // Phương án KHÔNG cần kéo (WCAG 2.5.1/2.5.7): chạm dòng để mở/đóng nút Xoá.
        // onTap của Motion không bắn sau khi đã kéo, nên không xung đột với drag.
        onTap={() => settle(x.get() === 0 ? -ACTION_W : 0)}
      >
        <RowContent item={item} />
      </motion.div>
    </motion.li>
  );
}

export function Animated() {
  const [items, setItems] = useState(sampleItems);
  const [openId, setOpenId] = useState<number | null>(null);
  return (
    // layoutScroll: Motion trừ vị trí cuộn của container khi đo layout của các dòng
    <motion.div className={k.scroller} layoutScroll>
      <ul className={k.list}>
        <AnimatePresence initial={false}>
          {items.map((it) => (
            <SwipeRow
              key={it.id}
              item={it}
              open={openId === it.id}
              onOpenChange={(o) => setOpenId((cur) => (o ? it.id : cur === it.id ? null : cur))}
              onRemove={() => setItems((xs) => xs.filter((x) => x.id !== it.id))}
            />
          ))}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
```

Nguồn: [NN/g — Using Swipe to Trigger Contextual Actions](https://www.nngroup.com/articles/contextual-swipe/) · [WCAG 2.5.7 — Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) · [Motion — Gestures (drag)](https://motion.dev/docs/react-gestures)
