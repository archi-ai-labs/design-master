/*
 * Thư viện: MỘT cuốn sách chứa cả quy tắc giao diện lẫn hiệu ứng chuyển động.
 * Bản chất là một thứ (cách làm giao diện cho đúng), chỉ khác loại trang. Khung chung ở đây:
 * thanh tuỳ chọn, cột chương bên phải, mục lục + tìm, lật trang, địa chỉ #id, thanh duyệt.
 * Thân trang theo loại: RulePage (RuleBook.tsx) và EffectPage (Book.tsx).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { CHAPTERS, chapterOf, effects, FIT_GLYPH, FIT_WORD, HAS_MOTION, HAS_RULE_DEMOS, isDecided, pageIdOf, prefersReduced, rules, STATUS_GLYPH as GLYPH, STATUS_LABEL, systemKeys, type Effect, type Fit, type Rule, type Status } from "./data";
import { EffectPage, ReducePreviewOff, sysShort } from "./Book";
import { RulePage, inSkill } from "./RuleBook";
import { ReviewBar } from "./ReviewBar";
import { Chip, DisplayMenu, Dropdown, KindSwitch } from "./FilterMenu";
import { skey, syncHash, usePersisted } from "./persist";

type View = "all" | "rule" | "effect";
type Who = "all" | "user" | "proposed";
type Item =
  | { kind: "rule"; id: string; name_vi: string; status: Rule["status"]; chapter: string; r: Rule }
  | { kind: "effect"; id: string; name_vi: string; status: Effect["status"]; chapter: string; e: Effect };

const KIND = { rule: "Quy tắc", effect: "Hiệu ứng" } as const;
const SEARCH_HINT = HAS_MOTION ? "VD: dropdown, toast, xoá" : "VD: logo, phụ đề, footage";
const RANK: Record<Fit, number> = { recommended: 0, restrained: 1, avoid: 2 };

// Một cuốn sách theo chủ đề: mỗi chương có cả quy tắc (khi nào, vì sao) lẫn hiệu ứng (chuyển động ra sao).
// Trong chương: quy tắc trước, hiệu ứng sau. Danh sách chương ở taxonomy.yaml của sản phẩm (chapters).
const CH = CHAPTERS.map((c) => c.key);
const ALL: Item[] = [
  ...rules.map((r): Item => ({ kind: "rule", id: r.id, name_vi: r.name_vi, status: r.status, chapter: chapterOf(r), r })),
  ...effects.map((e): Item => ({ kind: "effect", id: e.id, name_vi: e.name_vi, status: e.status, chapter: chapterOf(e), e })),
].map((x, i) => ({ x, i })).sort((a, b) => CH.indexOf(a.x.chapter) - CH.indexOf(b.x.chapter) || (a.x.kind === b.x.kind ? 0 : a.x.kind === "rule" ? -1 : 1) || a.i - b.i).map((o) => o.x);
const chapterName = (c: string) => CHAPTERS.find((x) => x.key === c)?.vi ?? c;
const chapterTab = (c: string) => CHAPTERS.find((x) => x.key === c)?.tab ?? c;

// Trang đang xem từ bản cũ (hai tab) chuyển sang khoá chung
const legacyPage = (() => { try { return JSON.parse(sessionStorage.getItem(skey("page")) ?? sessionStorage.getItem(skey("rulePage")) ?? "null") as string | null; } catch { return null; } })();

/**
 * Đầu trang bấm vào một con số trạng thái: mở thư viện đầy đủ (bỏ lọc loại, nguồn, hệ thống) lọc đúng trạng thái đó,
 * để số trên đầu trang bằng số mục thấy được. Thư viện chưa mở thì đọc từ sessionStorage; đang mở thì nghe sự kiện.
 */
export function openStatus(st: Status) {
  const id = ALL.find((x) => x.status === st)?.id;
  const put = (k: string, v: unknown) => sessionStorage.setItem(skey(k), JSON.stringify(v));
  put("libView", "all"); put("ruleWho", "all"); put("system", ""); put("libStatus", st);
  if (id) put("libPage", id);
  window.dispatchEvent(new CustomEvent("dm:status", { detail: { st, id } }));
}

