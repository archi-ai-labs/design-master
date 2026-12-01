import { useState, type CSSProperties } from "react";
import { Reorder, useDragControls } from "motion/react";
import { spring } from "../tokens";
import { k } from "./_kit";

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
