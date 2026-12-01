import { useId, useState } from "react";
import { k } from "../demos/_kit";

const CHANNELS = [
  { name: "Facebook", meta: "12 bài tháng này", on: true },
  { name: "TikTok", meta: "8 video tháng này", on: true },
  { name: "YouTube", meta: "Chưa đăng bài", on: false },
];

type Hues = { link: string; switchOn: string; button: string };

function Switch({ label, on, hue, onToggle }: { label: string; on: boolean; hue: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      style={{ appearance: "none", border: 0, padding: 2, width: 36, height: 20, borderRadius: 999, background: on ? hue : "var(--k-field)", cursor: "pointer", display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}
    >
      <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 999, background: "#fff" }} />
    </button>
  );
}

function Channels({ hues }: { hues: Hues }) {
  const id = useId();
  const [on, setOn] = useState(CHANNELS.map((c) => c.on));
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} aria-labelledby={id} style={{ display: "grid", gap: 10, padding: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h2 id={id} style={{ margin: 0, fontSize: 15 }}>Kênh đăng bài</h2>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: hues.link, fontSize: 13, fontWeight: 600 }}>Xem tất cả</a>
        </div>
        <ul className={k.list} style={{ gap: 8 }}>
          {CHANNELS.map((c, i) => (
            <li key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ display: "grid" }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                <span className={k.muted} style={{ margin: 0 }}>{c.meta}</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={k.muted} style={{ margin: 0 }} aria-hidden="true">Tự đăng</span>
                <Switch label={`Tự đăng lên ${c.name}`} on={on[i]} hue={hues.switchOn} onToggle={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))} />
              </span>
            </li>
          ))}
        </ul>
        <button type="button" className={k.btn} style={{ justifySelf: "start", padding: "8px 12px", fontSize: 13, background: hues.button }}>+ Thêm kênh</button>
      </section>
    </div>
  );
}

/** Sai: ba màu nhấn cho cùng nghĩa "bấm được": link tím, công tắc xanh ngọc, nút xanh dương. */
export function Wrong() {
  return <Channels hues={{ link: "#7a3fd1", switchOn: "#0f8f84", button: "var(--k-accent)" }} />;
}

/** Đúng: link, công tắc đang bật và nút chính cùng một màu nhấn. */
export function Right() {
  return <Channels hues={{ link: "var(--k-accent)", switchOn: "var(--k-accent)", button: "var(--k-accent)" }} />;
}
