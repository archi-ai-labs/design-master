import { motion } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { k, useReduced } from "./_kit";

// Tách dòng THỦ CÔNG theo ý nghĩa. Tách tự động theo bề rộng sẽ đổi khi đổi cỡ màn hình
// (cần đo lại khi resize), và dễ cắt giữa cụm từ.
const lines = ["Thanh toán quốc tế", "nhanh như", "chuyển khoản nội địa."];
const full = lines.join(" ");

const h1 = { margin: 0, fontSize: 28, lineHeight: 1.15, letterSpacing: -0.5 };
// overflow hidden ở dòng cha = "mặt nạ". paddingBottom chừa chỗ cho chân chữ (g, y, dấu nặng) không bị cắt.
const mask = { display: "block", overflow: "hidden", paddingBottom: 3 };

export function Plain() {
  return (
    <div className={k.center} style={{ alignItems: "flex-start", padding: 24 }}>
      <h1 style={h1}>
        {lines.map((l) => (
          <span key={l} style={mask}><span style={{ display: "block" }}>{l}</span></span>
        ))}
      </h1>
      <p className={k.muted}>Phí 0,2%, tiền về trong 10 phút.</p>
    </div>
  );
}

export function Animated() {
  const reduce = useReduced();
  // motion-lint-allow duration-too-long — dùng dur.xl (700ms > 500ms của UI): hero marketing chạy MỘT lần khi vào trang,
  // mỗi dòng đi quãng = 100% chiều cao chữ, cần đủ dài để mắt kịp đọc nhịp từng dòng. Không dùng cho UI lặp lại.
  const lineT = (i: number) => ({ duration: dur.xl, ease: ease.enter, delay: i * staggerStep.loose });
  return (
    <div className={k.center} style={{ alignItems: "flex-start", padding: 24 }}>
      {/* Screen reader đọc nguyên câu một lần; các span tách dòng bị ẩn khỏi cây a11y */}
      <h1 style={h1} aria-label={full}>
        {lines.map((l, i) => (
          <span key={l} style={mask} aria-hidden>
            <motion.span
              style={{ display: "block" }}
              // Dòng con nằm dưới mép mặt nạ (y 100%) rồi trồi lên: chữ "mọc" từ đường kẻ, không bay từ xa.
              // Stagger 80ms/dòng (staggerStep.loose): đủ tách nhịp, 3 dòng xong trong ~0.86s.
              // Reduced motion: không dịch chuyển, chỉ fade nhanh.
              initial={reduce ? { opacity: 0 } : { y: "100%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              transition={reduce ? { duration: dur.md, ease: ease.standard } : lineT(i)}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </h1>
      {/* Phụ đề vào SAU dòng cuối, chỉ fade: một điểm nhấn là đủ, không reveal mọi thứ */}
      <motion.p
        className={k.muted}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.lg, ease: ease.enter, delay: reduce ? 0 : lines.length * staggerStep.loose + dur.md }}
      >
        Phí 0,2%, tiền về trong 10 phút.
      </motion.p>
    </div>
  );
}
