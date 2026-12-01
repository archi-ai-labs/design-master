import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { spring } from "../tokens";
import { k, useReduced } from "./_kit";

const paragraphs = [
  "Điều 1. Phạm vi: điều khoản áp dụng cho mọi giao dịch qua tài khoản doanh nghiệp.",
  "Điều 2. Phí: phí chuyển khoản nội địa 0 ₫; quốc tế 0,2% tối thiểu 50.000 ₫.",
  "Điều 3. Hạn mức: 2 tỷ ₫/ngày, điều chỉnh trong phần Cài đặt bảo mật.",
  "Điều 4. Tranh chấp: khiếu nại trong 30 ngày kể từ ngày giao dịch.",
  "Điều 5. Hiệu lực: từ 01/12/2026, thay thế bản ngày 01/06/2025.",
];

function Article() {
  return (
    <>
      <h3 style={{ margin: "0 0 8px" }}>Điều khoản dịch vụ</h3>
      {paragraphs.map((p) => (
        <p key={p} style={{ margin: "0 0 56px", fontSize: 13 }}>{p}</p>
      ))}
    </>
  );
}

const barStyle = { position: "absolute" as const, top: 0, left: 0, right: 0, height: 3, background: "var(--k-accent)", transformOrigin: "0% 50%", zIndex: 2 };

export function Plain() {
  // Bản thuần: chỉ có thanh cuộn native của container
  return (
    <div className={k.scroller}>
      <Article />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  // scrollYProgress: 0 ở đầu container, 1 khi cuộn hết
  const { scrollYProgress } = useScroll({ container: ref });
  // Làm mượt bằng spring snappy (không nảy): cuộn bằng con lăn chuột đi từng nấc, thanh vẫn trượt liền.
  const smooth = useSpring(scrollYProgress, spring.snappy);
  return (
    <>
      <div ref={ref} className={k.scroller}>
        <Article />
      </div>
      {/* Thanh nằm NGOÀI vùng cuộn (anh em với scroller) để luôn dính mép trên.
          scaleX thay cho width: chỉ transform, không reflow.
          Reduced motion: dùng giá trị thô, không có đà spring (thanh vẫn là chỉ báo trạng thái, giữ lại). */}
      <motion.div aria-hidden style={{ ...barStyle, scaleX: reduce ? scrollYProgress : smooth }} />
    </>
  );
}
