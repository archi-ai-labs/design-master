import { motion } from "motion/react";
import { dur, spring } from "../tokens";
import { Center, k } from "./_kit";

export function Plain() {
  return (
    <Center>
      <button className={k.btn}>Thanh toán</button>
    </Center>
  );
}

export function Animated() {
  return (
    <Center>
      <motion.button
        className={k.btn}
        // Nhấn: co nhẹ ngay lập tức (cảm giác "ấn xuống"); thả: spring về, có thể bị ngắt giữa chừng
        whileTap={{ scale: 0.97, transition: { duration: dur.xs } }}
        transition={spring.snappy}
      >
        Thanh toán
      </motion.button>
    </Center>
  );
}
