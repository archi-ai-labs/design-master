import { useEffect, useMemo, useState } from "react";
import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { Underline } from "./Segmented";
import { CURRENT, effects, feedback, HAS_MOTION, PRODUCTS, productItems, reportIsOpen, reports, FIT_GLYPH, FIT_WORD, rules, foundations, findRule, isDecided, STATUS_GLYPH, STATUS_LABEL, type Status, label, splitFrontmatter, systemKeys, taxonomy } from "./data";
import { dur, ease, personalities, spring } from "../catalog/web/tokens";
import { RULER_MAX } from "./timing";
import { sysShort } from "./Book";
import { Library, openStatus } from "./Library";
import { Home } from "./Home";
import { SkillPage } from "./SkillSize";
import { Md } from "./PageAside";
import { Segmented } from "./Segmented";

import { Inbox } from "./Inbox";
import { skey, TAB_KEYS, usePersisted } from "./persist";

/*
 * Design Master — sách mẫu chuyển động (xem gallery/DIRECTION.md).
 * Thư viện = sách: mỗi hiệu ứng một trang (Book.tsx). Các tab khác giữ cùng ngôn ngữ đen trắng, chữ Archivo hẹp.
 */

// Trang chủ liệt kê sản phẩm (catalog/products.yaml). Trong một sản phẩm: Thư viện (quy tắc + chuyển động trong một cuốn),
// Góp ý, Skill (độ dài, đã cài chưa), Tham khảo (Ma trận, Nền tảng, Tokens của phần chuyển động).
type Tab = "home" | "library" | "inbox" | "skill" | "matrix" | "foundations" | "tokens";
const REF: Tab[] = ["matrix", "foundations", "tokens"];
const REF_LABEL: Record<string, string> = { matrix: "Ma trận", foundations: "Nền tảng", tokens: "Tokens" };
// Skill (đo độ dài dm-web) và Tham khảo (nền của phần chuyển động) chỉ có ở sản phẩm có chuyển động
const NAV: [Tab, string][] = HAS_MOTION ? [["library", "Thư viện"], ["inbox", "Góp ý"], ["skill", "Skill"], ["matrix", "Tham khảo"]] : [["library", "Thư viện"], ["inbox", "Góp ý"]];
const navOf = (t: Tab): Tab => (REF.includes(t) ? "matrix" : t);

// Đọc địa chỉ trước lần vẽ đầu: sách con ghi #<trang> ngay khi vẽ, nên phải biết link được mở là gì trước đó
function fromHash(): { tab?: Tab; id?: string } {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id === "rules") return { tab: "library" };   // địa chỉ cũ của tab Quy tắc UI
  if ((TAB_KEYS as readonly string[]).includes(id)) return { tab: id as Tab };
  if (findRule(id)) return { tab: "library", id };
  if (effects.some((e) => e.id === id)) return { tab: "library", id };
  return {};
}
const boot = fromHash();
if (sessionStorage.getItem(skey("tab")) === '"rules"') sessionStorage.setItem(skey("tab"), '"library"');   // trạng thái lưu từ bản hai tab
if (boot.tab) sessionStorage.setItem(skey("tab"), JSON.stringify(boot.tab));
// Từ trang chủ của sản phẩm khác sang (openProduct): lọc tới mục chờ đầu tiên, rồi bỏ tham số để tải lại không lọc lần nữa
const params = new URLSearchParams(location.search);
if (params.get("open") === "pending") {
  const st = (["draft", "changes"] as Status[]).find((x) => [...rules, ...effects].some((i) => i.status === x));
  if (st) openStatus(st);
  params.delete("open");
  history.replaceState(null, "", `${location.pathname}?${params}${location.hash}`);
}
// Mở lại (tab mới, không có địa chỉ): vào thẳng sản phẩm dùng lần trước; lần đầu thì ra trang chủ
const firstTab: Tab = localStorage.getItem("dm:lastProduct") ? "library" : "home";

