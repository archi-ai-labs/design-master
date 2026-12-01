import { useState } from "react";
import { motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { Center, k, useReduced } from "./_kit";

/** Pulse 3 nhịp rồi DỪNG (~3s < 5s). Lặp vô hạn cần nút tạm dừng theo WCAG 2.2.2. */
const PULSES = 3;

const anchor = { position: "relative", display: "inline-flex" } as const;
const badgeWrap = { position: "absolute", top: -6, right: -8, display: "inline-flex" } as const;
// Màu ấm (rule attention-is-warm): thông báo mới / mention là việc chờ mình xem, không phải lỗi → không dùng đỏ (red-means-danger).
// k.badge mặc định nền đỏ trong kit, nên ghi đè nền ở cả Plain và Animated.
const warm = { background: "var(--k-warn)" } as const;
const ring = { position: "absolute", inset: 0, borderRadius: 999, ...warm } as const;

export function Plain() {
  const [n, setN] = useState(3);
  return (
    <Center>
      <span style={anchor}>
        <button className={k.btnGhost} aria-label={`Thông báo, ${n} chưa đọc`}>🔔</button>
        <span style={badgeWrap}>
          <span className={k.badge} style={warm}>{n}</span>
        </span>
      </span>
      <button className={k.btn} onClick={() => setN(n + 1)}>Giả lập thông báo mới</button>
    </Center>
  );
}

export function Animated() {
  const [n, setN] = useState(3);
  const reduce = useReduced();
  return (
    <Center>
      <span style={anchor}>
        <button className={k.btnGhost} aria-label={`Thông báo, ${n} chưa đọc`}>🔔</button>
        <span style={badgeWrap}>
          {/* Vòng lan: chỉ scale + opacity (không animate boxShadow). key={n} → mỗi thông báo mới chạy lại từ đầu.
              Reduced motion: bỏ hẳn vòng lan, badge vẫn hiện số. */}
          {!reduce && (
            <motion.span
              key={n}
              aria-hidden
              style={ring}
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 2.2, opacity: 0 }}
              // ease.enter: lan nhanh rồi chậm dần như gợn sóng; nghỉ dur.lg giữa các nhịp
              transition={{ duration: dur.xl, ease: ease.enter, repeat: PULSES - 1, repeatDelay: dur.lg }}
            />
          )}
          {/* Số đổi: "nảy" nhẹ từ 0.6 để mắt thấy con số vừa tăng */}
          <motion.span
            key={`n-${n}`}
            className={k.badge}
            style={{ position: "relative", ...warm }}
            initial={reduce ? false : { scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={spring.snappy}
          >
            {n}
          </motion.span>
        </span>
      </span>
      <button className={k.btn} onClick={() => setN(n + 1)}>Giả lập thông báo mới</button>
    </Center>
  );
}
