import { useState } from "react";
import { motion } from "motion/react";
import { distance, dur, ease } from "../tokens";
import { Center, k } from "./_kit";

// Bóng đổ là lớp riêng phía sau card; chỉ đổi opacity của lớp này (không animate boxShadow → không repaint mỗi frame)
const shadowStyle = {
  position: "absolute", inset: 0, borderRadius: 10,
  boxShadow: "0 10px 24px rgb(16 24 40 / .16)",
} as const;

function CardBody() {
  return (
    <>
      <strong>Gói Business</strong>
      <p className={k.muted}>Không giới hạn người dùng · 490.000 ₫/tháng</p>
    </>
  );
}

export function Plain() {
  const [hover, setHover] = useState(false);
  return (
    <Center>
      <div
        style={{ position: "relative", width: 240, cursor: "pointer" }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Bản thuần: bóng bật/tắt tức thì, card không dịch chuyển */}
        <div style={{ ...shadowStyle, opacity: hover ? 1 : 0 }} />
        <div className={k.card} style={{ position: "relative" }}>
          <CardBody />
        </div>
      </div>
    </Center>
  );
}

const liftVariants = {
  rest: { y: 0 },
  // Nâng 4px (distance.nudge): đủ thấy, không "bay". Card lớn hơn cũng không nên quá 8px
  hover: { y: -distance.nudge },
};
const shadowVariants = { rest: { opacity: 0 }, hover: { opacity: 1 } };

export function Animated() {
  return (
    <Center>
      {/* Wrapper ĐỨNG YÊN nhận hover: nếu chính phần tử đang nâng nhận hover, con trỏ ở mép dưới
          sẽ rơi ra khi card nhích lên → hover bật/tắt liên tục (nhấp nháy) */}
      <motion.div style={{ width: 240, cursor: "pointer" }} initial="rest" animate="rest" whileHover="hover">
        <motion.div
          style={{ position: "relative" }}
          variants={liftVariants}
          // Ấn xuống khi click: nối tiếp tự nhiên với trạng thái nâng (xem press-scale)
          whileTap={{ y: 0, scale: 0.99, transition: { duration: dur.xs } }}
          // Đổi trạng thái tại chỗ → ease.standard; hover vào/ra cùng tốc độ để rê chuột qua lại không giật
          transition={{ duration: dur.sm, ease: ease.standard }}
        >
          <motion.div style={shadowStyle} variants={shadowVariants} transition={{ duration: dur.sm, ease: ease.standard }} />
          <div className={k.card} style={{ position: "relative" }}>
            <CardBody />
          </div>
        </motion.div>
      </motion.div>
    </Center>
  );
}
