/**
 * Sinh skill từ catalog/ — MỘT code path cho mọi skill:
 *   skill/dm-web   skill gộp: quy tắc UI + chuyển động. references/RULES.md, MOTION.md, rules/, effects/, foundations/,
 *                     tokens.ts, demo-kit.tsx; scripts/lint-motion.ts, scripts/report.mjs
 *
 *   npx tsx scripts/build-skill.ts                  → cả ba skill
 *   npx tsx scripts/build-skill.ts --include-drafts → thêm hiệu ứng draft và quy tắc đề xuất draft (xem trước / eval), đánh dấu rõ
 *   npx tsx scripts/build-skill.ts --skill <tên>    → chỉ một skill
 *   npx tsx scripts/build-skill.ts --out <dir>      → ghi một skill ra thư mục khác, kèm SKILL.md (eval dùng; mặc định dm-web)
 *
 * SKILL.md viết tay ở skill/<tên>/SKILL.md: script không sửa, chỉ copy sang --out. Chỉ xoá <skill>/references trước khi sinh.
 * Vào skill: quy tắc theo ruleInSkill, hiệu ứng theo effectInSkill (scripts/lib.ts).
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import {
  ROOT, demoPath, effectInSkill, label, loadEffects, loadFeedback, loadRules, loadTaxonomy, pendingText, ruleDemoPath, ruleInSkill,
  type Effect, type Rule,
} from "./lib.ts";
import { CHECKS } from "./lint-ui.ts";

interface Spec { name: string; rules?: string; motion?: string }
/** Mỗi skill = tên + tên file chỉ mục cho phần quy tắc / phần chuyển động (bỏ trống = không có phần đó). */
const SPECS: Spec[] = [
  { name: "dm-web", rules: "RULES.md", motion: "MOTION.md" },
];

const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined; };
const includeDrafts = args.includes("--include-drafts");
const out = opt("out");
const only = opt("skill") ?? (out ? "dm-web" : undefined);
const specs = SPECS.filter((s) => !only || s.name === only);
if (!specs.length) { console.error(`Không có skill "${only}". Có: ${SPECS.map((s) => s.name).join(", ")}`); process.exit(1); }

const GEN = "<!-- GENERATED bởi scripts/build-skill.ts từ catalog/ — KHÔNG sửa tay. Sửa catalog rồi chạy `npm run skill`. -->\n\n";
const tax = loadTaxonomy();
const lbl = (g: string, k: string) => label(tax, g, k);
const fb = loadFeedback();
const effects = loadEffects().filter((e) => effectInSkill(e) || (includeDrafts && e.status === "draft"));
const rules = loadRules().filter((r) => ruleInSkill(r) || (includeDrafts && r.status === "draft"));
const FIT = { recommended: "●", restrained: "◐", avoid: "○" } as const;
const systems = Object.keys(tax.systems);

