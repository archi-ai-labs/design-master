import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { k } from "../demos/_kit";

/**
 * Tên truy cập rút gọn, đo từ DOM: aria-label nếu có, không thì chữ của các nút con,
 * bỏ qua mọi nhánh aria-hidden="true". Đủ cho nút, link, tiêu đề trong demo này.
 */
function accessibleName(el: Element): string {
  const label = el.getAttribute("aria-label");
  if (label) return label;
  const walk = (n: Node): string => {
    if (n.nodeType === Node.TEXT_NODE) return n.textContent ?? "";
    if (n instanceof Element && n.getAttribute("aria-hidden") === "true") return "";
    return [...n.childNodes].map(walk).join("");
  };
  return walk(el).replace(/\s+/g, " ").trim();
}

/** Bọc một phần tử, đo tên truy cập của phần tử con đầu tiên và in ra bên dưới. */
function Measured({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  useLayoutEffect(() => {
    const el = box.current?.firstElementChild;
    if (el) setName(accessibleName(el));
  }, []);
  return (
    <li style={{ display: "grid", gap: 2, padding: "4px 0", borderBottom: "1px solid var(--k-line)" }}>
      <div ref={box}>{children}</div>
      <span aria-hidden="true" style={{ fontSize: 12, color: "var(--k-muted)" }}>
        Tên truy cập: <code style={{ color: "var(--k-fg)", background: "var(--k-soft)", padding: "1px 5px", borderRadius: 4 }}>“{name}”</code>
      </span>
    </li>
  );
}

const btn = { padding: "6px 10px", fontSize: 13 } as const;
const iconBtn = { ...btn, padding: "4px 9px", fontSize: 14 } as const;
const link = { fontSize: 13, color: "var(--k-accent)" } as const;

/** Sai: icon nằm trong chữ, nút sửa chỉ có ký tự ✎ → ký tự lọt vào tên truy cập. */
export function Wrong() {
  return (
    <div style={{ padding: 12 }}>
      <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "2px 12px" }}>
        <Measured><button type="button" className={k.btn} style={btn}>＋ Tạo bài</button></Measured>
        <Measured><h2 style={{ margin: 0, fontSize: 14 }}>📅 Lịch đăng tuần này</h2></Measured>
        <Measured><a href="#report" onClick={(e) => e.preventDefault()} style={link}>Xem báo cáo →</a></Measured>
        <Measured><button type="button" className={k.btnGhost} style={iconBtn}>✎</button></Measured>
      </ul>
    </div>
  );
}

/** Đúng: icon trong span aria-hidden; nút chỉ có icon đặt tên bằng aria-label + title (icon-first). */
export function Right() {
  return (
    <div style={{ padding: 12 }}>
      <ul className={k.card} style={{ listStyle: "none", margin: 0, padding: "2px 12px" }}>
        <Measured><button type="button" className={k.btn} style={btn}><span aria-hidden="true">＋ </span>Tạo bài</button></Measured>
        <Measured><h2 style={{ margin: 0, fontSize: 14 }}><span aria-hidden="true">📅 </span>Lịch đăng tuần này</h2></Measured>
        <Measured><a href="#report" onClick={(e) => e.preventDefault()} style={link}>Xem báo cáo<span aria-hidden="true"> →</span></a></Measured>
        <Measured>
          <button type="button" className={k.btnGhost} style={iconBtn} aria-label="Sửa bài Ra mắt khoá IELTS" title="Sửa bài Ra mắt khoá IELTS">
            <span aria-hidden="true">✎</span>
          </button>
        </Measured>
      </ul>
    </div>
  );
}