export function App() {
  const [tabRaw, setTab] = usePersisted<Tab>("tab", firstTab);
  // Sản phẩm không có chuyển động: tab Skill, Tham khảo không có (link cũ, trạng thái lưu) → về Thư viện
  const tab: Tab = !HAS_MOTION && (tabRaw === "skill" || REF.includes(tabRaw)) ? "library" : tabRaw;
  useEffect(() => { if (tab !== "home") localStorage.setItem("dm:lastProduct", CURRENT.key); }, [tab]);
  const [jump, setJump] = useState<string | undefined>(boot.id && `${boot.id}#boot`);
  // url-keeps-state: #<tab> mở tab, #<id> mở trang quy tắc/hiệu ứng. Giữ nguyên địa chỉ để reload, chép link, Back đều đúng.
  useEffect(() => {
    const go = () => {
      const { tab: t, id } = fromHash();
      if (!t) return;
      setTab(t);
      if (id) setJump(id + "#" + Date.now());
    };
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [setTab]);
  const switchTab = (k: Tab) => {
    setTab(k); window.scrollTo(0, 0);
    if (location.hash !== `#${k}`) history.pushState(null, "", `#${k}`);
  };
  const openFeedback = feedback.filter((f) => !f.resolved).length + reports.filter(reportIsOpen).length;
  // Tiến độ cả thư viện (quy tắc + chuyển động); thanh duyệt ở đáy trang tính theo bộ lọc đang xem
  const all = useMemo(() => [...rules, ...effects], []);
  const decided = all.filter((x) => isDecided(x.status)).length;
  // Đầu trang chủ đếm mọi sản phẩm live; trong một sản phẩm thì Tally đếm riêng sản phẩm đó
  const pendingAll = PRODUCTS.filter((p) => p.status === "live").reduce((n, p) => {
    const it = productItems(p.dir);
    return n + [...it.rules, ...it.effects].filter((st) => st === "draft" || st === "changes").length;
  }, 0);
  const [lastRef, setLastRef] = usePersisted<Tab>("lastRef", "matrix");
  useEffect(() => { if (REF.includes(tab)) setLastRef(tab); }, [tab, setLastRef]);
  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <header className="top">
          <div className="brand">
            <a className="mark" href="#home" aria-current={tab === "home" ? "page" : undefined} onClick={(ev) => { ev.preventDefault(); switchTab("home"); }}>Design Master</a>
            <span className="crumb" aria-hidden={tab === "home" || undefined}>
              <span aria-hidden="true">›</span> {tab === "home" ? "Sản phẩm" : <><span className="crumb-ic" aria-hidden="true">{CURRENT.icon}</span><span aria-label={`Sản phẩm: ${CURRENT.vi}`}>{CURRENT.vi}</span></>}
            </span>
          </div>
          {tab === "home" ? (
            <>
              <p className="home-pend">{pendingAll > 0 ? <><b>◷ {pendingAll}</b> chờ duyệt ở mọi sản phẩm</> : <>✓ Không còn mục nào chờ duyệt</>}</p>
            </>
          ) : (<>
          <LayoutGroup id="top-tabs">
          <nav className="tabs" aria-label="Khu vực">
            {NAV.map(([k, v]) => (
              <button key={k} aria-current={navOf(tab) === k ? "page" : undefined} onClick={() => switchTab(k === "matrix" ? lastRef : k)}>
                {v}{k === "inbox" && openFeedback > 0 && <span className="tab-count" aria-label={`${openFeedback} góp ý chờ xử lý`}>{openFeedback}</span>}
                {navOf(tab) === k && <Underline />}
              </button>
            ))}
          </nav>
          </LayoutGroup>
          <Tally all={all} decided={decided} open={(s) => { openStatus(s); switchTab("library"); }} />
          </>)}
        </header>
        {tab === "home" && <Home open={() => switchTab("library")} />}
        {tab === "skill" && <SkillPage />}
        {tab === "library" && <Library jump={jump} />}
        {tab === "inbox" && <Inbox go={() => switchTab("library")} />}
        {REF.includes(tab) && (
          <div className="subnav">
            <Segmented label="Tham khảo" value={tab} onChange={switchTab} options={REF.map((k) => ({ key: k, text: REF_LABEL[k] }))} />
            <p>Số liệu nền của phần Chuyển động: hiệu ứng nào hợp hệ thống nào, nguyên tắc, và token thời lượng.</p>
          </div>
        )}
        {tab === "matrix" && <Matrix />}
        {tab === "foundations" && <Foundations />}
        {tab === "tokens" && <Tokens />}
      </div>
    </MotionConfig>
  );
}

