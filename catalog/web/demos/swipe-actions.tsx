import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, sampleItems, useReduced } from "./_kit";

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
