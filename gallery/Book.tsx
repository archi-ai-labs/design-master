/*
 * Thư viện dạng sách mẫu (hướng B, xem gallery/DIRECTION.md).
 * Mỗi hiệu ứng một trang. Demo tự chạy bằng kịch bản thao tác thật (gallery/autoplay.ts) kèm con trỏ ảo;
 * người xem chạm vào khung là tự thao tác, tự chạy dừng cho tới khi bấm "Tự chạy tiếp".
 */
import { Component, createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { demoFor, FIT_GLYPH, FIT_WORD, label, sourceFor, systemKeys, type Effect } from "./data";
import { timings } from "./timing";
import { AUTO_CYCLE, DEFAULT_AUTO_CYCLE, runScript, scriptFor, type Cursor, type Step } from "./autoplay";
import { OpenFeedback } from "./ReviewBar";
import { Md, PageAside } from "./PageAside";

const HOW: Record<string, string> = { static: "so sánh bằng mắt", auto: "tự chạy khi hiện ra", hover: "rê chuột", tap: "bấm", scroll: "cuộn trong khung", drag: "kéo", focus: "bấm vào ô nhập" };
export const sysShort = (s: string) => label("systems", s).split(" / ")[0];

class Boundary extends Component<{ children: ReactNode }, { err?: string }> {
  state: { err?: string } = {};
  static getDerivedStateFromError(e: Error) { return { err: e.message }; }
  render() { return this.state.err ? <div className="demo-err">Demo lỗi: {this.state.err}</div> : this.props.children; }
}

const wait = (ms: number, s: AbortSignal) => new Promise<void>((res, rej) => { const t = setTimeout(res, ms); s.addEventListener("abort", () => { clearTimeout(t); rej(new DOMException("aborted", "AbortError")); }, { once: true }); });

function makeCursor(el: HTMLDivElement | null): Cursor | undefined {
  if (!el) return undefined;
  return {
    move: (x, y) => { el.style.opacity = "1"; el.style.transform = `translate(${x}px, ${y}px)`; },
    down: (on) => el.classList.toggle("down", on),
    hide: () => { el.style.opacity = "0"; },
  };
}

/** Tắt chế độ "Xem như giảm chuyển động" ngay tại demo (Library cung cấp). */
export const ReducePreviewOff = createContext<(() => void) | null>(null);

/** Hai khung bản thuần / có hiệu ứng chạy cùng một kịch bản. */
type Side = { label: string; C?: React.ComponentType; motionConfig?: boolean; tone?: "wrong" | "right"; note?: ReactNode };
export function Pair({ e, sides, autoplay, forceReduce, stageClass = "" }: { e: { id: string; interaction: string; autoplay?: Step[] }; sides: [Side, Side]; autoplay: boolean; forceReduce: boolean; stageClass?: string }) {
  const [run, setRun] = useState(0);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const stages = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const ghosts = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const plan = e.autoplay?.length ? e.autoplay : scriptFor(e.id, e.interaction);

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || manual || !visible || plan === "none") return;
    const ac = new AbortController();
    (async () => {
      try {
        if (plan === "remount") { await wait(AUTO_CYCLE[e.id] ?? DEFAULT_AUTO_CYCLE, ac.signal); setRun((r) => r + 1); return; }
        await wait(700, ac.signal);
        const els = stages.map((s) => s.current).filter(Boolean) as HTMLElement[];
        await runScript(plan, els, ghosts.map((g) => makeCursor(g.current)), ac.signal);
        await wait(700, ac.signal);
        setRun((r) => r + 1);
      } catch { /* dừng giữa chừng */ }
    })();
    return () => { ac.abort(); ghosts.forEach((g) => g.current && (g.current.style.opacity = "0")); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [e.id, autoplay, manual, visible, run]);

  // Người thật bấm vào khung (hoặc rê chuột trong khung với demo hover) → nhường quyền điều khiển
  const takeOver = (ev: React.PointerEvent) => {
    if (!ev.isTrusted || !autoplay || manual || plan === "none") return;
    if (ev.type === "pointermove" && e.interaction !== "hover") return;
    setManual(true); setRun((r) => r + 1);
  };
  const running = autoplay && !manual && plan !== "none";

  return (
    <div className="pair" ref={box}>
      <div className="pair-stages" onPointerDownCapture={takeOver} onPointerMoveCapture={takeOver}>
        {sides.map(({ label: cap, C, motionConfig, tone, note }, i) => {
          const inner = <div className={`stage ${stageClass}`} key={`${i}-${run}`} ref={stages[i]}>{C ? <Boundary><C /></Boundary> : <div className="demo-err">Chưa có demo</div>}</div>;
          return (
            <figure key={i} className={tone}>
              <div className="player">
                {motionConfig ? <MotionConfig reducedMotion={forceReduce ? "always" : "user"}>{inner}</MotionConfig> : inner}
                <div className="ghost" ref={ghosts[i]} aria-hidden="true" />
              </div>
              <figcaption>
                {tone ? <b className="verdict-head"><span aria-hidden="true">{tone === "wrong" ? "✕" : "✓"}</span> {cap}</b> : cap}
                {note && <div className="verdict-note">{note}</div>}
              </figcaption>
            </figure>
          );
        })}
      </div>
      {/* Chế độ xem thử đổi hẳn cách demo chạy, nên báo ngay dưới demo, không chỉ là chấm nhỏ trong menu ⚙ */}
      {forceReduce && <ReduceNote />}
      <div className="pair-bar">
        <span>
          {e.interaction === "static" ? "So sánh hai bản bằng mắt." : plan === "none" ? "Chuyển động lặp liên tục." : running ? `Đang tự ${HOW[e.interaction] === "tự chạy khi hiện ra" ? "chạy lại sau mỗi chu kỳ" : `diễn thao tác: ${HOW[e.interaction]}`}. Chạm vào khung để tự làm.` : `Thao tác: ${HOW[e.interaction]}.`}
        </span>
        <span className="pair-actions">
          {manual && autoplay && <button onClick={() => { setManual(false); setRun((r) => r + 1); }}>Tự chạy tiếp</button>}
          <button onClick={() => setRun((r) => r + 1)}>Chạy lại</button>
        </span>
      </div>
    </div>
  );
}