/* ---------------- Đếm trạng thái cả thư viện ---------------- */

// Cam cho việc còn chờ (attention-is-warm), đứng đầu và đậm nhất; số đã chốt đi sau. Mỗi số là nút lọc thư viện theo trạng thái đó.
const TALLY: Status[] = ["draft", "changes", "approved", "rejected"];
const TALLY_WORD: Record<Status, string> = { draft: "chờ duyệt", changes: "cần sửa", approved: "đã duyệt", rejected: "đã loại" };

function Tally({ all, decided, open }: { all: { status: Status }[]; decided: number; open: (s: Status) => void }) {
  const n = (s: Status) => all.filter((x) => x.status === s).length;
  return (
    <div className="tally" role="group" aria-label={`Cả thư viện ${all.length} mục, đã chốt ${decided}`}>
      <div className="tally-nums">
        {TALLY.map((s) => n(s) > 0 || s === "draft" ? (
          <button key={s} type="button" className={`tally-n ${s}`} onClick={() => open(s)} aria-label={`Lọc thư viện: ${n(s)} mục ${TALLY_WORD[s]}`}>
            <span aria-hidden="true">{STATUS_GLYPH[s]}</span><b>{n(s)}</b> <span className="tally-w">{TALLY_WORD[s]}</span>
          </button>
        ) : null)}
        <span className="tally-sum">đã chốt <b>{decided}</b>/{all.length}</span>
      </div>
      <div className="tally-bar" aria-hidden="true">
        {TALLY.map((s) => n(s) > 0 && <span key={s} className={s} style={{ flexGrow: n(s) }} />)}
      </div>
    </div>
  );
}

/* ---------------- Matrix ---------------- */

