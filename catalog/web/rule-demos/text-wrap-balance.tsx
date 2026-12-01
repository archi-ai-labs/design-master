import type { CSSProperties } from "react";
import { k } from "../demos/_kit";

const TITLE = "Khai giảng lớp IELTS cấp tốc cho người đi làm vào tháng này";
const BODY = "Giảm học phí cho học viên đăng ký trước ngày 28/11, áp dụng ở cả ba cơ sở Cầu Giấy, Đống Đa và Thủ Đức.";

function Notice({ title, body }: { title: CSSProperties; body: CSSProperties }) {
  return (
    <div style={{ padding: 16 }}>
      <section className={k.card} style={{ padding: 16, maxWidth: 296 }}>
        <p style={{ margin: "0 0 6px", fontSize: 12, color: "var(--k-muted)" }}>Thông báo</p>
        <h2 style={{ margin: "0 0 8px", fontSize: 18, lineHeight: 1.3, ...title }}>{TITLE}</h2>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, ...body }}>{BODY}</p>
      </section>
    </div>
  );
}

/** Sai: ngắt dòng mặc định → dòng cuối của tiêu đề còn một chữ lẻ. */
export function Wrong() {
  return <Notice title={{}} body={{}} />;
}

/** Đúng: tiêu đề text-wrap: balance (các dòng dài gần bằng nhau); đoạn văn text-wrap: pretty. */
export function Right() {
  return <Notice title={{ textWrap: "balance" }} body={{ textWrap: "pretty" }} />;
}
