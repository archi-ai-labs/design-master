import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { k, useReduced } from "./_kit";

const cards = ["Kết nối ngân hàng", "Nhập hoá đơn", "Đối soát tự động", "Báo cáo thuế"];
const CARD_W = 220;
const GAP = 12;
const PAD = 16;
const STAGE_W = 360;
const STAGE_H = 220;
const INTRO_H = 100;
// Quãng trượt ngang = bề rộng dải thẻ trừ bề rộng khung nhìn
const TRACK_W = PAD * 2 + cards.length * CARD_W + (cards.length - 1) * GAP;
const TRAVEL = TRACK_W - STAGE_W;

const trackStyle = { display: "flex", gap: GAP, padding: `0 ${PAD}px`, width: "max-content", alignItems: "center", height: STAGE_H };
const cardStyle = { width: CARD_W, height: 140, flexShrink: 0, boxSizing: "border-box" as const };

function Cards() {
  return cards.map((c, i) => (
    <div key={c} className={k.card} style={cardStyle}>
      <p className={k.muted}>Bước {i + 1}</p>
      <strong>{c}</strong>
    </div>
  ));
}

function Intro() {
  return (
    <div style={{ height: INTRO_H, padding: PAD, boxSizing: "border-box" }}>
      <strong>Quy trình 4 bước</strong>
      <p className={k.muted}>↓ Cuộn tiếp</p>
    </div>
  );
}

const outro = <p className={k.muted} style={{ padding: PAD, height: 160, margin: 0 }}>Hết phần quy trình.</p>;

/** Bản thuần: dải thẻ cuộn ngang native (vuốt / shift+lăn chuột), trang cuộn dọc bình thường */
function NativeRow() {
  return (
    <>
      <Intro />
      <div style={{ overflowX: "auto" }}>
        <div style={{ ...trackStyle, height: 172 }}><Cards /></div>
      </div>
      {outro}
    </>
  );
}

export function Plain() {
  return (
    <div className={k.scroller} style={{ padding: 0 }}>
      <NativeRow />
    </div>
  );
}

export function Animated() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollY } = useScroll({ container: ref });
  // Section bắt đầu ở INTRO_H. Trong TRAVEL px cuộn dọc tiếp theo, dải thẻ trượt ngang đúng TRAVEL px (tỉ lệ 1:1:
  // một nấc lăn chuột = một khoảng ngang bằng nhau, người dùng đoán được tốc độ).
  const x = useTransform(scrollY, [INTRO_H, INTRO_H + TRAVEL], [0, -TRAVEL]);

  return (
    <div ref={ref} className={k.scroller} style={{ padding: 0 }}>
      {reduce ? (
        // Reduced motion: KHÔNG chiếm quyền cuộn. Trả về dải cuộn ngang native, người dùng tự quyết.
        <NativeRow />
      ) : (
        <>
          <Intro />
          {/* Section cao = khung + quãng trượt. Bên trong sticky dính trên cùng trong lúc cuộn qua section. */}
          <section style={{ height: STAGE_H + TRAVEL }} aria-label="Quy trình 4 bước">
            <div style={{ position: "sticky", top: 0, height: STAGE_H, overflow: "hidden" }}>
              <motion.div style={{ ...trackStyle, x }}>
                <Cards />
              </motion.div>
            </div>
          </section>
          {outro}
        </>
      )}
    </div>
  );
}
