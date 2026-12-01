<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# drag-reorder — Kéo thả sắp xếp (Drag to reorder)
Danh sách & bố cục · moderate · cost medium · a11y medium

| Hệ thống | Fit | Lý do |
|---|---|---|
| saas | ● recommended | Sắp ưu tiên task, cột bảng, bước workflow. Kéo từ tay nắm, luôn kèm nút lên/xuống hoặc phím tắt cho bàn phím. |
| marketing | ○ avoid | Landing hầu như không có danh sách người dùng tự sắp xếp. Kéo thả để trang trí là gây khó cho người dùng mobile. |
| ecommerce | ◐ restrained | Chỉ cho danh sách cá nhân (wishlist, thứ tự địa chỉ). Giỏ hàng không cần thứ tự. |
| fintech | ◐ restrained | Sắp xếp tài khoản/thẻ trên trang chủ. Không cho kéo trong danh sách lệnh/giao dịch, nơi thứ tự có ý nghĩa nghiệp vụ. |

- **Thông số:** spring.smooth (visualDuration 350ms, bounce 0.1) cho dòng nhường chỗ và dòng được thả; easing spring.smooth (bị kéo, bị ngắt liên tục → không dùng tween); Reorder.Group axis='y' values/onReorder + Reorder.Item; whileDrag scale 1.02; kéo từ tay nắm (useDragControls, dragListener=false); nút ↑↓ thay thế
- **Reduced motion:** Giữ kéo theo tay (người dùng điều khiển). Có thể bỏ scale khi nhấc; dời chỗ giữ nguyên vì khoảng cách nhỏ.
- **Liên quan:** `list-add-remove`, `swipe-actions`, `carousel-snap-drag`, `keyboard-reachable`, `gesture-has-alternative`

## Là gì
Người dùng nhấn giữ tay nắm ⋮⋮ và kéo một dòng lên/xuống. Dòng đang kéo nhỉnh lên một chút và bám theo tay; các dòng khác tự trượt nhường chỗ khi dòng kéo đi qua. Thả ra, dòng trượt vào khe trống.

## So với bản thuần
**Bản thuần:** Chỉ có nút ↑↓. Mỗi lần bấm, hai dòng đổi chỗ trong 1 frame. Muốn đưa dòng cuối lên đầu phải bấm 3 lần, mỗi lần lại phải tìm xem dòng của mình đang ở đâu.

**Có hiệu ứng:** Cầm dòng lên, kéo thẳng tới vị trí muốn đặt, thấy trước khe trống nó sẽ rơi vào. Một thao tác thay cho nhiều lần bấm.

**Tại sao khác:**
- *Thao tác trực tiếp:* vị trí đích được chọn bằng chính chuyển động tay, không cần đếm "lên mấy bậc". Bám tay 1:1 là phản hồi liên tục, không có độ trễ nhận thức.
- *Xem trước kết quả:* các dòng khác trượt nhường chỗ *trong lúc kéo*, nên người dùng thấy thứ tự mới trước khi cam kết. Thả ra không có bất ngờ.
- *Liên tục vật thể:* dòng nhường chỗ trượt chứ không nhảy, nên mắt vẫn theo được từng dòng. Scale 1.02 + z-index làm dòng đang cầm như nằm "trên" các dòng khác.
- *Spring:* vị trí đích đổi liên tục khi kéo qua lại; spring nhận vận tốc hiện tại nên không giật mỗi lần đổi hướng.

**Khi bản thuần tốt hơn:** Bàn phím, trình đọc màn hình, người khó thao tác chính xác (WCAG 2.5.7 bắt buộc có lối thay thế không cần kéo). Danh sách dài phải cuộn khi kéo: nút "Chuyển lên đầu" hoặc ô nhập số thứ tự nhanh hơn.

## Khi dùng / khi tránh
- **Dùng:** sắp ưu tiên, thứ tự hiển thị do người dùng quyết định, danh sách ngắn (≤ ~15 mục).
- **Tránh:** danh sách có thứ tự tự nhiên (ngày, số tiền); danh sách dài cần auto-scroll; cả dòng là vùng kéo trên mobile (xung đột với cuộn).

## Thông số
- `Reorder.Group axis="y" values={items} onReorder={setItems}`; mỗi `Reorder.Item value={item}`. `value` phải là đúng tham chiếu trong `values`.
- Kéo từ tay nắm: `dragListener={false}` + `useDragControls()`, gọi `controls.start(e)` ở `onPointerDown` của tay nắm; tay nắm `touch-action: none`.
- `whileDrag={{ scale: 1.02 }}`, `transition={spring.smooth}`.
- Luôn có lối thay thế: nút ↑↓, hoặc phím (Space nhấc, mũi tên di chuyển) + `aria-live` thông báo vị trí mới.

