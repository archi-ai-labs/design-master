import { useId, useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "motion/react";
import { dur, ease, spring } from "../tokens";
import { k } from "./_kit";

const plans = [
  { id: "basic", name: "Cơ bản", price: "99.000 ₫", desc: "1 người dùng, 100 hoá đơn/tháng, xuất CSV." },
  { id: "pro", name: "Pro", price: "299.000 ₫", desc: "5 người dùng, không giới hạn hoá đơn, đối soát tự động." },
  { id: "biz", name: "Doanh nghiệp", price: "Liên hệ", desc: "SSO, phân quyền chi tiết, hỗ trợ riêng 24/7." },
];
type Plan = (typeof plans)[number];

const grid: CSSProperties = { position: "absolute", inset: 16, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, alignItems: "start" };
// borderRadius đặt trong style (không chỉ trong class) để Motion bù méo góc khi scale
const cardStyle: CSSProperties = { font: "inherit", color: "inherit", textAlign: "left", cursor: "pointer", display: "flex", flexDirection: "column", gap: 2, borderRadius: 10, position: "relative" };
const detailStyle: CSSProperties = { position: "absolute", inset: 10, zIndex: 3, display: "flex", flexDirection: "column", gap: 4, borderRadius: 10, boxShadow: "0 12px 32px rgb(16 24 40 / .18)" };

export function Plain() {
  const [sel, setSel] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === sel);
  return (
    <>
      <div style={grid}>
        {plans.map((p) =>
          p.id === sel ? (
            <div key={p.id} className={k.card} style={{ ...cardStyle, visibility: "hidden" }}><Face p={p} /></div>
          ) : (
            <button key={p.id} className={k.card} style={cardStyle} onClick={() => setSel(p.id)}><Face p={p} /></button>
          ),
        )}
      </div>
      {plan && (
        <div className={k.card} style={detailStyle} role="dialog" aria-label={plan.name}>
          <Face p={plan} />
          <p className={k.muted}>{plan.desc}</p>
          <Actions onClose={() => setSel(null)} />
        </div>
      )}
    </>
  );
}

function Face({ p, animated = false }: { p: Plan; animated?: boolean }) {
  // layout="position": chữ chỉ dời vị trí, không bị scale méo theo khung đang giãn
  const Strong = animated ? motion.strong : "strong";
  const Span = animated ? motion.span : "span";
  return (
    <>
      <Strong layout={animated ? "position" : undefined}>{p.name}</Strong>
      <Span layout={animated ? "position" : undefined} className={k.muted}>{p.price}</Span>
    </>
  );
}

function Actions({ onClose }: { onClose: () => void }) {
  return (
    <div className={k.row} style={{ marginTop: "auto" }}>
      <button className={k.btnGhost} onClick={onClose}>Đóng</button>
      <button className={k.btn}>Chọn gói</button>
    </div>
  );
}

export function Animated() {
  const [sel, setSel] = useState<string | null>(null);
  // Card vừa đóng nằm trên các card khác khi bay về, không bị card bên phải đè
  const [last, setLast] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === sel);
  const group = useId(); // layoutId là toàn cục → cô lập theo từng instance demo
  return (
    <LayoutGroup id={group}>
      <div style={grid}>
        {plans.map((p) =>
          p.id === sel ? (
            // Ô giữ chỗ: lưới không sập khi card đang "ở" trạng thái mở rộng
            <div key={p.id} className={k.card} style={{ ...cardStyle, visibility: "hidden" }}><Face p={p} /></div>
          ) : (
            <motion.button
              key={p.id}
              layoutId={`plan-${p.id}`}
              className={k.card}
              style={{ ...cardStyle, zIndex: p.id === last ? 2 : 1 }}
              transition={spring.smooth}
              onClick={() => { setSel(p.id); setLast(p.id); }}
            >
              <Face p={p} animated />
            </motion.button>
          ),
        )}
      </div>
      {plan && (
        // Cùng layoutId với card trong lưới: Motion đo 2 khung và nội suy vị trí + kích thước → cùng MỘT vật giãn ra
        <motion.div key={plan.id} layoutId={`plan-${plan.id}`} className={k.card} style={detailStyle} transition={spring.smooth} role="dialog" aria-label={plan.name}>
          <Face p={plan} animated />
          {/* Nội dung chỉ có ở trạng thái mở: hiện sau khi khung đã giãn gần xong */}
          <motion.p className={k.muted} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: dur.sm, delay: dur.sm, ease: ease.enter } }}>
            {plan.desc}
          </motion.p>
          <Actions onClose={() => setSel(null)} />
        </motion.div>
      )}
    </LayoutGroup>
  );
}
