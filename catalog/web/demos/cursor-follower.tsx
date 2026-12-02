import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k, useReduced } from "./_kit";

const SIZE = 28;
const area = { position: "absolute", inset: 0, display: "flex", gap: 12, alignItems: "center", justifyContent: "center" } as const;
const cardStyle = { width: 120, cursor: "pointer" } as const;
// pointerEvents none: vòng tròn KHÔNG được chặn click của phần tử bên dưới
const ringStyle = { position: "absolute", left: 0, top: 0, width: SIZE, height: SIZE, borderRadius: "50%", border: "1.5px solid var(--k-accent)", pointerEvents: "none" } as const;

function Cards({ onTarget }: { onTarget?: (on: boolean) => void }) {
  return (
    <>
      {[["aurora", "Dự án Aurora"], ["nimbus", "Dự án Nimbus"]].map(([slug, t]) => (
        <a key={slug} href={`/projects/${slug}`} className={k.card} style={cardStyle} onClick={(e) => e.preventDefault()} onPointerEnter={() => onTarget?.(true)} onPointerLeave={() => onTarget?.(false)}>
          <strong>{t}</strong>
          <p className={k.muted}>Xem case study →</p>
        </a>
      ))}
    </>
  );
}

export function Plain() {
  return (
    <div style={area}>
      <Cards />
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Spring tạo độ trễ "đuổi theo". Đây là thứ phân biệt follower với con trỏ thật, nhưng cũng là độ trễ thật.
  const x = useSpring(mx, spring.snappy);
  const y = useSpring(my, spring.snappy);
  const [inside, setInside] = useState(false);
  const [onTarget, setOnTarget] = useState(false);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return; // cảm ứng: không có con trỏ để theo
    const r = e.currentTarget.getBoundingClientRect(); // toạ độ tương đối với khung, không phải viewport
    const nx = e.clientX - r.left - SIZE / 2;
    const ny = e.clientY - r.top - SIZE / 2;
    if (!inside) {
      // Lần đầu vào khung: đặt thẳng tại con trỏ (jump), không để spring "bay" từ góc (0,0) tới
      mx.jump(nx);
      my.jump(ny);
      x.jump(nx);
      y.jump(ny);
      setInside(true);
    } else {
      mx.set(nx);
      my.set(ny);
    }
  }

  return (
    // Con trỏ hệ thống GIỮ NGUYÊN (không cursor: none): follower chỉ là lớp trang trí đi kèm
    <div style={area} onPointerMove={onMove} onPointerLeave={() => setInside(false)}>
      <Cards onTarget={setOnTarget} />
      {/* Reduced motion: không render follower (vật trôi theo có độ trễ gây khó chịu) */}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ ...ringStyle, x, y }}
          initial={{ opacity: 0, scale: 1 }}
          // Phình to trên phần tử bấm được: phần thưởng hover duy nhất follower thêm vào
          animate={{ opacity: inside ? 1 : 0, scale: onTarget ? 1.8 : 1 }}
          transition={{ duration: dur.sm, ease: ease.standard }}
        />
      )}
    </div>
  );
}
