import { useId } from "react";
import { k } from "../demos/_kit";

/** Một mục của app đã đăng nhập. Hai bản cùng nội dung, cùng ba vai chữ; chỉ khác cỡ chữ mỗi vai. */
type Scale = { heading: number; body: number; small: number };
/** Cỡ chữ to quá tay thường gặp khi dự án chưa có thang. */
const OVERSIZED: Scale = { heading: 26, body: 17, small: 15 };
/** Thang mặc định cho app đã đăng nhập: tiêu đề mục 20, thường 13, phụ 12. */
const APP: Scale = { heading: 20, body: 13, small: 12 };

const CLASSES = [
  { name: "Lớp IELTS tối thứ Ba", when: "Thứ Ba, 19:00 · Phòng 2" },
  { name: "Lớp Canva cơ bản", when: "Thứ Năm, 18:30 · Phòng 1" },
  { name: "Lớp thuyết trình", when: "Thứ Bảy, 9:00 · Trực tuyến" },
];

function Schedule({ s }: { s: Scale }) {
  const id = useId();
  return (
    <section aria-labelledby={id} style={{ padding: 16, display: "grid", gap: 10 }}>
      <h2 id={id} style={{ margin: 0, fontSize: s.heading, lineHeight: 1.25 }}>Lịch học tuần này</h2>
      <ul className={k.list}>
        {CLASSES.map((c) => (
          <li key={c.name} className={k.card} style={{ padding: "8px 12px", display: "grid", gap: 2 }}>
            <span style={{ fontSize: s.body, lineHeight: 1.4, fontWeight: 600 }}>{c.name}</span>
            <span style={{ fontSize: s.small, lineHeight: 1.4, color: "var(--k-muted)" }}>{c.when}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Sai: cùng mục nhưng tiêu đề 26, chữ thường 17, chữ phụ 15 px: to như trang quảng cáo, lớp thứ ba tràn khung. */
export function Wrong() {
  return <Schedule s={OVERSIZED} />;
}

/** Đúng: thang mặc định của app đã đăng nhập: tiêu đề 20, thường 13, phụ 12 px. */
export function Right() {
  return <Schedule s={APP} />;
}
