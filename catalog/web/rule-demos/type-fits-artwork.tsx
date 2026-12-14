import type { CSSProperties } from "react";

const PENCIL = "#3d3a36";

/** Font viết tay nét trơn, đủ dấu tiếng Việt (Noteworthy, Chalkboard SE trên Apple; Segoe Print trên Windows). Không dùng font thiếu dấu chồng như Bradley Hand. */
const hand: CSSProperties = { fontFamily: '"Noteworthy", "Chalkboard SE", "Segoe Print", cursive', fontWeight: 700, fontSize: 30, letterSpacing: 0.2 };
const blockSans: CSSProperties = { fontFamily: "ui-sans-serif, system-ui, sans-serif", fontWeight: 900, fontSize: 27, letterSpacing: -0.5 };

/** Tranh nét chì đơn giản: mặt trời và bông hoa, chỉ để trang trí. */
function Sketch() {
  return (
    <svg aria-hidden="true" width="300" height="70" viewBox="0 0 300 70" fill="none" stroke={PENCIL} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="40" cy="34" r="13" />
      <path d="M40 12v-6M40 56v6M18 34h-6M62 34h6M25 19l-4-4M55 49l4 4M25 49l-4 4M55 19l4-4" />
      <path d="M252 66V34" />
      <path d="M252 46c-8-2-13-8-14-14 7 0 13 5 14 14Z" />
      <circle cx="252" cy="24" r="6" />
      <path d="M252 18c-4-10 8-10 0 0M258 24c10-4 10 8 0 0M252 30c4 10-8 10 0 0M246 24c-10 4-10-8 0 0" />
      <path d="M110 60c30-6 50-6 80 0" strokeDasharray="2 5" />
    </svg>
  );
}

function Cover({ right }: { right: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 14, background: "#fbf8f1", border: `1.5px dashed ${PENCIL}`, borderRadius: 10, display: "grid", justifyItems: "center", alignContent: "center", gap: 6, padding: 12 }}>
      <Sketch />
      <h3 style={{ margin: 0, color: PENCIL, lineHeight: 1.2, ...(right ? hand : blockSans) }}>Bé tập vẽ con ong</h3>
      <p style={{ margin: 0, fontSize: 13, color: "var(--k-muted)" }}>Video mới mỗi thứ Bảy</p>
    </div>
  );
}

/** Sai: tranh nét chì nhưng tiêu đề là font không chân đậm, nặng, trông như dán lên. */
export function Wrong() {
  return <Cover right={false} />;
}

/** Đúng: cùng tranh, tiêu đề viết tay nét trơn, đủ dấu tiếng Việt, cùng màu chì; dòng phụ giữ font giao diện. */
export function Right() {
  return <Cover right />;
}
