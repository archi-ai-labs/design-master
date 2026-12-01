import { useId, useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "motion/react";
import { spring } from "../tokens";
import { Center, k } from "./_kit";

const tabs = [
  { id: "overview", label: "Tổng quan", body: "Số dư 48.200.000 ₫ · 12 giao dịch tuần này." },
  { id: "tx", label: "Giao dịch", body: "3 giao dịch chờ duyệt, 1 bị từ chối." },
  { id: "report", label: "Báo cáo", body: "Báo cáo tháng 11 đã sẵn sàng để tải." },
];

const listStyle: CSSProperties = { display: "flex", gap: 4, borderBottom: "1px solid var(--k-line)" };
const tabStyle = (on: boolean): CSSProperties => ({
  all: "unset", cursor: "pointer", position: "relative", padding: "8px 10px", fontWeight: 600, fontSize: 13,
  color: on ? "var(--k-fg)" : "var(--k-muted)",
});
// Gạch chân màu mực trung tính, không accent (rule selected-is-neutral)
const underline: CSSProperties = { position: "absolute", left: 0, right: 0, bottom: -1, height: 2, borderRadius: 1, background: "var(--k-fg)" };

export function Plain() {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <Center>
      <div className={k.card} style={{ width: 300 }}>
        <div role="tablist" style={listStyle}>
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={active === t.id} style={tabStyle(active === t.id)} onClick={() => setActive(t.id)}>
              {t.label}
              {/* Bản thuần: gạch chân biến mất ở tab cũ, xuất hiện ở tab mới trong cùng 1 frame */}
              {active === t.id && <span style={underline} />}
            </button>
          ))}
        </div>
        <p className={k.muted} role="tabpanel" style={{ marginTop: 10 }}>{tabs.find((t) => t.id === active)?.body}</p>
      </div>
    </Center>
  );
}

export function Animated() {
  const [active, setActive] = useState(tabs[0].id);
  // layoutId là toàn cục trên trang. LayoutGroup id riêng → gạch chân không bay sang tab-bar khác (vd 2 demo cùng trang)
  const group = useId();
  return (
    <LayoutGroup id={group}>
      <Center>
        <div className={k.card} style={{ width: 300 }}>
          <div role="tablist" style={listStyle}>
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={active === t.id} style={tabStyle(active === t.id)} onClick={() => setActive(t.id)}>
                {t.label}
                {/* Cùng layoutId: Motion coi gạch chân ở tab cũ và tab mới là MỘT vật → trượt + co giãn bề rộng tới tab mới */}
                {active === t.id && <motion.span layoutId="tab-underline" style={underline} transition={spring.snappy} />}
              </button>
            ))}
          </div>
          {/* Nội dung panel đổi tức thì: chỉ chỉ báo chuyển động, nội dung cần đọc ngay */}
          <p className={k.muted} role="tabpanel" style={{ marginTop: 10 }}>{tabs.find((t) => t.id === active)?.body}</p>
        </div>
      </Center>
    </LayoutGroup>
  );
}
