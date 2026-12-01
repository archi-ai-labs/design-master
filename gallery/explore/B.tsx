/*
 * Hướng B — Sách mẫu (specimen book), như catalogue của xưởng chữ.
 * Ẩn dụ: mỗi hiệu ứng là một trang trong sách mẫu. Chữ là hình ảnh chính: tên hiệu ứng in khổ lớn, chữ rộng.
 * Đen trắng tuyệt đối. Nhóm hiệu ứng là các tab cắt ở mép phải như từ điển: vị trí tab mã hoá nhóm, không dùng màu.
 * Điểm táo bạo duy nhất: typography khổ lớn và hai khung demo phóng to.
 */
import { useEffect, useState } from "react";
import { effects, label, taxonomy } from "../data";
import { timings } from "../timing";
import { Demo, FIT_GLYPH, FIT_WORD, sysShort, systemKeys } from "./shared";

const TAB: Record<string, string> = { feedback: "Phản hồi", state: "Trạng thái", overlay: "Vào/ra", layout: "Bố cục", navigation: "Điều hướng", scroll: "Cuộn", attention: "Chú ý", data: "Dữ liệu", gesture: "Cử chỉ", brand: "Thương hiệu" };

export function Specimen() {
  const [i, setI] = useState(() => Math.max(0, effects.findIndex((e) => e.id === "modal-scale-fade")));
  const [run, setRun] = useState(0);
  const [index, setIndex] = useState(false);
  const e = effects[i];
  const cats = Object.keys(taxonomy.categories);
  const inCat = effects.filter((x) => x.category === e.category);
  const marks = timings(e.params.duration);
  const longest = marks.at(-1);
  const go = (n: number) => { setI((n + effects.length) % effects.length); setIndex(false); };

  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      if ((ev.target as HTMLElement).closest("input, textarea")) return;
      if (ev.key === "ArrowRight") go(i + 1);
      if (ev.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  return (
    <div className="dB">
      <nav className="b-tabs" aria-label="Nhóm hiệu ứng">
        {cats.map((c, n) => (
          <button key={c} aria-current={c === e.category} title={label("categories", c)} onClick={() => go(effects.findIndex((x) => x.category === c))}
            style={{ top: `${8 + n * 8.6}%` }}>
            {TAB[c] ?? c}
          </button>
        ))}
      </nav>

      <header className="b-run">
        <button className="b-mark" onClick={() => setIndex(!index)} aria-expanded={index}>Design Master, sách mẫu chuyển động</button>
        <span>{label("categories", e.category)}, trang {inCat.indexOf(e) + 1} trên {inCat.length}</span>
      </header>

      {index ? (
        <section className="b-index" aria-label="Mục lục">
          {cats.map((c) => (
            <div key={c}>
              <h2>{label("categories", c)}</h2>
              <ol>{effects.filter((x) => x.category === c).map((x) => <li key={x.id}><button onClick={() => go(effects.indexOf(x))}>{x.name_vi}</button></li>)}</ol>
            </div>
          ))}
        </section>
      ) : (
        <article className="b-page">
          <h1>{e.name_vi}</h1>
          <p className="b-sub"><code>{e.id}</code> {e.name}</p>

          <div className="b-pair">
            <figure><Demo id={e.id} kind="Plain" run={run} /><figcaption>Bản thuần</figcaption></figure>
            <figure><Demo id={e.id} kind="Animated" run={run} /><figcaption>Có hiệu ứng</figcaption></figure>
          </div>
          <button className="b-replay" onClick={() => setRun((r) => r + 1)}>Chạy lại</button>

          <div className="b-facts">
            <div className="b-big">
              {longest ? <><span className="b-num">{longest[1]}</span><span className="b-unit">ms</span></> : <span className="b-num b-dash">—</span>}
              <p>{longest ? `Dài nhất: ${longest[0]}. ${marks.length > 1 ? `Còn ${marks.slice(0, -1).map(([k, ms]) => `${k} ${ms}ms`).join(", ")}.` : ""}` : "Không đo bằng token thời lượng."}</p>
            </div>
            <dl className="b-params">
              <dt>Easing</dt><dd>{e.params.easing}</dd>
              <dt>Reduced motion</dt><dd>{e.reduced_motion}</dd>
            </dl>
          </div>

          <ul className="b-fit">
            {systemKeys.map((s) => {
              const f = e.systems[s];
              return (
                <li key={s} className={f.fit}>
                  <span className="b-glyph" aria-hidden="true">{FIT_GLYPH[f.fit]}</span>
                  <b>{sysShort(s)}, {FIT_WORD[f.fit]}</b>
                  <p>{f.note}</p>
                </li>
              );
            })}
          </ul>

          <footer className="b-foot">
            <button onClick={() => go(i - 1)}>Trang trước</button>
            <span className="b-review"><button className="primary">Duyệt trang này</button><button>Loại</button></span>
            <button onClick={() => go(i + 1)}>Trang sau</button>
          </footer>
        </article>
      )}
    </div>
  );
}