/** Mục đang "Cần sửa": góp ý mới nhất của người dùng THẮNG nội dung cũ, nên trích thẳng góp ý vào skill. Dùng chung cho quy tắc và hiệu ứng. */
const pendingFlag = (id: string, subject: string, wins: string) => `**⚠ Người dùng đang yêu cầu sửa ${subject}; góp ý thắng ${wins}:** "${pendingText(fb, id)}"`;
/** Demo trong catalog import kit theo vị trí của catalog; trong skill, file chi tiết nằm ở references/<rules|effects>/ nên kit là ../demo-kit, tokens là ../tokens. */
const demoCode = (path: string) => readFileSync(path, "utf8").trim().replace(/from (["'])(?:\.\/_kit|\.\.\/demos\/_kit)\1/g, 'from "../demo-kit"');

// ---------- Phần quy tắc ----------
function rulesIndex() {
  const mark = (r: Rule) => (r.scope === "fixed" ? "**[cố định]**" : r.strength === "must" ? "**[bắt buộc]**" : "[nên]");
  const flag = (r: Rule) =>
    r.status === "approved" ? "" :
    r.status === "changes" ? " " + pendingFlag(r.id, "quy tắc này", "câu trên") :
    r.origin === "user" ? " _(câu chữ chưa duyệt)_" : " _(⚠ đề xuất chưa duyệt)_";
  let idx = GEN + `# Quy tắc UI (${rules.length})

Đọc HẾT file này mỗi lần làm UI. Mỗi dòng là một quy tắc rút gọn; câu đầy đủ, ngoại lệ, demo Sai/Đúng và code ở \`references/rules/<id>.md\`. Dòng _[máy kiểm]_: lint-ui bắt được, hook báo ngay khi sửa file.
DESIGN.md của dự án ghi ngoại lệ thì ngoại lệ đó thắng, **trừ quy tắc [cố định]** (trợ năng: tương phản, bàn phím, focus, vùng bấm…): bắt buộc ở mọi dự án, DESIGN.md hay lời người dùng muốn bỏ thì nói rõ ảnh hưởng và đề xuất cách khác đạt cùng ý.

`;
  for (const g of Object.keys(tax.rule_groups ?? {})) {
    const rs = rules.filter((r) => r.group === g);
    if (rs.length) idx += `## ${lbl("rule_groups", g)}\n` + rs.map((r) => `- ${mark(r)} ${r.short ?? r.rule}${r.id in CHECKS ? " _[máy kiểm]_" : ""} → \`${r.id}\`${flag(r)}`).join("\n") + "\n\n";
  }
  return idx;
}

function ruleDetail(r: Rule) {
  const demo = r.demo !== false && existsSync(ruleDemoPath(r.id)) ? demoCode(ruleDemoPath(r.id)) : "";
  return GEN + `# ${r.id} — ${r.name_vi}
${lbl("rule_groups", r.group)} · ${lbl("rule_kinds", r.kind)} · ${r.scope === "fixed" ? "cố định (DESIGN.md không ghi đè được)" : r.strength === "must" ? "bắt buộc" : "nên"}${r.status !== "approved" ? ` · ${r.origin === "user" ? "người dùng đặt ra, câu chữ chưa duyệt" : "⚠ đề xuất chưa duyệt"}` : ""}

> ${r.rule}
${r.status === "changes" ? `\n${pendingFlag(r.id, "quy tắc này", "nội dung dưới đây")}\n` : ""}${r.quote ? `\nNgười dùng: “${r.quote}”\n` : ""}${r.review_note ? `\n- **Ghi chú duyệt:** ${r.review_note}\n` : ""}${r.related?.length ? `\n- **Liên quan:** ${r.related.map((x) => `\`${x}\``).join(", ")}\n` : ""}
${r.body.trim()}
${demo ? `\n## Code (\`Right\` là bản dùng; \`Wrong\` để nhận ra lỗi)\n\`\`\`tsx\n${demo}\n\`\`\`\n` : ""}${r.sources?.length ? `\nNguồn: ${r.sources.map((x) => `[${x.title}](${x.url})`).join(" · ")}\n` : ""}`;
}

// ---------- Phần chuyển động ----------
function motionIndex() {
  const pending = effects.filter((e) => e.status === "changes");
  const head = `| id | tên | nhóm | ${systems.join(" | ")} | mục đích | thành phần | nền tảng | cường độ | a11y |${includeDrafts ? " status |" : ""}\n|${"---|".repeat(9 + systems.length + (includeDrafts ? 1 : 0))}\n`;
  const rows = effects.map((e) =>
    `| \`${e.id}\` | ${e.name_vi}${e.status === "changes" ? " ⚠" : ""} | ${e.category} | ${systems.map((s) => FIT[e.systems[s].fit]).join(" | ")} | ${e.purpose.join(", ")} | ${e.components.join(", ")} | ${e.platforms.join(", ")} | ${e.intensity} | ${e.a11y_risk} |${includeDrafts ? ` ${e.status} |` : ""}`
  ).join("\n");
  return GEN + `# Chỉ mục hiệu ứng (${effects.length})

${includeDrafts ? "> ⚠ BẢN XEM TRƯỚC có cả hiệu ứng **draft** chưa được duyệt.\n\n" : ""}Cột hệ thống: ● nên dùng · ◐ tiết chế · ○ tránh. Hệ thống: ${systems.map((s) => `\`${s}\` = ${lbl("systems", s)}`).join("; ")}.

Chi tiết + code: \`references/effects/<id>.md\`.

${effects.length ? head + rows : "_Chưa có hiệu ứng nào được duyệt. Mở gallery (`npm run dev`) để duyệt._"}
${pending.length ? `\n## ⚠ Đang chờ sửa theo góp ý\n${pending.map((e) => `- \`${e.id}\` ${pendingFlag(e.id, "hiệu ứng này", "file chi tiết")}`).join("\n")}\n` : ""}`;
}

function effectDetail(e: Effect) {
  return GEN + `# ${e.id} — ${e.name_vi} (${e.name})
${lbl("categories", e.category)} · ${e.intensity} · cost ${e.cost} · a11y ${e.a11y_risk}${e.status !== "approved" ? ` · ⚠ ${e.status}` : ""}
${e.status === "changes" ? `\n${pendingFlag(e.id, "hiệu ứng này", "nội dung dưới đây")}\n` : ""}
| Hệ thống | Fit | Lý do |
|---|---|---|
${systems.map((s) => `| ${s} | ${FIT[e.systems[s].fit]} ${e.systems[s].fit} | ${e.systems[s].note} |`).join("\n")}

- **Thông số:** ${e.params.duration}; easing ${e.params.easing}${e.params.other ? `; ${e.params.other}` : ""}
- **Reduced motion:** ${e.reduced_motion}
${e.review_note ? `- **Ghi chú duyệt:** ${e.review_note}\n` : ""}${e.related?.length ? `- **Liên quan:** ${e.related.map((r) => `\`${r}\``).join(", ")}\n` : ""}
${e.body.trim()}

## Code (React + Motion — \`Animated\` là bản dùng; \`Plain\` để so sánh)
\`\`\`tsx
${demoCode(demoPath(e.id))}
\`\`\`

Nguồn: ${e.sources.map((s) => `[${s.title}](${s.url})`).join(" · ")}
`;
}

// ---------- Ghép skill ----------
function build(spec: Spec, dir: string) {
  const REF = join(dir, "references");
  rmSync(REF, { recursive: true, force: true });
  mkdirSync(REF, { recursive: true });
  const parts: string[] = [];
  if (spec.rules) {
    mkdirSync(join(REF, "rules"));
    writeFileSync(join(REF, spec.rules), rulesIndex());
    for (const r of rules) writeFileSync(join(REF, "rules", `${r.id}.md`), ruleDetail(r));
    // Mẫu dùng khi làm việc (vd. trang khảo sát của chế độ khảo sát, quy tắc consult-before-changing)
    const tpl = join(ROOT, "catalog/web/templates");
    if (existsSync(tpl)) cpSync(tpl, join(REF, "templates"), { recursive: true });
    const n = (f: (r: Rule) => boolean) => rules.filter(f).length;
    parts.push(`${rules.length} quy tắc (${n((r) => r.status === "approved")} approved, ${n((r) => r.status === "draft" && r.origin === "user")} của người dùng chưa duyệt câu chữ, ${n((r) => r.status === "changes")} chờ sửa${includeDrafts ? `, ${n((r) => r.status === "draft" && r.origin === "proposed")} đề xuất draft` : ""})`);
  }
  if (spec.motion) {
    mkdirSync(join(REF, "effects"));
    writeFileSync(join(REF, spec.motion), motionIndex());
    for (const e of effects) writeFileSync(join(REF, "effects", `${e.id}.md`), effectDetail(e));
    cpSync(join(ROOT, "catalog/web/foundations"), join(REF, "foundations"), { recursive: true });
    mkdirSync(join(dir, "scripts"), { recursive: true });
    cpSync(join(ROOT, "scripts/lint-motion.ts"), join(dir, "scripts/lint-motion.ts"));
    const n = (s: string) => effects.filter((e) => e.status === s).length;
    parts.push(`${effects.length} hiệu ứng (${n("approved")} approved, ${n("changes")} chờ sửa${includeDrafts ? `, ${n("draft")} draft` : ""})`);
  }
  // Ghi góp ý từ các dự án về thư viện (quy tắc report-feedback-to-library); Node thuần, chạy được ở mọi dự án
  mkdirSync(join(dir, "scripts"), { recursive: true });
  cpSync(join(ROOT, "scripts/report.mjs"), join(dir, "scripts/report.mjs"));
  cpSync(join(ROOT, "catalog/feedback-channel.json"), join(dir, "scripts/report.config.json"));
  // Hook UserPromptSubmit khai trong SKILL.md: nhắc khi câu người dùng giống lời sửa giao diện
  cpSync(join(ROOT, "scripts/nudge.mjs"), join(dir, "scripts/nudge.mjs"));
  // Cổng lint: PostToolUse lint file vừa sửa, Stop chặn khi còn lỗi (hook khai trong SKILL.md)
  cpSync(join(ROOT, "scripts/gate.mjs"), join(dir, "scripts/gate.mjs"));
  // lint-ui: kiểm bằng máy các quy tắc UI dò được trong code (SKILL.md bước 3)
  if (existsSync(join(ROOT, "scripts/lint-ui.ts"))) cpSync(join(ROOT, "scripts/lint-ui.ts"), join(dir, "scripts/lint-ui.ts"));
  // Dùng chung, copy MỘT lần: demo trong rules/ và effects/ import ../tokens và ../demo-kit
  cpSync(join(ROOT, "catalog/web/tokens.ts"), join(REF, "tokens.ts"));
  cpSync(join(ROOT, "catalog/web/demos/_kit.tsx"), join(REF, "demo-kit.tsx"));
  const skillMd = join(ROOT, "skill", spec.name, "SKILL.md");
  if (join(dir, "SKILL.md") !== skillMd) {
    if (existsSync(skillMd)) cpSync(skillMd, join(dir, "SKILL.md"));
    else console.warn(`⚠ thiếu ${relative(ROOT, skillMd)}`);
  }
  const where = relative(ROOT, dir);
  console.log(`✓ ${spec.name} → ${where.startsWith("..") ? dir : where}: ${parts.join(" · ")}`);
}

for (const s of specs) build(s, out ?? join(ROOT, "skill", s.name));
if (!out && !includeDrafts && specs.some((s) => s.name === "dm-web")) writeSizes(join(ROOT, "skill", "dm-web"));

/**
 * Đo độ dài skill gộp cho gallery (gallery/skill-sizes.json, sinh tự động): mỗi lớp nạp lúc nào và nặng bao nhiêu,
 * và mỗi mục chiếm bao nhiêu (một dòng trong chỉ mục + file chi tiết). Token chỉ ước trong gallery, ở đây đo ký tự và byte.
 */
function installedSkills() {
  const home = process.env.HOME;
  if (!home) return [];
  const d = join(home, ".claude/skills");
  if (!existsSync(d)) return [];
  return readdirSync(d).filter((n) => {
    try { return realpathSync(join(d, n)).startsWith(realpathSync(join(ROOT, "skill"))); } catch { return false; }
  }).map((n) => basename(realpathSync(join(d, n)))).sort();
}

function writeSizes(dir: string) {
  const m = (path: string) => { const t = readFileSync(path, "utf8"); return { bytes: Buffer.byteLength(t), chars: t.length, lines: t.split("\n").length - (t.endsWith("\n") ? 1 : 0) }; };
  const folder = (rel: string) => {
    const d = join(dir, rel);
    const files = existsSync(d) ? readdirSync(d).filter((f) => statSync(join(d, f)).isFile()) : [];
    return files.reduce((a, f) => { const x = m(join(d, f)); return { count: a.count + 1, bytes: a.bytes + x.bytes, chars: a.chars + x.chars }; }, { count: 0, bytes: 0, chars: 0 });
  };
  const layer = (rel: string) => ({ file: rel, ...m(join(dir, rel)) });
  const idx = { RULES: readFileSync(join(dir, "references/RULES.md"), "utf8").split("\n"), MOTION: readFileSync(join(dir, "references/MOTION.md"), "utf8").split("\n") };
  const items: Record<string, { index: number; detail: number; detailChars: number }> = {};
  const add = (id: string, lines: string[], file: string) => {
    const line = lines.find((l) => l.includes(`\`${id}\``)) ?? "";
    const d = m(join(dir, file));
    items[id] = { index: line.length, detail: d.bytes, detailChars: d.chars };
  };
  for (const r of rules) add(r.id, idx.RULES, `references/rules/${r.id}.md`);
  for (const e of effects) add(e.id, idx.MOTION, `references/effects/${e.id}.md`);
  const sizes = {
    skill: "dm-web",
    always: layer("SKILL.md"),
    perTask: layer("references/RULES.md"),
    motion: layer("references/MOTION.md"),
    rules: folder("references/rules"),
    effects: folder("references/effects"),
    foundations: folder("references/foundations"),
    items,
    // Skill nào của repo này đang được cài (symlink trong ~/.claude/skills trỏ về skill/<tên>); chỉ ghi tên
    installed: installedSkills(),
  };
  writeFileSync(join(ROOT, "gallery/skill-sizes.json"), JSON.stringify(sizes, null, 1) + "\n");
}