export function Library({ jump }: { jump?: string }) {
  const [view, setView] = usePersisted<View>("libView", "all");
  const [who, setWho] = usePersisted<Who>("ruleWho", "all");
  const [system, setSystem] = usePersisted<string>("system", "");
  const [hideAvoid, setHideAvoid] = usePersisted("hideAvoid", true);
  const [stat, setStat] = usePersisted<"" | Status>("libStatus", "");
  const [autoplay, setAutoplay] = usePersisted("autoplay", !prefersReduced());
  const [forceReduce, setForceReduce] = usePersisted("forceReduce", false);
  const [pageId, setPageId] = usePersisted("libPage", legacyPage ?? ALL[0].id);
  const [index, setIndex] = useState(false);
  const [q, setQ] = useState("");
  const search = useRef<HTMLInputElement>(null);

  // Bộ lọc riêng chỉ áp cho loại của nó (hide-inapplicable-filters): Nguồn cho quy tắc, Hệ thống cho hiệu ứng.
  // Trạng thái tính riêng để số đếm và tiến độ cùng một phạm vi.
  const fits = (x: Item) =>
    (view === "all" || x.kind === view) &&
    (x.kind !== "rule" || who === "all" || x.r.origin === who) &&
    (x.kind !== "effect" || !(system && hideAvoid && x.e.systems[system]?.fit === "avoid"));
  const scope = useMemo(() => {
    const s = ALL.filter(fits);
    // Chọn hệ thống: trong mỗi chương hiệu ứng, hiệu ứng nên dùng lên trước
    return system ? s.map((x, i) => ({ x, i })).sort((a, b) => {
      if (a.x.kind !== "effect" || b.x.kind !== "effect" || a.x.chapter !== b.x.chapter) return a.i - b.i;
      return RANK[a.x.e.systems[system].fit] - RANK[b.x.e.systems[system].fit] || a.i - b.i;
    }).map((o) => o.x) : s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, who, system, hideAvoid]);
  // Trang đang xem luôn ở trong danh sách dù vừa quyết xong, để không nhảy lung tung
  const list = useMemo(() => scope.filter((x) => !stat || x.status === stat || x.id === pageId), [scope, stat, pageId]);
  const cur = list.find((x) => x.id === pageId) ?? list[0];
  const i = cur ? list.indexOf(cur) : 0;

  const goId = (id: string) => { setPageId(id); setIndex(false); window.scrollTo(0, 0); };
  const go = (n: number) => { if (list.length) goId(list[(n + list.length) % list.length].id); };
  const at = cur ? scope.indexOf(cur) : -1;
  const nextOpen = [...scope.slice(at + 1), ...scope.slice(0, Math.max(0, at))].find((x) => x.status === "draft")?.id;

  // Mở bằng link / Back / Hộp góp ý: không dựng lại cả sách (giữ báo hoàn tác, mục lục, gạch chân trượt).
  // Mục bị bộ lọc che thì gỡ đúng bộ lọc đó, để luôn mở đúng trang.
  const jumpId = jump && pageIdOf(jump.split("#")[0]);
  const pending = useRef<string | undefined>(jumpId);
  useEffect(() => {
    const t = jumpId ? ALL.find((x) => x.id === jumpId) : undefined;
    if (!t) return;
    pending.current = t.id;
    if (view !== "all" && t.kind !== view) setView("all");
    if (t.kind === "rule" && who !== "all" && t.r.origin !== who) setWho("all");
    if (t.kind === "effect" && system && hideAvoid && t.e.systems[system]?.fit === "avoid") setHideAvoid(false);
    if (stat && t.status !== stat) setStat("");
    setPageId(t.id); setIndex(false); window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jump]);
  // url-keeps-state: ghi #id của trang đang xem; đang chờ trang được mở bằng link thì chưa ghi
  useEffect(() => {
    if (!cur || index) return;
    if (pending.current) { if (cur.id !== pending.current) return; pending.current = undefined; }
    syncHash(cur.id);
  }, [cur, index]);

  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if ((ev.target as HTMLElement).closest(".stage, .rbar-sheet, .fbar-wrap, [role=radiogroup], input, textarea, select, [contenteditable]")) return;
      if (ev.key === "ArrowRight") go(i + 1);
      if (ev.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  useEffect(() => {
    const f = (ev: Event) => {
      const { st, id } = (ev as CustomEvent<{ st: Status; id?: string }>).detail;
      setView("all"); setWho("all"); setSystem(""); setStat(st);
      if (id) setPageId(id);
      setIndex(false); window.scrollTo(0, 0);
    };
    window.addEventListener("dm:status", f);
    return () => window.removeEventListener("dm:status", f);
  }, [setView, setWho, setSystem, setStat, setPageId]);

  // ⌘K hoặc / : tới ô tìm (mục lục)
  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      const t = ev.target as HTMLElement;
      if ((ev.key === "k" && (ev.metaKey || ev.ctrlKey)) || (ev.key === "/" && !t.closest("input, textarea, [contenteditable]"))) { ev.preventDefault(); search.current?.focus(); setIndex(true); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const count = (k: View) => ALL.filter((x) => (k === "all" || x.kind === k) && (x.kind !== "rule" || who === "all" || x.r.origin === who) && (x.kind !== "effect" || !(system && hideAvoid && x.e.systems[system]?.fit === "avoid"))).length;
  const showWho = view !== "effect";
  const showSys = view !== "rule" && systemKeys.length > 0;
  const statCount = (st: Status) => scope.filter((x) => x.status === st).length;
  const anyFilter = !!stat || (showWho && who !== "all") || (showSys && !!system);
  const clearAll = () => { setStat(""); setWho("all"); setSystem(""); };
  const avoidCount = system ? effects.filter((x) => x.systems[system]?.fit === "avoid").length : 0;

  const controls = (
    <div className="fbar-wrap">
      {/* Phương án A: một thanh. Việc chọn chính (loại trang) là nút gạt đặc; bộ lọc là dropdown có icon (compact-filter-bar);
          bộ lọc không hợp loại đang xem thì ẩn (hide-inapplicable-filters); tuỳ chọn hiển thị ở menu ⚙ riêng (settings-apart-from-filters). */}
      <div className="fbar">
        {/* Sản phẩm chưa có hiệu ứng (vd. video): chỉ một loại trang, không cần nút gạt */}
        {effects.length > 0 && (
          <KindSwitch label="Loại trang" value={view} onChange={setView}
            options={[{ value: "all", text: "Tất cả", count: count("all") }, { value: "rule", text: "Quy tắc", count: count("rule") }, { value: "effect", text: "Hiệu ứng", count: count("effect") }]} />
        )}
        <Dropdown icon="◷" label="Trạng thái" value={stat} empty="" onChange={setStat}
          options={[{ value: "" as const, text: "Mọi trạng thái", count: scope.length }, ...(["draft", "approved", "changes", "rejected"] as Status[]).map((st) => ({ value: st, text: STATUS_LABEL[st], count: statCount(st) }))]} />
        {showWho && (
          <Dropdown icon="✦" label="Nguồn" value={who} empty="all" onChange={setWho}
            options={([["all", "Mọi nguồn"], ["user", "Của bạn"], ["proposed", "Đề xuất"]] as [Who, string][]).map(([k, t]) => ({ value: k, text: t, count: rules.filter((x) => k === "all" || x.origin === k).length }))} />
        )}
        {showSys && (
          <Dropdown icon="▣" label="Hệ thống" value={system} empty="" onChange={setSystem}
            options={["", ...systemKeys].map((k) => ({ value: k, text: k ? sysShort(k) : "Mọi hệ thống", count: k ? effects.filter((x) => x.systems[k]?.fit !== "avoid").length : effects.length }))} />
        )}
        <div className="fbar-end">
          <span className="fbar-count" role="status">{list.length} mục</span>
          <label className="fsearch">
            <span aria-hidden="true">⌕</span>
            <input ref={search} type="search" value={q} placeholder={SEARCH_HINT} aria-label="Tìm trong thư viện (mở mục lục)"
              onFocus={() => setIndex(true)} onChange={(ev) => { setQ(ev.target.value); setIndex(true); }}
              onKeyDown={(ev) => { if (ev.key === "Escape") { setQ(""); setIndex(false); search.current?.blur(); } }} />
            <kbd aria-hidden="true">⌘K</kbd>
          </label>
          {index && <button type="button" className="linkish" onClick={() => { setIndex(false); setQ(""); }}>Đóng mục lục</button>}
          {(HAS_MOTION || HAS_RULE_DEMOS) && <DisplayMenu items={[
            { key: "auto", text: "Tự chạy demo", hint: "Demo tự diễn thao tác khi cuộn tới", on: autoplay, set: setAutoplay, changed: autoplay === prefersReduced() },
            { key: "reduce", text: "Xem như giảm chuyển động", hint: "Ép MotionConfig = always cho mọi demo", on: forceReduce, set: setForceReduce, changed: forceReduce },
          ]} />}
        </div>
      </div>
      {anyFilter && (
        <div className="fchips">
          {stat && <Chip label="Trạng thái" onRemove={() => setStat("")}><span aria-hidden="true">◷</span> Trạng thái: <b>{STATUS_LABEL[stat]}</b></Chip>}
          {showWho && who !== "all" && <Chip label="Nguồn" onRemove={() => setWho("all")}><span aria-hidden="true">✦</span> Nguồn: <b>{who === "user" ? "Của bạn" : "Đề xuất"}</b></Chip>}
          {showSys && system && <Chip label="Hệ thống" onRemove={() => setSystem("")}><span aria-hidden="true">▣</span> Hệ thống: <b>{sysShort(system)}</b></Chip>}
          {showSys && system && (
            <button type="button" className="linkish" onClick={() => setHideAvoid(!hideAvoid)}>
              {hideAvoid ? `Hiện cả ${avoidCount} hiệu ứng nên tránh` : "Ẩn hiệu ứng nên tránh"}
            </button>
          )}
          <button type="button" className="linkish" onClick={clearAll}>Xoá bộ lọc</button>
        </div>
      )}
    </div>
  );

  // Cột chương bên phải: cùng một danh sách chương cho mọi trang
  const rail = (
    <nav className="thumbs" aria-label="Chương" style={{ ["--n" as string]: CH.length }}>
      {CH.map((c, n) => {
        const first = list.find((x) => x.chapter === c);
        return (
          <button key={c} aria-current={c === cur?.chapter && !index} aria-disabled={!first}
            title={first ? chapterName(c) : `${chapterName(c)}: không có mục nào khớp bộ lọc hiện tại`}
            onClick={() => first && goId(first.id)} style={{ ["--i" as string]: n }}>
            {chapterTab(c)}
          </button>
        );
      })}
    </nav>
  );

  if (!cur) {
    return (
      <div className="book">
        {controls}
        <p className="empty">Không còn mục nào khớp bộ lọc. <button className="linkish" onClick={() => { setView("all"); clearAll(); }}>Xoá bộ lọc</button></p>
      </div>
    );
  }

  const inChapter = list.filter((x) => x.chapter === cur.chapter);
  const runhead = `${chapterName(cur.chapter)}, trang ${inChapter.indexOf(cur) + 1} trên ${inChapter.length} · ${KIND[cur.kind]}`;
  const ql = q.trim().toLowerCase();
  const hit = (x: Item) => !ql || `${x.id} ${x.name_vi} ${x.kind === "rule" ? x.r.rule : x.e.name}`.toLowerCase().includes(ql);

  return (
    <div className="book">
      {rail}
      {controls}

      {index ? (
        <section className="index" aria-label="Mục lục">
          <input type="search" placeholder={SEARCH_HINT} value={q} onChange={(ev) => setQ(ev.target.value)} aria-label="Tìm trong thư viện" autoFocus />
          {(() => {
            const found = list.filter(hit);
            if (!found.length) return <p className="empty">Không có mục nào khớp “{q}”.</p>;
            return (
              <div className="index-grid">
                {CH.map((c) => {
                  const rows = found.filter((x) => x.chapter === c);
                  if (!rows.length) return null;
                  return (
                    <div key={c}>
                      <h3>{chapterName(c)}</h3>
                      <ol>
                        {rows.map((x) => (
                          <li key={x.id}>
                            <button onClick={() => goId(x.id)}>
                              <span className={`glyph-st ${x.status}`} role="img" aria-label={STATUS_LABEL[x.status]} title={STATUS_LABEL[x.status]}>{GLYPH[x.status]}</span>
                              {x.kind === "effect" && system && <span className={`g ${x.e.systems[system].fit}`} title={FIT_WORD[x.e.systems[system].fit]}>{FIT_GLYPH[x.e.systems[system].fit]}</span>}
                              {x.name_vi}
                              <span className="st">{x.kind === "effect" ? "hiệu ứng" : x.r.origin === "proposed" ? "quy tắc đề xuất" : "quy tắc"}</span>
                            </button>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </section>
      ) : (
        <ReducePreviewOff.Provider value={() => setForceReduce(false)}>
        <article className="page rule-page" id={cur.id}>
          {cur.kind === "rule"
            ? <RulePage key={cur.id} r={cur.r} autoplay={autoplay} forceReduce={forceReduce} runhead={runhead} />
            : <EffectPage key={cur.id} e={cur.e} system={system} autoplay={autoplay} forceReduce={forceReduce} runhead={runhead} />}

          <footer className="turn">
            <button onClick={() => go(i - 1)}>Trang trước<small>{list[(i - 1 + list.length) % list.length].name_vi}</small></button>
            <span>{i + 1} / {list.length}{view !== "effect" && ` · ${rules.filter(inSkill).length} quy tắc đang vào skill`}</span>
            <button onClick={() => go(i + 1)}>Trang sau<small>{list[(i + 1) % list.length].name_vi}</small></button>
          </footer>

          <ReviewBar item={cur.kind === "rule" ? cur.r : cur.e} name={cur.name_vi} kind={cur.kind === "rule" ? "rules" : "effects"}
            hint={cur.kind === "rule"
              ? (cur.r.origin === "user" ? "Của bạn, đã trong skill. Duyệt = chốt câu chữ. Loại = bỏ khỏi skill." : "Đề xuất. Duyệt = đưa vào skill. Loại = không dùng.")
              : "Duyệt = đưa vào skill. Loại = không dùng."}
            done={scope.filter((x) => isDecided(x.status)).length} total={scope.length}
            onNext={nextOpen ? () => goId(nextOpen) : undefined} onGo={goId} />
        </article>
        </ReducePreviewOff.Provider>
      )}
    </div>
  );
}
