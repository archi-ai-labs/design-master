import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

/** Minh hoạ lịch đăng: tờ lịch, ô bài đã xếp, sticky note. Không có số. */
function Art({ fill, style }: { fill: boolean; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true" style={style}
      preserveAspectRatio={fill ? "xMidYMid slice" : "xMidYMid meet"}>
      <rect width={160} height={120} fill="#e9eefc" />
      <rect x={26} y={16} width={100} height={88} rx={8} fill="#fff" stroke="var(--k-line)" />
      <rect x={26} y={16} width={100} height={16} rx={8} fill="var(--k-accent)" />
      {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => (
        <rect key={`${c}${r}`} x={34 + c * 22} y={40 + r * 20} width={18} height={14} rx={3}
          fill={(c + r) % 3 === 0 ? "var(--k-accent)" : c === 2 && r === 1 ? "var(--k-fg)" : "var(--k-soft)"} opacity={(c + r) % 3 === 0 ? 0.75 : 1} />
      )))}
      <g transform="rotate(8 128 82)">
        <rect x={112} y={66} width={34} height={34} rx={3} fill="#ffd23f" />
        <rect x={118} y={76} width={20} height={3} rx={1.5} fill="#1d2230" opacity={0.35} />
        <rect x={118} y={83} width={14} height={3} rx={1.5} fill="#1d2230" opacity={0.35} />
      </g>
    </svg>
  );
}

const banner: CSSProperties = { position: "relative", overflow: "hidden", height: 150, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 12 };
const copy: CSSProperties = { position: "relative", zIndex: 1, width: "58%", padding: "16px 0 16px 16px", display: "grid", gap: 6, justifyItems: "start", alignContent: "center", height: "100%", boxSizing: "border-box" };

function Copy({ id }: { id: string }) {
  return (
    <div style={copy}>
      <h2 id={id} style={{ margin: 0, fontSize: 18 }}>Lịch đăng bài</h2>
      <p className={k.muted} style={{ margin: 0, fontSize: 13 }}>Lên lịch, duyệt và theo dõi bài trên mọi kênh ở một chỗ.</p>
      <button className={k.btn} style={{ marginTop: 4 }}>+ Tạo bài</button>
    </div>
  );
}

function Below() {
  return (
    <div className={k.card} style={{ padding: "8px 12px", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
      <span>Bài ra mắt khoá học</span><span className={k.muted} style={{ margin: 0 }}>Thứ Hai, 9:00</span>
    </div>
  );
}

const wrap = { padding: 12, display: "grid", gap: 8, alignContent: "start" } as const;

/** Sai: có nút ẩn/hiện banner; minh hoạ là một ô nhỏ lọt thỏm, hở khoảng trống trên dưới. */
export function Wrong() {
  const id = useId();
  return (
    <div style={wrap}>
      <section style={banner} aria-labelledby={id}>
        <Copy id={id} />
        <Art fill={false} style={{ position: "absolute", right: 18, top: "50%", transform: "translateY(-50%)", width: 96, height: 72, borderRadius: 8 }} />
        <button aria-label="Ẩn banner" style={{ position: "absolute", top: 6, right: 6, zIndex: 2, border: 0, background: "none", color: "var(--k-muted)", cursor: "pointer", fontSize: 12 }}>▴ Ẩn</button>
      </section>
      <Below />
    </div>
  );
}

/** Đúng: banner luôn hiện, không nút ẩn; minh hoạ phủ kín chiều cao bên phải (cắt thay vì để trống), mép trái mờ vào nền. */
export function Right() {
  const id = useId();
  const fade = "linear-gradient(to right, transparent, #000 45%)";
  return (
    <div style={wrap}>
      <section style={banner} aria-labelledby={id}>
        <Copy id={id} />
        <Art fill style={{ position: "absolute", top: 0, right: 0, height: "100%", width: "52%", maskImage: fade, WebkitMaskImage: fade }} />
      </section>
      <Below />
    </div>
  );
}