function ReduceNote() {
  const off = useContext(ReducePreviewOff);
  return (
    <p className="reduce-note" role="status">
      <span aria-hidden="true">◐</span>
      <span><b>Đang xem như giảm chuyển động.</b> Bản có hiệu ứng chạy như với người đã tắt chuyển động trong máy: trượt, phóng, dải sáng bị bỏ, chỉ còn đổi màu và mờ dần.</span>
      {off && <button type="button" onClick={off}>Tắt, xem chuyển động đầy đủ</button>}
    </p>
  );
}

/** Trang của một hiệu ứng trong Thư viện (khung chung ở Library.tsx). */
export function EffectPage({ e, system, autoplay, forceReduce, runhead }: { e: Effect; system: string; autoplay: boolean; forceReduce: boolean; runhead: string }) {
  const [code, setCode] = useState(false);
  const marks = timings(e.params.duration);
  const longest = marks.at(-1);
  // Cùng khung với trang quy tắc: cột chữ + cột phụ (Trên trang này / Liên quan hai chiều / Nguồn)
  return (
    <div className="rule-grid">
      <div className="rule-main">
          <p className="runhead">{runhead}{system ? `. ${sysShort(system)}: ${FIT_WORD[e.systems[system].fit]}` : ""}</p>
          <h1>{e.name_vi}</h1>
          <p className="sub"><code>{e.id}</code><span>{e.name}</span></p>
          <OpenFeedback id={e.id} />

          <Pair key={e.id} e={e} autoplay={autoplay} forceReduce={forceReduce} sides={[{ label: "Bản thuần", C: demoFor(e.id)?.Plain }, { label: "Có hiệu ứng", C: demoFor(e.id)?.Animated, motionConfig: true }]} />

          <div className="facts" id="sec-params">
            <div className="big">
              {longest ? <><span className="num">{longest[1]}</span><span className="unit">ms</span></> : <span className="num dash">—</span>}
              <p>{longest ? `Dài nhất ${longest[0]}.${marks.length > 1 ? ` Còn ${marks.slice(0, -1).map(([k, ms]) => `${k} ${ms}ms`).join(", ")}.` : ""}` : e.interaction === "scroll" ? "Gắn theo vị trí cuộn, không có thời lượng." : "Không đo bằng token thời lượng."}</p>
            </div>
            <dl className="params">
              <dt>Thời lượng</dt><dd>{e.params.duration}</dd>
              <dt>Easing</dt><dd>{e.params.easing}</dd>
              {e.params.other && <><dt>Khác</dt><dd>{e.params.other}</dd></>}
              <dt>Giảm chuyển động</dt><dd>{e.reduced_motion}</dd>
              <dt>Phân loại</dt><dd>Cường độ {e.intensity}, chi phí {e.cost}, rủi ro a11y <span className={`a11y-${e.a11y_risk}`}>{e.a11y_risk}</span></dd>
            </dl>
          </div>

          <ul className="fit" id="sec-fit">
            {systemKeys.map((s) => {
              const f = e.systems[s];
              return (
                <li key={s} className={`${f.fit} ${s === system ? "sel" : ""}`}>
                  <span className="glyph" aria-hidden="true">{FIT_GLYPH[f.fit]}</span>
                  <b>{sysShort(s)}, {FIT_WORD[f.fit]}</b>
                  <p>{f.note}</p>
                </li>
              );
            })}
          </ul>

          {/* Mô tả luôn hiện như "Vì sao / Chi tiết" ở trang quy tắc; chỉ Code là bấm mới mở, giống nhau ở hai loại trang */}
          <section className="doc" id="sec-doc" aria-label="So với bản thuần và khi nào dùng">
            <Md src={e.body} />
          </section>

          <div className="more">
            <button aria-pressed={code} onClick={() => setCode(!code)}>Code demo</button>
          </div>
          {code && <pre className="code"><code>{sourceFor(e.id)}</code></pre>}
      </div>
      <PageAside id={e.id} related={e.related} sources={e.sources}
        toc={[{ id: "sec-params", text: "Thông số" }, { id: "sec-fit", text: "Hợp hệ thống nào" }, { id: "sec-doc", text: "So với bản thuần, khi nào dùng" }]} />
    </div>
  );
}
