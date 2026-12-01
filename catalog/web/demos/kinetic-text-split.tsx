import { motion } from "motion/react";
import { dur, ease, staggerStep } from "../tokens";
import { Center, k, useReduced } from "./_kit";

const TEXT = "Thiết kế chuyển động có chủ đích";
// Tách theo TỪ, không theo ký tự: tiếng Việt có dấu tổ hợp (ế, ộ) — tách ký tự dễ làm rời dấu khỏi chữ,
// và screen reader đọc từng chữ cái một.
const words = TEXT.split(" ");

const h = { margin: 0, fontSize: 24, lineHeight: 1.35, textAlign: "center", maxWidth: 300 } as const;
// Mặt nạ cho mỗi từ. paddingTop chừa chỗ cho dấu chồng (ế, ỗ) để overflow:hidden không cắt mất dấu.
const mask = { display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingTop: 4, marginTop: -4 } as const;
const word = { display: "inline-block" } as const;

export function Plain() {
  return (
    <Center>
      <h2 style={h} aria-label={TEXT}>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span style={mask}>
              <span style={word}>{w}</span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </h2>
      <p className={k.muted}>Mỗi chuyển động có lý do để tồn tại.</p>
    </Center>
  );
}

export function Animated() {
  const reduce = useReduced();
  return (
    <Center>
      {/* aria-label trên heading, các span aria-hidden: screen reader đọc 1 câu liền, không đọc 7 mảnh */}
      <h2 style={h} aria-label={TEXT}>
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span style={mask}>
              <motion.span
                style={word}
                // Trồi lên từ dưới mặt nạ. Reduced motion: chỉ fade, không dịch chuyển
                initial={reduce ? { opacity: 0 } : { y: "110%" }}
                animate={reduce ? { opacity: 1 } : { y: 0 }}
                // 7 từ → 6 khoảng × staggerStep.normal (50ms) = 300ms tổng stagger (đúng trần 300ms); câu xong sau 300 + 400 = 700ms
                transition={{ duration: dur.lg, ease: ease.enter, delay: reduce ? 0 : i * staggerStep.normal }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </h2>
      <motion.p
        className={k.muted}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur.md, ease: ease.standard, delay: reduce ? 0 : dur.lg }}
      >
        Mỗi chuyển động có lý do để tồn tại.
      </motion.p>
    </Center>
  );
}
