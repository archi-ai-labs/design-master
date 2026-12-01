import { useState } from "react";
import { motion } from "motion/react";
import { spring } from "../tokens";
import { Center, k } from "./_kit";

const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const sets = {
  "Tuần này": [42, 68, 55, 90, 74, 30, 22],
  "Tuần trước": [60, 45, 70, 52, 88, 40, 35],
};
type Key = keyof typeof sets;
const MAX = 100;
const BAR_H = 110;

const chart = { display: "flex", gap: 10, alignItems: "flex-end", height: BAR_H + 18 } as const;
const col = { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 } as const;
// Cột luôn cao BAR_H, chỉ scaleY thay đổi (transform, không animate height).
// Bo góc nhỏ (3px): scaleY làm méo bo góc, bo càng lớn càng lộ.
const bar = { width: 22, height: BAR_H, background: "var(--k-accent)", borderRadius: "3px 3px 0 0" } as const;

function Toggle({ value, onChange }: { value: Key; onChange: (k: Key) => void }) {
  return (
    <div className={k.row}>
      {(Object.keys(sets) as Key[]).map((s) => (
        <button
          key={s}
          className={k.chip}
          aria-pressed={s === value}
          style={s === value ? { background: "var(--k-fg)", color: "var(--k-bg)" } : undefined}
          onClick={() => onChange(s)}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

export function Plain() {
  const [key, setKey] = useState<Key>("Tuần này");
  return (
    <Center>
      <Toggle value={key} onChange={setKey} />
      <div style={chart} role="img" aria-label={`Đơn hàng theo ngày, ${key}: ${sets[key].join(", ")}`}>
        {sets[key].map((v, i) => (
          <div key={days[i]} style={col}>
            <div style={{ ...bar, transformOrigin: "bottom", transform: `scaleY(${v / MAX})` }} />
            <span className={k.muted}>{days[i]}</span>
          </div>
        ))}
      </div>
    </Center>
  );
}

export function Animated() {
  const [key, setKey] = useState<Key>("Tuần này");
  return (
    <Center>
      <Toggle value={key} onChange={setKey} />
      <div style={chart} role="img" aria-label={`Đơn hàng theo ngày, ${key}: ${sets[key].join(", ")}`}>
        {sets[key].map((v, i) => (
          <div key={days[i]} style={col}>
            <motion.div
              style={{ ...bar, originY: 1 }}
              // initial={false}: lần đầu vẽ đúng giá trị, chỉ animate khi DỮ LIỆU ĐỔI
              initial={false}
              animate={{ scaleY: v / MAX }}
              // spring.snappy (bounce 0): bấm liên tục vẫn nối mượt từ vận tốc hiện tại.
              // KHÔNG nảy: cột vượt đích = hiển thị giá trị không có thật.
              transition={spring.snappy}
            />
            <span className={k.muted}>{days[i]}</span>
          </div>
        ))}
      </div>
    </Center>
  );
}