function Matrix() {
  const cats = Object.keys(taxonomy.categories);
  const [notes, setNotes] = usePersisted("matrixNotes", false);
  return (
    <div className="matrix">
      <div className="matrix-bar">
        <p><span className="g recommended">● nên dùng</span> <span className="g restrained">◐ tiết chế</span> <span className="g avoid">○ tránh</span></p>
        <label className="check"><input type="checkbox" checked={notes} onChange={(e) => setNotes(e.target.checked)} /> Hiện lý do trong ô</label>
      </div>
      <div className="matrix-scroll">
      <table className={notes ? "with-notes" : ""}>
        <thead>
          <tr><th>Hiệu ứng</th>{systemKeys.map((s) => <th key={s} title={label("systems", s)}>{sysShort(s)}</th>)}<th>Cường độ</th><th>Duyệt</th></tr>
        </thead>
        <tbody>
          {cats.map((c) => {
            const rows = effects.filter((e) => e.category === c);
            if (!rows.length) return null;
            return [
              <tr key={c} className="cat"><th colSpan={systemKeys.length + 3} scope="colgroup">{label("categories", c)}</th></tr>,
              ...rows.map((e) => (
                <tr key={e.id}>
                  <td className="name"><a href={`#${e.id}`}>{e.name_vi}</a><code>{e.id}</code></td>
                  {systemKeys.map((s) => {
                    const f = e.systems?.[s];
                    const k = f?.fit ?? "avoid";
                    return (
                      <td key={s} className={`cell ${k}`} title={f?.note}>
                        <span className="g">{FIT_GLYPH[k]} {FIT_WORD[k][0].toUpperCase() + FIT_WORD[k].slice(1)}</span>
                        {notes && <small>{f?.note}</small>}
                      </td>
                    );
                  })}
                  <td className="muted">{e.intensity}</td>
                  <td><span className={`status ${e.status}`}>{STATUS_LABEL[e.status]}</span></td>
                </tr>
              )),
            ];
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}

/* ---------------- Foundations ---------------- */

function Foundations() {
  const docs = Object.entries(foundations).sort(([a], [b]) => a.localeCompare(b)).map(([path, raw]) => {
    const { data, body } = splitFrontmatter(raw);
    return { path, title: String(data.title ?? path), body };
  });
  const [i, setI] = usePersisted("foundation", 0);
  return (
    <div className="found">
      <nav className="rail" aria-label="Tài liệu nền tảng">
        {docs.map((d, j) => <button key={d.path} aria-current={i === j ? "true" : undefined} onClick={() => { setI(j); window.scrollTo(0, 0); }}><span>{d.title}</span></button>)}
      </nav>
      <article className="doc prose"><Md src={docs[i]?.body ?? ""} /></article>
    </div>
  );
}

/* ---------------- Tokens ---------------- */

function Curve({ b }: { b: readonly number[] }) {
  const [x1, y1, x2, y2] = b;
  return (
    <svg viewBox="-0.1 -0.3 1.2 1.6" className="curve" aria-hidden="true">
      <path d="M0 1 L1 0" className="diag" />
      <path d={`M0 1 C ${x1} ${1 - y1}, ${x2} ${1 - y2}, 1 0`} className="bez" />
    </svg>
  );
}

function Tokens() {
  const [run, setRun] = useState(0);
  const eases = Object.entries(ease) as [string, readonly number[]][];
  return (
    <div className="tokens">
      <section>
        <header className="sec-head">
          <h2>Easing chạy đua, cùng {dur.lg * 1000}ms</h2>
          <button className="btn" onClick={() => setRun((r) => r + 1)}>Chạy lại</button>
        </header>
        <p className="lede">Linear là bản thuần thô: đều, không có trọng lượng. Enter lao vào rồi đáp nhẹ. Exit chậm rồi bị kéo đi. Spring không có thời lượng cố định, chỉ có thời gian nhìn thấy.</p>
        <div className="race" key={run}>
          {eases.map(([k, b]) => (
            <div key={k} className="lane">
              <Curve b={b} />
              <code>ease.{k}</code>
              <div className="track"><motion.div className="ball" initial={{ x: 0 }} animate={{ x: 260 }} transition={{ duration: dur.lg, ease: b as [number, number, number, number], delay: 0.2 }} /></div>
            </div>
          ))}
          {Object.entries(spring).map(([k, s]) => (
            <div key={k} className="lane">
              <span className="curve sp">spring</span>
              <code>spring.{k}</code>
              <div className="track"><motion.div className="ball" initial={{ x: 0 }} animate={{ x: 260 }} transition={{ ...s, delay: 0.2 }} /></div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <header className="sec-head"><h2>Thang thời lượng</h2></header>
        <p className="lede">Cùng thước 0–800ms với thước thời gian ở mỗi hiệu ứng trong Thư viện.</p>
        <table className="durs"><tbody>{Object.entries(dur).map(([k, v]) => (
          <tr key={k}><td><code>dur.{k}</code></td><td className="num">{v * 1000}ms</td><td className="barcell"><span className="bar" style={{ width: `${(v * 1000 / RULER_MAX) * 100}%` }} /></td></tr>
        ))}</tbody></table>
      </section>
      <section>
        <header className="sec-head"><h2>Tính cách</h2></header>
        <p className="lede">Một sản phẩm chọn một tính cách và giữ nó trên mọi màn hình.</p>
        <table className="pers">
          <thead><tr><th></th>{Object.keys(personalities).map((p) => <th key={p}>{p}</th>)}</tr></thead>
          <tbody>
            {(["feedback", "small", "surface", "page", "distance", "allowBounce"] as const).map((r) => (
              <tr key={r}><td><code>{r}</code></td>{Object.values(personalities).map((p, i) => <td key={i}>{typeof p[r] === "number" && r !== "distance" ? `${(p[r] as number) * 1000}ms` : String(p[r])}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
