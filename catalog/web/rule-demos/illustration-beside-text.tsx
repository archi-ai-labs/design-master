import { useId, type CSSProperties } from "react";
import { k } from "../demos/_kit";

const IDEAS = ["Hậu trường lớp học thử", "Mẹo nhớ từ vựng mỗi sáng", "Học viên kể chuyện đổi nghề"];

/** Minh hoạ trang trí: bóng đèn và hai sticky note. */
function Art({ style, wide = false }: { style: CSSProperties; wide?: boolean }) {
  return (
    <svg viewBox={wide ? "-90 0 300 80" : "0 0 120 80"} preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block", borderRadius: 8, ...style }}>
      <rect x={-200} width={520} height={80} fill="#fdf3dc" />
      <rect x={14} y={22} width={30} height={30} rx={3} fill="#ffd23f" transform="rotate(-8 29 37)" />
      <rect x={78} y={30} width={28} height={28} rx={3} fill="#9fd8ef" transform="rotate(7 92 44)" />
      <circle cx={60} cy={34} r={15} fill="#fff" stroke="var(--k-fg)" strokeWidth={2} />
      <rect x={54} y={50} width={12} height={9} rx={2} fill="var(--k-fg)" />
      <path d="M60 12v-6M42 20l-4-4M78 20l4-4" stroke="var(--k-fg)" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

function Ideas() {
  return (
    <ul className={k.list} style={{ gap: 4 }}>
      {IDEAS.map((t) => (
        <li key={t} style={{ background: "var(--k-soft)", borderRadius: 6, padding: "5px 8px", fontSize: 13 }}>{t}</li>
      ))}
    </ul>
  );
}

function Heading({ id }: { id: string }) {
  return (
    <div style={{ display: "grid", gap: 2 }}>
      <h3 id={id} style={{ margin: 0, fontSize: 15 }}>Ý tưởng nội dung</h3>
      <p className={k.muted} style={{ margin: 0 }}>Gom ý tưởng trước khi lên lịch đăng.</p>
    </div>
  );
}

const card: CSSProperties = { display: "grid", gap: 8, padding: 12 };

/** Sai: minh hoạ trang trí chiếm cả một hàng trên cùng, đẩy danh sách ý tưởng (dữ liệu) xuống dưới khung. */
export function Wrong() {
  const id = useId();
  return (
    <div style={{ padding: 12 }}>
      <section className={k.card} aria-labelledby={id} style={card}>
        <Art wide style={{ width: "100%", height: 96 }} />
        <Heading id={id} />
        <Ideas />
      </section>
    </div>
  );
}

/** Đúng: minh hoạ nhỏ đặt cạnh tiêu đề (~28% bề ngang), danh sách ý tưởng hiện đủ ngay dưới. */
export function Right() {
  const id = useId();
  return (
    <div style={{ padding: 12 }}>
      <section className={k.card} aria-labelledby={id} style={card}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <Heading id={id} />
          <Art style={{ width: "28%", height: 56, flex: "none" }} />
        </div>
        <Ideas />
      </section>
    </div>
  );
}
