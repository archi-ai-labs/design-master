/*
 * Trang của một quy tắc trong Thư viện (khung chung ở Library.tsx).
 * Bố cục để duyệt nhanh: câu quy tắc → demo Sai/Đúng với lời giải thích ngay dưới từng khung
 * → "Khác ở đâu" in đảo màu → các mục còn lại theo cột nhãn | nội dung; màn rộng có cột phụ.
 * Nguồn: catalog/<dir>/rules + catalog/web/rule-demos (sản phẩm rule_demos: false thì Sai/Đúng chỉ bằng chữ). Thân bài tách bằng gallery/ruleSections.ts.
 */
import { useMemo, useState } from "react";
import { Inline, Md, PageAside } from "./PageAside";
import { label, ruleDemoFor, ruleSourceFor, TASK, type Rule } from "./data";
import { Pair } from "./Book";
import { PartList, PicturePair } from "./MergedRule";
import { OpenFeedback } from "./ReviewBar";
import { splitRule } from "./ruleSections";

export const inSkill = (r: Rule) => r.status === "approved" || (r.origin === "user" && (r.status === "draft" || r.status === "changes"));


export function RulePage({ r, autoplay, forceReduce, runhead }: { r: Rule; autoplay: boolean; forceReduce: boolean; runhead: string }) {
  const [code, setCode] = useState(false);
  const parts = useMemo(() => splitRule(r.body), [r]);
  const demo = ruleDemoFor(r.id);
  const hasDemo = r.demo !== false;
  return (
          <div className="rule-grid">
          <div className="rule-main">
          <p className="runhead">{runhead}</p>
          <p className="tags">
            <span className={`tag ${r.strength}`}>{r.strength === "must" ? "Bắt buộc" : "Nên"}</span>
            {r.scope === "fixed" && <span className="tag fixed" title="Trợ năng: DESIGN.md của dự án không ghi đè được">Cố định</span>}
            <span className={`tag origin-${r.origin}`}>{r.origin === "user" ? "Bạn đặt ra" : "Đề xuất từ chuẩn ngành"}</span>
            <span className="tag kind">{label("rule_kinds", r.kind).split(" (")[0]}</span>
          </p>
          <h1>{r.name_vi}</h1>
          <p className="rule-line">{r.rule}</p>
          {r.short && <p className="rule-short"><span>Dòng skill đọc mỗi lần {TASK}</span>{r.short.split(/`([^`]+)`/).map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t))}</p>}
          {/* Lời gốc giữ nguyên văn, kể cả markdown (vd. câu chép từ CLAUDE.md của dự án video) */}
          {r.quote && <blockquote className="quote">“<Inline src={r.quote} />”</blockquote>}
          <OpenFeedback id={r.id} />

          {r.parts ? (
            <PicturePair key={r.id} r={r} wrong={<Md className="verdict-note" src={parts.wrong} />} right={<Md className="verdict-note" src={parts.right} />} />
          ) : hasDemo ? (
            <Pair key={r.id} e={r} autoplay={autoplay} forceReduce={forceReduce} stageClass="rule-stage"
              sides={[
                { label: "Sai", tone: "wrong", C: demo?.Wrong, motionConfig: true, note: <Md src={parts.wrong} /> },
                { label: "Đúng", tone: "right", C: demo?.Right, motionConfig: true, note: <Md src={parts.right} /> },
              ]} />
          ) : (
            <div className="verdicts">
              <div className="wrong"><b className="verdict-head"><span aria-hidden="true">✕</span> Sai</b><Md className="verdict-note" src={parts.wrong} /></div>
              <div className="right"><b className="verdict-head"><span aria-hidden="true">✓</span> Đúng</b><Md className="verdict-note" src={parts.right} /></div>
            </div>
          )}
          {parts.diff && <div className="diff"><span className="lab">Khác ở đâu</span><Md src={parts.diff} /></div>}
          {r.parts && <PartList r={r} autoplay={autoplay} forceReduce={forceReduce} />}

          <dl className="secs">
            {parts.why && <><dt id="sec-why">Vì sao</dt><dd><p className="lead"><Inline src={parts.whyLead} /></p><Md className="soft" src={parts.whyRest} /></dd></>}
            {parts.detail && <><dt id="sec-detail">Quy tắc chi tiết</dt><dd><Md className="detail" src={parts.detail} /></dd></>}
            {parts.exceptions && <><dt id="sec-exc">Ngoại lệ</dt><dd><Md className="exc" src={parts.exceptions} /></dd></>}
            {parts.check && <><dt id="sec-check">Cách kiểm</dt><dd><Md className="check" src={parts.check} /></dd></>}
            {parts.extra && <><dt>Thêm</dt><dd><Md src={parts.extra} /></dd></>}
          </dl>

          {hasDemo && (
            <div className="more">
              <button aria-pressed={code} onClick={() => setCode(!code)}>Code demo</button>
            </div>
          )}
          {code && <pre className="code"><code>{ruleSourceFor(r.id)}</code></pre>}
          </div>

          <PageAside id={r.id} related={r.related} sources={r.sources}
            toc={([["sec-why", "Vì sao", parts.why], ["sec-detail", "Quy tắc chi tiết", parts.detail], ["sec-exc", "Ngoại lệ", parts.exceptions], ["sec-check", "Cách kiểm", parts.check]] as const)
              .filter(([, , has]) => has).map(([id, text]) => ({ id, text }))} />
          </div>
  );
}
