/*
 * Hướng A — Bảng xuất hình (exposure sheet / dope sheet).
 * Ẩn dụ: tờ bảng khung hình hoạt hoạ. Mỗi hiệu ứng là một dòng, thời gian là các ô khung hình @60fps.
 * Toàn bộ là mực đơn sắc trên giấy kẻ ô; mức phù hợp là ký hiệu, không phải màu.
 * Điểm táo bạo duy nhất: lưới khung hình. Mọi thứ khác im lặng và dày đặc như bảng tính.
 */
import { Fragment, useState } from "react";
import { effects, label, taxonomy, type Effect } from "../data";
import { RULER_MAX, timings } from "../timing";
import { Demo, FIT_GLYPH, FIT_WORD, sysShort, systemKeys } from "./shared";

const FPS = 60;
const FRAMES = Math.round((RULER_MAX / 1000) * FPS); // 48 khung
const colShort = (s: string) => sysShort(s).replace("E-commerce", "E-com");
const frameOf = (ms: number) => Math.round((ms / 1000) * FPS);

function Frames({ e }: { e: Effect }) {
  const marks = timings(e.params?.duration ?? "");
  if (!marks.length) return <div className="a-frames none">{e.interaction === "scroll" ? "gắn cuộn" : "không theo token"}</div>;
  const keys = new Map(marks.map(([k, ms]) => [frameOf(ms), k]));
  const last = Math.max(...keys.keys());
  return (
    <div className="a-frames" title={marks.map(([k, ms]) => `${k} = ${ms}ms = ${frameOf(ms)} khung`).join("\n")}>
      {Array.from({ length: FRAMES }, (_, i) => {
        const f = i + 1;
        const key = keys.get(f);
        return <span key={f} className={`${key ? "key" : f <= last ? "hold" : ""} ${f % 6 === 0 ? "sec" : ""}`}>{key ? <i>{key.split(".")[1]}</i> : null}</span>;
      })}
    </div>
  );
}

export function DopeSheet() {
  const [open, setOpen] = useState<string>("press-scale");
  const [sys, setSys] = useState("");
  const cats = Object.keys(taxonomy.categories);
  const approved = effects.filter((e) => e.status === "approved").length;
  return (
    <div className="dA">
      <header className="a-head">
        <div className="a-title">
          <h1>Design Master</h1>
          <p>Bảng xuất hình chuyển động. {effects.length} hiệu ứng, {approved} đã duyệt. Mỗi ô là một khung hình ở 60fps.</p>
        </div>
        <div className="a-for">
          <span>Thiết kế cho</span>
          {["", ...systemKeys].map((s) => <button key={s} aria-pressed={sys === s} onClick={() => setSys(s)}>{s ? sysShort(s) : "Tất cả"}</button>)}
        </div>
      </header>

      <div className="a-sheet" role="table" aria-label="Bảng hiệu ứng">
        <div className="a-row a-colhead" role="row">
          <span role="columnheader">Hiệu ứng</span>
          {systemKeys.map((s) => <span key={s} role="columnheader" className={`a-fit ${sys === s ? "on" : ""}`} title={sysShort(s)}>{colShort(s)}</span>)}
          <span role="columnheader">Cường độ</span>
          <span role="columnheader" className="a-scale">
            {Array.from({ length: FRAMES / 6 + 1 }, (_, i) => <i key={i} style={{ left: `${(i * 6 / FRAMES) * 100}%` }}>{i * 6}</i>)}
          </span>
          <span role="columnheader">Duyệt</span>
        </div>
        {cats.map((c) => {
          const rows = effects.filter((e) => e.category === c && (!sys || e.systems[sys]?.fit !== "avoid"));
          if (!rows.length) return null;
          return (
            <Fragment key={c}>
              <div className="a-cat" role="row"><span role="cell">{label("categories", c)}</span></div>
              {rows.map((e) => {
                const isOpen = open === e.id;
                return (
                  <Fragment key={e.id}>
                    <div className={`a-row ${isOpen ? "open" : ""}`} role="row" onClick={() => setOpen(isOpen ? "" : e.id)}>
                      <span role="cell" className="a-name"><button aria-expanded={isOpen} title={e.id}>{e.name_vi}</button></span>
                      {systemKeys.map((s) => {
                        const f = e.systems[s]?.fit ?? "avoid";
                        return <span key={s} role="cell" className={`a-fit ${sys === s ? "on" : ""}`} title={`${sysShort(s)}: ${FIT_WORD[f]}. ${e.systems[s]?.note ?? ""}`}>{FIT_GLYPH[f]}</span>;
                      })}
                      <span role="cell" className="a-int">{e.intensity}</span>
                      <span role="cell"><Frames e={e} /></span>
                      <span role="cell" className="a-status">{e.status === "draft" ? "nháp" : e.status === "approved" ? "duyệt" : "loại"}</span>
                    </div>
                    {isOpen && <Detail e={e} sys={sys} />}
                  </Fragment>
                );
              })}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

function Detail({ e, sys }: { e: Effect; sys: string }) {
  const [run, setRun] = useState(0);
  return (
    <div className="a-detail" role="row">
      <div className="a-pair">
        <figure><figcaption>Bản thuần</figcaption><Demo id={e.id} kind="Plain" run={run} /></figure>
        <figure><figcaption>Có hiệu ứng</figcaption><Demo id={e.id} kind="Animated" run={run} /></figure>
      </div>
      <div className="a-notes">
        <p className="a-id"><code>{e.id}</code> {e.name}</p>
        <dl>
          <dt>Thời lượng</dt><dd>{e.params.duration}</dd>
          <dt>Easing</dt><dd>{e.params.easing}</dd>
          <dt>Reduced motion</dt><dd>{e.reduced_motion}</dd>
          {sys && <><dt>{sysShort(sys)}</dt><dd>{FIT_GLYPH[e.systems[sys].fit]} {e.systems[sys].note}</dd></>}
        </dl>
        <div className="a-actions">
          <button onClick={() => setRun((r) => r + 1)}>Chạy lại</button>
          <button className="primary">Duyệt</button>
          <button>Loại</button>
        </div>
      </div>
    </div>
  );
}
