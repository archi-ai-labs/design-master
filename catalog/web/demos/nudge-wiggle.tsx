import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

/**
 * Demo GIẢ LẬP "đứng yên" bằng delay 1.2s tính từ lúc mount. Sản phẩm thật: đếm thời gian
 * không có pointermove/keydown (idle detection), reset khi người dùng thao tác.
 */
const IDLE_S = 1.2;

const toolbar = { display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" } as const;
const newChip = { borderColor: "var(--k-accent)", color: "var(--k-accent)", fontWeight: 600 } as const;

export function Plain() {
  return (
    <Center>
      <strong>Báo cáo tháng 11</strong>
      <div style={toolbar}>
        <span className={k.chip}>Lọc</span>
        <span className={k.chip}>Sắp xếp</span>
        <button className={k.chip} style={newChip}><span aria-hidden="true">✨ </span>Mới: Xuất CSV</button>
      </div>
      <p className={k.muted}>Chip lắc sau ~1s (giả lập người dùng đứng yên)</p>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Người dùng đã chạm/rê vào tính năng → thôi nhắc ngay, không lắc tiếp
  const [seen, setSeen] = useState(false);
  const wiggle = !reduce && !seen;
  return (
    <Center>
      <strong>Báo cáo tháng 11</strong>
      <div style={toolbar}>
        <span className={k.chip}>Lọc</span>
        <span className={k.chip}>Sắp xếp</span>
        <motion.button
          className={k.chip}
          style={newChip}
          onPointerEnter={() => setSeen(true)}
          onFocus={() => setSeen(true)}
          onClick={() => setSeen(true)}
          // Lắc xoay nhỏ ±6° (không phải lắc ngang như validation-shake: đây là "gợi ý", không phải "lỗi")
          animate={wiggle ? { rotate: [0, -6, 6, -4, 4, 0] } : { rotate: 0 }}
          // Hữu hạn: 2 lần lắc rồi thôi (tổng ~4s). Không bao giờ repeat: Infinity cho nhắc nhở.
          transition={wiggle ? { duration: dur.lg, ease: ease.standard, delay: IDLE_S, repeat: 1, repeatDelay: dur.xl * 3 } : { duration: dur.sm, ease: ease.standard }}
        >
          ✨ Mới: Xuất CSV
        </motion.button>
      </div>
      <p className={k.muted}>Chip lắc sau ~1s (giả lập người dùng đứng yên)</p>
    </Center>
  );
}
