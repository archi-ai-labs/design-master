/*
 * Độ dài skill dm-web, đo lúc sinh skill (scripts/build-skill.ts › writeSizes → gallery/skill-sizes.json).
 * - SkillPage: tab Skill của sản phẩm. Các lớp theo lúc được nạp: SKILL.md luôn nạp; RULES.md đọc mỗi lần làm UI;
 *   MOTION.md khi có chuyển động; file chi tiết chỉ mở khi cần. Kèm file dài nhất, đã cài chưa, nội dung SKILL.md.
 * - SkillOfItem: cột bên của từng trang, mục này chiếm bao nhiêu trong skill.
 * Token chỉ là ước lượng (khoảng 3 ký tự một token cho chữ Việt có dấu lẫn code), không phải số đếm thật.
 */
import { useId, useState } from "react";
import skillMd from "../skill/dm-web/SKILL.md?raw";
import sizes from "./skill-sizes.json";
import { SkillFlow } from "./SkillFlow";
import { effects, findRule, rules } from "./data";

const CHARS_PER_TOKEN = 3;
/** Hướng dẫn viết skill của Anthropic: thân SKILL.md nên dưới khoảng 500 dòng, phần dài để ở references/ */
const SKILL_MD_LINES = 500;

const nf = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
export const kb = (b: number) => (b >= 1e6 ? `${nf.format(b / 1e6)} MB` : `${nf.format(b / 1000)} KB`);
const tok = (chars: number) => `${nf.format(Math.round(chars / CHARS_PER_TOKEN / 100) / 10)} nghìn`;

type ItemSize = { index: number; detail: number; detailChars: number };
const items = sizes.items as Record<string, ItemSize>;
const names: Record<string, { name: string; kind: "rule" | "effect" }> = Object.fromEntries([
  ...rules.map((r) => [r.id, { name: r.name_vi, kind: "rule" as const }]),
  ...rules.flatMap((r) => r.parts ?? []).map((id) => [id, { name: findRule(id)?.name_vi ?? id, kind: "rule" as const }]),
  ...effects.map((e) => [e.id, { name: e.name_vi, kind: "effect" as const }]),
]);
const ranked = Object.entries(items).sort((a, b) => b[1].detail - a[1].detail);
const detailCount = sizes.rules.count + sizes.effects.count;
const detailBytes = sizes.rules.bytes + sizes.effects.bytes;

