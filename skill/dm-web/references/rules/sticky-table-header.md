<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->

# sticky-table-header — Bảng dài giữ dòng tiêu đề khi cuộn
Bảng & số liệu · Mẫu giải pháp UX (pattern) · nên

> Bảng dài hơn khung nhìn giữ dòng tiêu đề cột cố định ở mép trên khi cuộn (position: sticky), để đọc hàng nào cũng biết cột nào là gì.

- **Liên quan:** `numbers-right-aligned`, `sort-state-visible`, `reflow-320`


- **Nằm trong quy tắc gộp:** `readable-tables`

## Quy tắc
- Bảng có thể dài hơn màn hình thì dòng tiêu đề cột **dính ở mép trên** vùng cuộn khi cuộn xuống.
- Dùng `position: sticky; top: 0` trên `th` (hoặc `thead`), kèm **nền đặc** và đường kẻ dưới để hàng dữ liệu không lộ qua.
- Bảng rộng hơn màn hình, có cột đầu là tên hàng: cố định cả cột đầu (`left: 0`).
- Tiêu đề vẫn là `th scope="col"` thật trong `thead`, không phải một hàng `div` giả đặt ngoài bảng.
- Đặt `top` bằng chiều cao của thanh đầu trang nếu thanh đó cũng dính, để tiêu đề không bị che.

## Vì sao
Cuộn qua vài hàng là người đọc quên cột thứ ba là gì, và phải cuộn ngược lên để đối chiếu. NN/g khuyên cố định dòng tiêu đề (và cột tiêu đề) khi bảng lớn hơn màn hình, vì nó giúp quét bảng. Với cột toàn ngày tháng hay trạng thái giống nhau, thiếu tiêu đề là đọc nhầm cột.

## Sai và đúng
**Sai:** Lịch đăng tháng 12 dài 12 hàng. Cuộn xuống, dòng "Ngày / Bài đăng / Kênh / Trạng thái" trôi mất, các hàng dưới chỉ còn chữ không nhãn.
**Đúng:** Cùng bảng, dòng tiêu đề dính ở mép trên khung cuộn, nền đặc, có đường kẻ dưới. Hàng nào cũng nằm ngay dưới nhãn cột của nó.
**Tại sao khác:** Người đọc không phải nhớ thứ tự cột hay cuộn ngược lên; nhãn luôn ở trong tầm mắt cùng dữ liệu.

## Ngoại lệ
- Bảng ngắn, luôn nằm trọn trong một màn hình: không cần.
- Không dính tiêu đề vào một vùng cuộn lồng trong trang đã cuộn, nếu làm vậy tạo ra hai thanh cuộn chồng nhau; ưu tiên dính theo cuộn của trang.

## Cách kiểm
- Mở bảng dài nhất, cuộn xuống giữa bảng: dòng tiêu đề vẫn hiện ở mép trên.
- Nhìn dưới dòng tiêu đề khi đang cuộn: không thấy chữ của hàng dữ liệu lộ qua.
- Có thanh đầu trang dính: tiêu đề bảng nằm ngay dưới, không bị che.
- Kiểm tra HTML: tiêu đề là `th` trong `thead`, không phải hàng giả.

## Code (`Right` là bản dùng; `Wrong` để nhận ra lỗi)
```tsx
import type { CSSProperties } from "react";
import { k } from "../demo-kit";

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
```

Nguồn: [NN/g — Data Tables: Four Major User Tasks](https://www.nngroup.com/articles/data-tables/)
