/*
 * Hướng C — Bàn thí nghiệm.
 * Ẩn dụ: thiết bị đo. Bản thuần và bản có hiệu ứng nằm CHỒNG lên nhau trong một khung; kéo vạch chia để so.
 * Thân máy xám ấm, chỉ màn hình dao động ký tối với nét hổ phách (đường easing trên trục thời gian thật).
 * Điểm táo bạo duy nhất: khung so sánh chồng lớp + màn hình đo. Danh sách bên trái tối giản.
 */
import { useRef, useState, type PointerEvent } from "react";
import { effects, label } from "../data";
import { RULER_MAX, TOKEN_MS, firstCurve, timings } from "../timing";
import { Boundary, FIT_GLYPH, FIT_WORD, sysShort, systemKeys } from "./shared";
import { demoFor } from "../data";

const W = 560, H = 200, PAD = 28;

function curvePoints(text: string, durText: string) {
  const c = firstCurve(text);
  if (!c) return undefined;
  const dm = durText.match(/dur\.(?:xs|sm|md|lg|xl)/);
  if (c.bezier) {
    const ms = dm ? TOKEN_MS[dm[0]] : undefined;
    if (!ms) return undefined;
    const [x1, y1, x2, y2] = c.bezier;
    const pts = Array.from({ length: 41 }, (_, n) => {
      const s = n / 40, u = 1 - s;
      const x = 3 * u * u * s * x1 + 3 * u * s * s * x2 + s * s * s;
      const y = 3 * u * u * s * y1 + 3 * u * s * s * y2 + s * s * s;
      return [x * ms, y] as const;
    });
    return { label: `${c.name} trên ${dm![0]} (${ms}ms)`, pts, approx: false };
  }
  const { visualDuration, bounce } = c.spring!;
  const z = Math.max(0.05, 1 - bounce), w = 5.8 / visualDuration, wd = w * Math.sqrt(Math.max(1e-6, 1 - z * z));
  const pts = Array.from({ length: 81 }, (_, n) => {
    const t = (n / 80) * (RULER_MAX / 1000);
    const y = z >= 1 ? 1 - (1 + w * t) * Math.exp(-w * t) : 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
    return [t * 1000, y] as const;
  });
  return { label: `${c.name}, dạng xấp xỉ`, pts, approx: true };
}

function Scope({ easing, duration }: { easing: string; duration: string }) {
  const curve = curvePoints(easing, duration);
  const marks = timings(duration);
  const X = (ms: number) => PAD + (ms / RULER_MAX) * (W - PAD * 2);
  const Y = (v: number) => H - PAD - v * (H - PAD * 2);
  return (
    <figure className="c-scope">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={curve ? `Đường ${curve.label}` : "Không có token easing"}>
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={X(i * 100)} x2={X(i * 100)} y1={PAD - 8} y2={H - PAD} className="grid" />)}
        <line x1={PAD} x2={W - PAD} y1={Y(0)} y2={Y(0)} className="axis" />
        <line x1={PAD} x2={W - PAD} y1={Y(1)} y2={Y(1)} className="grid" />
        <rect x={X(100)} width={X(500) - X(100)} y={PAD - 8} height={H - PAD * 2 + 8} className="zone" />
        {marks.map(([k, ms]) => <g key={k}><line x1={X(ms)} x2={X(ms)} y1={PAD - 8} y2={H - PAD} className="mk" /><text x={X(ms) + 3} y={PAD - 12} className="mkt">{k.split(".")[1]} {ms}</text></g>)}
        {curve && <polyline points={curve.pts.map(([ms, v]) => `${X(ms)},${Y(v)}`).join(" ")} className={`trace ${curve.approx ? "approx" : ""}`} />}
        {Array.from({ length: 5 }, (_, i) => <text key={i} x={X(i * 200)} y={H - 10} className="tick">{i * 200}{i === 4 ? "ms" : ""}</text>)}
      </svg>
      <figcaption>{curve ? curve.label : "Không có token easing để vẽ"}. Vùng tối hơn: 100–500ms.</figcaption>
    </figure>
  );
}

