import { useId, useRef, type CSSProperties } from "react";

const HEADER_H = 64; // chiều cao header dính (px)
const GAP = 8;

const SECTIONS = [
  { key: "prepare", title: "Chuẩn bị", text: "Viết tiêu đề ngắn, chọn ảnh bìa ngang và gắn đúng nhãn khoá học. Kiểm lại chính tả trước khi gửi duyệt." },
  { key: "schedule", title: "Lên lịch", text: "Chọn kênh và giờ đăng. Bài cho phụ huynh nên đăng buổi tối; bài cho học viên đăng trước giờ học." },
  { key: "review", title: "Duyệt bài", text: "Trưởng nhóm xem bản nháp, bấm Duyệt hoặc Yêu cầu sửa kèm ghi chú. Bài đã duyệt tự đăng đúng giờ." },
];

/**
 * Nhảy tới neo bên trong khung cuộn của demo (không đổi hash, không cuộn trang gallery).
 * Đọc scroll-margin-top đã tính của đích, đúng như trình duyệt làm khi theo link #neo.
 */
function jump(scroller: HTMLElement, target: HTMLElement) {
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - margin;
  scroller.scrollTo({ top });
}

function Doc({ headingStyle }: { headingStyle: CSSProperties }) {
  const base = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const id = (key: string) => `${base}-${key}`;
  return (
    <div ref={scroller} style={{ height: "100%", overflowY: "auto", background: "var(--k-bg)" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 1, height: HEADER_H, boxSizing: "border-box", padding: "8px 12px", background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", boxShadow: "0 2px 6px rgb(16 24 40 / .08)" }}>
        <strong style={{ fontSize: 14 }}>Hướng dẫn đăng bài</strong>
        <nav aria-label="Mục lục">
          <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0, display: "flex", gap: 14 }}>
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <a href={`#${id(s.key)}`} style={{ fontSize: 13, color: "var(--k-accent)" }}
                  onClick={(e) => {
                    e.preventDefault();
                    const t = document.getElementById(id(s.key));
                    if (scroller.current && t) jump(scroller.current, t);
                  }}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div style={{ padding: "4px 12px 180px" }}>
        {SECTIONS.map((s) => (
          <section key={s.key}>
            <h2 id={id(s.key)} style={{ fontSize: 14, margin: "14px 0 4px", ...headingStyle }}>{s.title}</h2>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>{s.text}</p>
            <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.5, color: "var(--k-muted)" }}>Xem thêm mẫu bài ở thư viện chung của nhóm.</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Sai: tiêu đề đích không có scroll-margin-top → nhảy tới thì nằm khuất sau header dính. */
export function Wrong() {
  return <Doc headingStyle={{}} />;
}

/** Đúng: scroll-margin-top = chiều cao header + 8px → tiêu đề dừng ngay dưới header. */
export function Right() {
  return <Doc headingStyle={{ scrollMarginTop: HEADER_H + GAP }} />;
}
