import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { dur, ease } from "../tokens";
import { Center, k, useReduced } from "./_kit";

const values = [12_450_000, 15_980_000, 9_730_000];
const fmt = new Intl.NumberFormat("vi-VN");
const money = (n: number) => `${fmt.format(n)} ₫`;

// tabular-nums: mọi chữ số cùng bề rộng → con số không "rung" ngang khi đếm
const numStyle = { fontSize: 26, fontWeight: 700, fontVariantNumeric: "tabular-nums" } as const;
const cardStyle = { width: 240, display: "flex", flexDirection: "column", gap: 4 } as const;
// Ẩn khỏi mắt nhưng screen reader vẫn đọc
const srOnly = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" } as const;

export function Plain() {
  const [i, setI] = useState(0);
  return (
    <Center>
      <div className={k.card} style={cardStyle}>
        <span className={k.muted}>Doanh thu tháng</span>
        <strong style={numStyle}>{money(values[i])}</strong>
      </div>
      <button className={k.btn} onClick={() => setI((i + 1) % values.length)}>Cập nhật số liệu</button>
    </Center>
  );
}

export function Animated() {
  const [i, setI] = useState(0);
  const reduce = useReduced();
  // Bắt đầu từ 0 để lần mount đầu cũng đếm lên (Replay xem lại được)
  const mv = useMotionValue(0);
  // Làm tròn ở bước hiển thị: không bao giờ hiện số lẻ kiểu 12.450.000,37
  const text = useTransform(mv, (v) => money(Math.round(v)));

  useEffect(() => {
    const target = values[i];
    if (reduce) {
      mv.jump(target); // reduced motion: nhảy thẳng tới giá trị cuối
      return;
    }
    // Tween (không phải spring có bounce): KHÔNG vượt quá đích → không bao giờ hiện số sai lớn hơn thật.
    // ease.enter: chạy nhanh lúc đầu, chậm dần ở cuối để mắt kịp đọc các chữ số cuối cùng.
    const c = animate(mv, target, { duration: dur.xl, ease: ease.enter });
    return () => c.stop();
  }, [i, reduce, mv]);

  return (
    <Center>
      <div className={k.card} style={cardStyle}>
        <span className={k.muted}>Doanh thu tháng</span>
        {/* Số đang chạy: ẩn với screen reader (nếu không nó sẽ đọc/không đọc các số trung gian) */}
        <motion.strong aria-hidden style={numStyle}>{text}</motion.strong>
        {/* Screen reader chỉ nhận giá trị cuối */}
        <span style={srOnly} aria-live="polite">{money(values[i])}</span>
      </div>
      <button className={k.btn} onClick={() => setI((i + 1) % values.length)}>Cập nhật số liệu</button>
    </Center>
  );
}