function Wipe({ id, run }: { id: string; run: number }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const P = demoFor(id)?.Plain, A = demoFor(id)?.Animated;
  const drag = (ev: PointerEvent) => {
    if (ev.buttons !== 1 || !box.current) return;
    const r = box.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((ev.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div className="c-wipe" ref={box}>
      <div className="c-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><div className="stage" key={`p${run}`}>{P && <Boundary><P /></Boundary>}</div></div>
      <div className="c-layer" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}><div className="stage" key={`a${run}`}>{A && <Boundary><A /></Boundary>}</div></div>
      <span className="c-lab l">Bản thuần</span><span className="c-lab r">Có hiệu ứng</span>
      <div className="c-handle" style={{ left: `${pos}%` }} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag}
        role="slider" aria-label="Vạch chia bản thuần và bản có hiệu ứng" aria-valuenow={Math.round(pos)} aria-valuemin={0} aria-valuemax={100} tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }} />
    </div>
  );
}

export function Bench() {
  const [id, setId] = useState("modal-scale-fade");
  const [sys, setSys] = useState("saas");
  const [run, setRun] = useState(0);
  const e = effects.find((x) => x.id === id)!;
  return (
    <div className="dC">
      <aside className="c-list">
        <p className="c-brand">Design Master</p>
        <label className="c-sys">Thiết kế cho
          {/* lint-ui-allow custom-dropdown trang thử bố cục nội bộ (explore.html), không phải sản phẩm; gallery chính dùng Dropdown tự vẽ */}
          <select value={sys} onChange={(ev) => setSys(ev.target.value)}>{systemKeys.map((s) => <option key={s} value={s}>{sysShort(s)}</option>)}</select>
        </label>
        <ul>
          {effects.map((x) => (
            <li key={x.id}>
              <button aria-current={x.id === id} onClick={() => { setId(x.id); setRun(0); }}>
                <span className={`g ${x.systems[sys].fit}`}>{FIT_GLYPH[x.systems[sys].fit]}</span>{x.name_vi}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="c-bench">
        <header className="c-head">
          <div>
            <h1>{e.name_vi}</h1>
            <p><code>{e.id}</code> {label("categories", e.category)}</p>
          </div>
          <button onClick={() => setRun((r) => r + 1)}>Chạy lại</button>
        </header>

        <Wipe id={e.id} run={run} />
        <p className="c-hint">Kéo vạch giữa để so. Tương tác được với phần đang hiện của mỗi bản.</p>

        <div className="c-row">
          <Scope easing={e.params.easing} duration={e.params.duration} />
          <div className="c-readouts">
            {systemKeys.map((s) => (
              <div key={s} className={`c-read ${s === sys ? "on" : ""}`} title={e.systems[s].note}>
                <span>{sysShort(s)}</span><b className={e.systems[s].fit}>{FIT_GLYPH[e.systems[s].fit]} {FIT_WORD[e.systems[s].fit]}</b>
              </div>
            ))}
            <div className="c-read"><span>Cường độ</span><b>{e.intensity}</b></div>
            <div className="c-read"><span>Chi phí</span><b>{e.cost}</b></div>
            <div className="c-read"><span>Rủi ro a11y</span><b>{e.a11y_risk}</b></div>
          </div>
        </div>

        <p className="c-note"><b>{sysShort(sys)}:</b> {e.systems[sys].note}</p>
        <dl className="c-params">
          <dt>Thời lượng</dt><dd>{e.params.duration}</dd>
          <dt>Easing</dt><dd>{e.params.easing}</dd>
          <dt>Reduced motion</dt><dd>{e.reduced_motion}</dd>
        </dl>
        <footer className="c-review"><button className="primary">Duyệt</button><button>Loại</button></footer>
      </main>
    </div>
  );
}