## Lỗi thường gặp
- Cả dòng kéo được trên mobile → không cuộn được danh sách.
- Animate `boxShadow` khi nhấc: repaint mỗi frame; dùng scale hoặc lớp shadow đổi opacity.
- Lưu thứ tự lên server ở mỗi lần `onReorder` (gọi liên tục khi kéo) thay vì khi thả.
- Không có lối thay thế bàn phím → vi phạm WCAG 2.5.7.

## Ghi chú nền tảng
- **iOS:** long-press để nhấc (UICollectionView drag & drop), kèm haptic khi nhấc và khi thả.
- **Android:** `ItemTouchHelper` (long-press) và nút tay nắm; Material khuyến nghị nâng elevation khi nhấc.
- **Web desktop:** con trỏ `grab`/`grabbing` trên tay nắm.

## Code (React + Motion — `Animated` là bản dùng; `Plain` để so sánh)
```tsx
import { useState, type CSSProperties } from "react";
import { Reorder, useDragControls } from "motion/react";
import { spring } from "../tokens";
import { k } from "../demo-kit";

type Task = { id: string; title: string };
const initial: Task[] = [
  { id: "a", title: "Đối soát sao kê" },
  { id: "b", title: "Duyệt hoá đơn #1043" },
  { id: "c", title: "Gửi báo cáo quý" },
  { id: "d", title: "Cập nhật hạn mức" },
];

const rowStyle: CSSProperties = { display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", position: "relative" };
const handleStyle: CSSProperties = { cursor: "grab", color: "var(--k-muted)", touchAction: "none", userSelect: "none", padding: "0 2px" };
const moveBtn: CSSProperties = { padding: "3px 7px", fontSize: 12 };

function useTasks() {
  const [items, setItems] = useState(initial);
  // Nút ↑↓: lối thay thế cho kéo thả (WCAG 2.5.7) và là cách duy nhất ở bản thuần
  const move = (from: number, to: number) =>
    setItems((list) => {
      const next = [...list];
      const [it] = next.splice(from, 1);
      next.splice(to, 0, it);
      return next;
    });
  return { items, setItems, move };
}

function MoveButtons({ i, count, move }: { i: number; count: number; move: (a: number, b: number) => void }) {
  return (
    <>
      <button className={k.btnGhost} style={moveBtn} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label="Lên">↑</button>
      <button className={k.btnGhost} style={moveBtn} disabled={i === count - 1} onClick={() => move(i, i + 1)} aria-label="Xuống">↓</button>
    </>
  );
}

export function Plain() {
  const { items, move } = useTasks();
  return (
    <div className={k.scroller}>
      <ul className={k.list}>
        {items.map((t, i) => (
          <li key={t.id} className={k.card} style={rowStyle}>
            <span style={handleStyle} aria-hidden>⋮⋮</span>
            <span style={{ flex: 1 }}>{t.title}</span>
            <MoveButtons i={i} count={items.length} move={move} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ task, i, count, move }: { task: Task; i: number; count: number; move: (a: number, b: number) => void }) {
  // Chỉ kéo từ tay nắm ⋮⋮: bấm nút ↑↓ hay chọn chữ không vô tình kéo dòng
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={task}
      dragListener={false}
      dragControls={controls}
      className={k.card}
      style={rowStyle}
      // Dòng bị nhấc lên nhỉnh hơn 2%: tín hiệu "đang cầm"
      whileDrag={{ scale: 1.02 }}
      // Các dòng khác nhường chỗ + dòng thả vào vị trí: spring mượt, có thể bị ngắt khi kéo tiếp
      transition={spring.smooth}
    >
      <span style={handleStyle} aria-hidden onPointerDown={(e) => controls.start(e)}>⋮⋮</span>
      <span style={{ flex: 1 }}>{task.title}</span>
      <MoveButtons i={i} count={count} move={move} />
    </Reorder.Item>
  );
}

export function Animated() {
  const { items, setItems, move } = useTasks();
  return (
    <div className={k.scroller}>
      {/* values + onReorder: Reorder tự đổi thứ tự mảng khi dòng kéo đi qua tâm dòng bên cạnh */}
      <Reorder.Group axis="y" values={items} onReorder={setItems} className={k.list}>
        {items.map((t, i) => <Row key={t.id} task={t} i={i} count={items.length} move={move} />)}
      </Reorder.Group>
    </div>
  );
}
```

Nguồn: [Motion — Reorder](https://motion.dev/docs/react-reorder) · [NN/g — Drag-and-Drop: How to Design for Ease of Use](https://www.nngroup.com/articles/drag-drop/) · [WCAG 2.2 — 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