export function installState(skill: string): { ok: boolean; text: string } {
  const inst = (sizes as { installed?: string[] }).installed ?? [];
  return inst.includes(skill) ? { ok: true, text: "Đã cài" } : { ok: false, text: "Chưa cài" };
}
/* Mọi skill trong repo: SKILL.md (luôn nạp) + references/RULES.md (đọc mỗi lần làm việc), đọc thẳng file đã sinh */
const skillMds = import.meta.glob("../skill/*/SKILL.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const ruleIdx = import.meta.glob("../skill/*/references/RULES.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
/** Token ước lượng mỗi lần dùng một skill; undefined khi skill chưa sinh. */
export function tokensOf(skill: string) {
  const a = skillMds[`../skill/${skill}/SKILL.md`], b = ruleIdx[`../skill/${skill}/references/RULES.md`];
  return a === undefined || b === undefined ? undefined : tok(a.length + b.length);
}

/** Tab Skill của một sản phẩm: skill nặng bao nhiêu theo từng lớp nạp, đã cài chưa, file nào dài nhất, nội dung SKILL.md */
export function SkillPage() {
  const [all, setAll] = useState(false);
  const inst = installState(sizes.skill);
  const shown = all ? ranked : ranked.slice(0, 12);
  const max = ranked[0]?.[1].detail ?? 1;
  const rows: [string, string, string, string, number, number | null][] = [
    ["Luôn nạp", "SKILL.md", "Claude nạp vào mọi cuộc trò chuyện có dùng skill", "", sizes.always.bytes, sizes.always.lines],
    ["Mỗi lần làm UI", "references/RULES.md", "Skill dặn đọc hết mỗi lần dựng, sửa, review UI", "", sizes.perTask.bytes, sizes.perTask.lines],
    ["Khi có chuyển động", "references/MOTION.md", "Chỉ đọc khi việc có animation, transition, chuyển trang", "", sizes.motion.bytes, sizes.motion.lines],
    ["Mở khi cần", `${detailCount} file chi tiết`, "Chỉ mở file của quy tắc, hiệu ứng đang chạm tới", `TB ${kb(detailBytes / detailCount)}/file`, detailBytes, null],
    ["Mở khi cần", `${sizes.foundations.count} file nền tảng chuyển động`, "Chọn hiệu ứng theo hệ thống, accessibility", "", sizes.foundations.bytes, null],
  ];
  return (
    <div className="skillpage">
      <header className="sk-head">
        <h1>Skill <code>{sizes.skill}</code></h1>
        <p className={`sk-inst ${inst.ok ? "ok" : "no"}`}><span aria-hidden="true">{inst.ok ? "✓" : "○"}</span> {inst.text}</p>
      </header>
      <SkillFlow />
      <h2>Nặng bao nhiêu</h2>
      <section className="sk-big" aria-label="Tóm tắt">
        <div><span>Mỗi lần làm UI đọc</span><b>≈ {tok(sizes.always.chars + sizes.perTask.chars)} token</b>
          <small title={`Ước từ số ký tự, khoảng ${CHARS_PER_TOKEN} ký tự một token; không phải số đếm thật`}>ước lượng từ số ký tự</small></div>
        <div><span>SKILL.md</span><b>{sizes.always.lines} / {SKILL_MD_LINES} dòng</b>
          <p className="sk-meter" role="img" aria-label={`${sizes.always.lines} trên ${SKILL_MD_LINES} dòng`}><span style={{ width: `${Math.min(100, (sizes.always.lines / SKILL_MD_LINES) * 100)}%` }} /></p>
          <small>Hướng dẫn viết skill: thân SKILL.md dưới khoảng {SKILL_MD_LINES} dòng, phần dài để trong references/</small></div>
        <div><span>Trong skill</span><b>{sizes.rules.count} quy tắc · {sizes.effects.count} hiệu ứng</b><small>chỉ mục đã duyệt mới vào skill</small></div>
      </section>

      <h2>Nạp lúc nào, nặng bao nhiêu</h2>
      <table className="sk-table">
        <thead><tr><th scope="col">Khi nào</th><th scope="col">File</th><th scope="col">Vì sao</th><th scope="col" className="sk-num">Dòng</th><th scope="col" className="sk-num">Dung lượng</th></tr></thead>
        <tbody>
          {rows.map(([when, file, why, extra, bytes, lines]) => (
            <tr key={file}><td>{when}</td><td><b>{file}</b>{extra && <small> {extra}</small>}</td><td className="muted">{why}</td><td className="sk-num">{lines ?? "—"}</td><td className="sk-num">{kb(bytes)}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>File chi tiết dài nhất</h2>
      <ol className="sk-top">
        {shown.map(([k, v]) => (
          <li key={k}>
            <a href={`#${k}`}>{names[k]?.name ?? k}</a>
            <span className="sk-bar" aria-hidden="true"><span style={{ width: `${(v.detail / max) * 100}%` }} /></span>
            <small>{kb(v.detail)}</small>
          </li>
        ))}
      </ol>
      <button type="button" className="linkish sk-all" onClick={() => setAll(!all)}>{all ? "Thu gọn" : `Xem cả ${ranked.length} file`}</button>

      <details className="sk-src">
        <summary>Xem nội dung SKILL.md</summary>
        <pre>{skillMd}</pre>
      </details>
    </div>
  );
}

export function SkillOfItem({ id }: { id: string }) {
  const s = items[id];
  const hid = useId();
  const kind = names[id]?.kind;
  return (
    <section aria-labelledby={hid}>
      <h2 id={hid}>Trong skill</h2>
      {s ? (
        <ul className="rel sk-item">
          <li>{kind === "effect" ? "Một dòng trong MOTION.md" : "Một dòng trong RULES.md, đọc mỗi lần làm UI"}: <b>{s.index}</b> ký tự</li>
          <li>File chi tiết: <b>{kb(s.detail)}</b>, dài thứ {ranked.findIndex(([k]) => k === id) + 1}/{ranked.length}</li>
        </ul>
      ) : (
        <p className="sk-note">Không vào skill (đã loại hoặc chưa duyệt).</p>
      )}
    </section>
  );
}
