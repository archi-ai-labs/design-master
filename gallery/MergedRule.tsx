/*
 * Phần riêng của quy tắc gộp (frontmatter `parts`) trên trang quy tắc:
 * - PicturePair: hình Sai / Đúng của cả nhóm (catalog/<dir>/pictures/<id>.html), số trên hình Đúng chỉ chỗ của từng phần.
 * - PartList: từng quy tắc bên trong, mở ra xem demo chạy thử.
 */
import { useRef, useState, type ReactNode } from "react";
import { Pair } from "./Book";
import { findRule, pictureFor, ruleDemoFor, type Rule } from "./data";
import { Md } from "./PageAside";
import { levelOf, splitRule } from "./ruleSections";

export function PicturePair({ r, wrong, right }: { r: Rule; wrong: ReactNode; right: ReactNode }) {
  const pic = pictureFor(r.id);
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  if (!pic) return null;
  const play = () => {
    const next = !on;
    setOn(next);
    // Hình là HTML tĩnh: bật lớp .on để chạy hiệu ứng, chữ đếm đổi theo data-on / data-off
    box.current?.classList.toggle("on", next);
    box.current?.querySelectorAll<HTMLElement>("[data-on]").forEach((el) => { el.textContent = (next ? el.dataset.on : el.dataset.off) ?? ""; });
  };
  return (
    <div className="verdicts pics">
      <div className="wrong">
        <b className="verdict-head"><span aria-hidden="true">✕</span> Sai</b>
        <div className="mk" dangerouslySetInnerHTML={{ __html: pic.wrong }} />
        {wrong}
      </div>
      <div className="right">
        <b className="verdict-head"><span aria-hidden="true">✓</span> Đúng{pic.try && <button type="button" className="mk-try" aria-pressed={on} onClick={play}>{pic.try}</button>}</b>
        <div className="mk" ref={box} dangerouslySetInnerHTML={{ __html: pic.right }} />
        {right}
      </div>
    </div>
  );
}

export function PartList({ r, autoplay, forceReduce }: { r: Rule; autoplay: boolean; forceReduce: boolean }) {
  return (
    <section className="parts" aria-labelledby="sec-parts">
      <h2 id="sec-parts">Gồm {r.parts!.length} phần</h2>
      <ol>
        {r.parts!.map((id) => { const p = findRule(id); return p && <Part key={id} p={p} autoplay={autoplay} forceReduce={forceReduce} />; })}
      </ol>
    </section>
  );
}

/** Demo chỉ dựng khi mở, để trang không chạy cùng lúc nhiều demo. */
function Part({ p, autoplay, forceReduce }: { p: Rule; autoplay: boolean; forceReduce: boolean }) {
  const [open, setOpen] = useState(false);
  const text = splitRule(p.body);
  const demo = ruleDemoFor(p.id);
  return (
    <li>
      <details onToggle={(ev) => setOpen(ev.currentTarget.open)}>
        <summary><b>{p.name_vi}</b> <span className="part-level">{levelOf(p)}</span><span className="part-more">Xem demo</span></summary>
        {open && demo && (
          <Pair e={p} autoplay={autoplay} forceReduce={forceReduce} stageClass="rule-stage"
            sides={[
              { label: "Sai", tone: "wrong", C: demo.Wrong, motionConfig: true, note: <Md src={text.wrong} /> },
              { label: "Đúng", tone: "right", C: demo.Right, motionConfig: true, note: <Md src={text.right} /> },
            ]} />
        )}
      </details>
    </li>
  );
}
