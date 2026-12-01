import { motion } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { Center, k, useReduced } from "./_kit";

// Minh hoạ đường nét: đường chân trời, dãy núi, mặt trời
const horizon = "M10 120 L230 120";
const ridge = "M20 120 L80 50 L110 85 L150 30 L210 120";
const stroke = { fill: "none", stroke: "var(--k-fg)", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Thứ tự vẽ: chân trời → núi → mặt trời → tô màu. Cộng dồn để mỗi nét bắt đầu khi nét trước gần xong. */
const t = {
  horizon: 0,
  ridge: dur.md,
  sun: dur.md + dur.lg,
  fill: dur.md + dur.lg + dur.md,
};

export function Plain() {
  return (
    <Center>
      <svg viewBox="0 0 240 130" width={240} height={130} role="img" aria-label="Logo Archi Labs: núi và mặt trời">
        <circle cx={185} cy={45} r={16} fill="var(--k-accent)" opacity={0.25} />
        <circle cx={185} cy={45} r={16} {...stroke} stroke="var(--k-accent)" />
        <path d={horizon} {...stroke} />
        <path d={ridge} {...stroke} />
      </svg>
      <strong>Archi Labs</strong>
      <p className={k.muted}>Kiến trúc cho đội sản phẩm</p>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  // Reduced motion: không vẽ nét, cả hình chỉ fade vào
  const draw = (delay: number, d: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: dur.md, ease: ease.standard } }
      : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: d, ease: ease.standard, delay } };
  return (
    <Center>
      <svg viewBox="0 0 240 130" width={240} height={130} role="img" aria-label="Logo Archi Labs: núi và mặt trời">
        {/* Phần tô xuất hiện cuối cùng, sau khi nét viền đã khép */}
        <motion.circle
          cx={185}
          cy={45}
          r={16}
          fill="var(--k-accent)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : t.fill }}
        />
        <motion.circle cx={185} cy={45} r={16} {...stroke} stroke="var(--k-accent)" {...draw(t.sun, dur.lg)} />
        <motion.path d={horizon} {...stroke} {...draw(t.horizon, dur.md)} />
        {/* Nét chính dài nhất → lâu nhất. dur.xl: hiệu ứng thương hiệu, chạy 1 lần ở hero */}
        <motion.path d={ridge} {...stroke} {...draw(t.ridge, dur.xl)} />
      </svg>
      {/* Chữ hiện ngay, không đợi hình vẽ xong: thông tin không bị khoá sau trang trí */}
      <strong>Archi Labs</strong>
      <motion.p
        className={k.muted}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : staggerStep.loose }}
      >
        Kiến trúc cho đội sản phẩm
      </motion.p>
    </Center>
  );
}
