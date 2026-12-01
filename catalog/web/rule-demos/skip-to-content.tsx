import { useEffect, useId, useRef, useState } from "react";
import { k } from "../demos/_kit";

/**
 * Mô phỏng người dùng nhấn phím: mỗi nhịp, phần tử kế tiếp nhận "focus bàn phím" (data-demo-focus).
 * Không gọi focus() thật theo nhịp để hai khung Sai/Đúng không giành focus của trang.
 * Bấm thật vào link bỏ qua (bản Đúng) thì focus() thật vào <main>.
 */
type Step = { target: string; key: "Tab" | "Enter" };
const NAV = ["Tổng quan", "Lịch đăng", "Kênh", "Báo cáo", "Học viên", "Cài đặt"];
const STEP_MS = 650;
const REST_MS = 1600;

function useSteps(steps: Step[]) {
  const [i, setI] = useState(-1);
  useEffect(() => {
    let n = -1;
    let t: number;
    const tick = () => {
      n = n >= steps.length - 1 ? -1 : n + 1; // -1 = chưa nhấn gì
      setI(n);
      t = window.setTimeout(tick, n === steps.length - 1 ? REST_MS : STEP_MS); // dừng lâu ở bước cuối
    };
    t = window.setTimeout(tick, STEP_MS);
    return () => window.clearTimeout(t);
  }, [steps]);
  return i;
}

const css = (scope: string) => `
.${scope} [data-demo-focus] { outline: 2px solid var(--k-accent); outline-offset: 2px; }
.${scope} .skip-link { position: absolute; left: 8px; top: 8px; z-index: 3; padding: 8px 12px; border-radius: 8px;
  background: var(--k-fg); color: #fff; font-size: 13px; font-weight: 600; text-decoration: none; transform: translateY(-160%); }
.${scope} .skip-link:focus-visible, .${scope} .skip-link[data-demo-focus] { transform: none; }
`;

function Page({ scope, steps, withSkip }: { scope: string; steps: Step[]; withSkip: boolean }) {
  const mainId = useId();
  const mainRef = useRef<HTMLElement>(null);
  const at = useSteps(steps);
  const current = at >= 0 ? steps[at] : null;
  const f = (name: string) => (current?.target === name ? { "data-demo-focus": "" } : {});
  const presses = at < 0 ? [] : steps.slice(0, at + 1);
  const tabs = presses.filter((s) => s.key === "Tab").length;
  const enters = presses.filter((s) => s.key === "Enter").length;

  return (
    <div className={scope} style={{ position: "relative", height: "100%", display: "grid", gridTemplateRows: "auto 1fr auto" }}>
      <style>{css(scope)}</style>
      {withSkip && (
        <a href={`#${mainId}`} className="skip-link" {...f("skip")}
          onClick={(e) => { e.preventDefault(); mainRef.current?.focus({ preventScroll: true }); }}>
          Bỏ qua tới nội dung chính
        </a>
      )}
      <header style={{ background: "var(--k-bg)", borderBottom: "1px solid var(--k-line)", padding: "8px 10px" }}>
        <nav aria-label="Menu chính">
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "4px 10px" }}>
            {NAV.map((label, n) => (
              <li key={label}>
                <a href={`#nav-${n}`} onClick={(e) => e.preventDefault()} {...f(`nav${n}`)}
                  style={{ color: "var(--k-fg)", textDecoration: "none", fontSize: 13, borderRadius: 4, padding: "2px 2px" }}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id={mainId} ref={mainRef} tabIndex={-1} {...f("main")} style={{ padding: 12, display: "grid", gap: 8, alignContent: "start", borderRadius: 4 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h1 style={{ margin: 0, fontSize: 15 }}>Lịch đăng tuần này</h1>
          <button type="button" className={k.btn} {...f("create")} style={{ padding: "7px 12px", fontSize: 13 }}>
            <span aria-hidden="true">＋ </span>Tạo bài
          </button>
        </div>
        <p className={k.muted} style={{ margin: 0 }}>3 bài chờ duyệt, 5 bài đã lên lịch.</p>
      </main>
      <p aria-hidden="true" style={{ margin: 0, padding: "8px 12px", fontSize: 12, color: "var(--k-muted)", display: "flex", alignItems: "center", gap: 6, borderTop: "1px solid var(--k-line)" }}>
        <kbd style={{ padding: "2px 6px", borderRadius: 4, border: "1px solid var(--k-line)", background: current ? "var(--k-fg)" : "var(--k-bg)", color: current ? "#fff" : "var(--k-fg)", fontFamily: "inherit" }}>
          {current?.key === "Enter" ? "Enter ↵" : "Tab ⇥"}
        </kbd>
        Đã nhấn: Tab × {tabs}{enters ? `, Enter × ${enters}` : ""}
        {current?.target === "create" && <b style={{ color: "var(--k-fg)" }}>· tới nút Tạo bài</b>}
      </p>
    </div>
  );
}

const WRONG_STEPS: Step[] = [...NAV.map((_, n) => ({ target: `nav${n}`, key: "Tab" as const })), { target: "create", key: "Tab" }];
const RIGHT_STEPS: Step[] = [{ target: "skip", key: "Tab" }, { target: "main", key: "Enter" }, { target: "create", key: "Tab" }];

/** Sai: không có link bỏ qua, phải Tab qua cả 6 mục menu mới tới nội dung. */
export function Wrong() {
  return <Page scope="skip-wrong" steps={WRONG_STEPS} withSkip={false} />;
}

/** Đúng: link "Bỏ qua tới nội dung chính" là điểm Tab đầu tiên, chỉ hiện khi focus; Enter đưa focus vào <main>. */
export function Right() {
  return <Page scope="skip-right" steps={RIGHT_STEPS} withSkip />;
}
