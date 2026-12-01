import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const ROWS = [
  ["01/12", "Ra mắt khoá IELTS", "Facebook", "Đã đăng"],
  ["02/12", "Video hậu trường", "TikTok", "Đã đăng"],
  ["04/12", "Mẹo luyện nghe", "YouTube", "Đã đăng"],
  ["05/12", "Lịch khai giảng", "Zalo", "Chờ duyệt"],
  ["08/12", "Học viên chia sẻ", "Facebook", "Chờ duyệt"],
  ["09/12", "Thử thách 7 ngày", "TikTok", "Nháp"],
  ["11/12", "Từ vựng chủ đề", "YouTube", "Nháp"],
  ["12/12", "Ưu đãi cuối năm", "Facebook", "Nháp"],
  ["15/12", "Livestream giải đề", "YouTube", "Nháp"],
  ["16/12", "Hỏi đáp giáo viên", "Zalo", "Nháp"],
  ["18/12", "Tổng kết lớp T12", "Facebook", "Nháp"],
  ["20/12", "Chúc mừng Giáng sinh", "TikTok", "Nháp"],
];
const HEAD = ["Ngày", "Bài đăng", "Kênh", "Trạng thái"];

const cell: CSSProperties = { padding: "7px 6px", borderBottom: "1px solid var(--k-line)", textAlign: "left", whiteSpace: "nowrap" };
const headCell: CSSProperties = { ...cell, fontSize: 12, fontWeight: 600, color: "var(--k-muted)" };

function Table({ sticky }: { sticky: boolean }) {
  const th: CSSProperties = sticky
    ? { ...headCell, position: "sticky", top: 0, zIndex: 1, background: "var(--k-bg)", boxShadow: "inset 0 -1px 0 var(--k-line)" }
    : headCell;
  return (
    <>
      <strong style={{ position: "absolute", top: 12, left: 16, fontSize: 14 }}>Lịch đăng tháng 12</strong>
      {/* Vùng cuộn không có padding để tiêu đề dính sát mép trên */}
      <div className={k.scroller} role="region" tabIndex={0} aria-label="Bảng lịch đăng, cuộn được"
        style={{ top: 40, left: 12, right: 12, bottom: 12, padding: 0, background: "var(--k-bg)", border: "1px solid var(--k-line)", borderRadius: 10 }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, fontSize: 13 }}>
          <thead>
            <tr>{HEAD.map((h) => <th key={h} scope="col" style={th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i} style={i === 1 ? { ...cell, whiteSpace: "normal" } : cell}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/** Sai: cuộn xuống thì dòng tiêu đề trôi mất cùng các hàng đầu. */
export function Wrong() {
  return <Table sticky={false} />;
}

/** Đúng: th dính ở mép trên (position: sticky), nền đặc, đường kẻ dưới. */
export function Right() {
  return <Table sticky />;
}
