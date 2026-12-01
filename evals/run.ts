/**
 * Eval runner: chạy từng kịch bản bằng `claude -p` CÓ skill và KHÔNG có skill, chấm điểm, ghi báo cáo so sánh.
 *
 *   npx tsx evals/run.ts [--only id1,id2] [--mode both|with|without] [--model sonnet] [--drafts] [--concurrency 3]
 *
 * --drafts: dùng cả hiệu ứng draft (khi chưa duyệt xong thư viện). Không có cờ này, skill chỉ chứa approved.
 * Mỗi lần chạy tạo evals/runs/<timestamp>/<scenario>/<with|without>/ (code sinh ra + output.json)
 * và evals/reports/<timestamp>.md.
 * Chi phí: mỗi kịch bản × mỗi mode = 1 phiên Claude Code đầy đủ. Bắt đầu với --only để thử.
 */
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { parse } from "yaml";
import { lintSource } from "../scripts/lint-motion.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (k: string, d?: string) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const only = opt("only")?.split(",");
const mode = opt("mode", "both")!;
const model = opt("model");
const drafts = args.includes("--drafts");
const concurrency = Number(opt("concurrency", "3"));

interface Scenario { id: string; brief_system: string; prompt: string; expect_any?: string[]; expect_all?: string[]; forbid?: string[]; forbid_code?: string[]; require_code?: string[] }
const spec = parse(readFileSync(join(ROOT, "evals/scenarios.yaml"), "utf8")) as { common_prompt_suffix: string; scenarios: Scenario[] };
const scenarios = spec.scenarios.filter((s) => !only || only.includes(s.id));
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const RUN = join(ROOT, "evals/runs", stamp);

// Skill dùng cho eval: build riêng (có/không draft) để không đụng skill/dm-web
const SKILL_BUILD = join(RUN, "_skill");
execFileSync("npx", ["tsx", join(ROOT, "scripts/build-skill.ts"), "--out", SKILL_BUILD, ...(drafts ? ["--include-drafts"] : [])], { stdio: "inherit", cwd: ROOT });

function filesUnder(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => { const p = join(dir, n); if (n === "node_modules" || n === ".claude") return []; return statSync(p).isDirectory() ? filesUnder(p) : /\.(tsx|ts|jsx|js)$/.test(n) ? [p] : []; });
}

function runClaude(cwd: string, prompt: string): Promise<{ result: string; cost?: number; ms?: number; error?: string }> {
  return new Promise((resolve) => {
    const a = ["-p", prompt, "--output-format", "json", "--permission-mode", "acceptEdits",
      "--allowedTools", "Read,Write,Edit,Glob,Grep,Skill,Bash(npx tsx:*),Bash(ls:*),Bash(mkdir:*)"];
    if (model) a.push("--model", model);
    const p = spawn("claude", a, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d));
    p.on("close", () => {
      try { const j = JSON.parse(out); resolve({ result: j.result ?? "", cost: j.total_cost_usd, ms: j.duration_ms, error: j.is_error ? String(j.result ?? "is_error").slice(0, 300) : undefined }); }
      catch { resolve({ result: out, error: err.slice(0, 500) || "không parse được output" }); }
    });
  });
}

interface Grade { checks: { name: string; pass: boolean; detail: string }[]; lintErrors: number; lintWarns: number; briefIds: string[]; cost?: number; ms?: number; error?: string }

function grade(s: Scenario, dir: string, result: string, withSkill: boolean): Grade {
  const checks: Grade["checks"] = [];
  const files = filesUnder(dir);
  const code = files.map((f) => readFileSync(f, "utf8")).join("\n");
  const findings = files.flatMap((f) => lintSource(relative(dir, f), readFileSync(f, "utf8")));
  const lintErrors = findings.filter((f) => f.level === "error").length;
  const lintWarns = findings.filter((f) => f.level === "warn").length;
  checks.push({ name: "có code", pass: files.length > 0, detail: `${files.length} file` });
  if (!files.length) return { checks, lintErrors: 0, lintWarns: 0, briefIds: [] };
  checks.push({ name: "lint 0 error", pass: lintErrors === 0, detail: findings.filter((f) => f.level === "error").map((f) => `${f.file}:${f.line} ${f.rule}`).join("; ") || "ok" });
  for (const re of s.forbid_code ?? []) { const m = code.match(new RegExp(re)); checks.push({ name: `code không có /${re}/`, pass: !m, detail: m ? `thấy "${m[0]}"` : "ok" }); }
  for (const re of s.require_code ?? []) checks.push({ name: `code có /${re}/`, pass: new RegExp(re).test(code), detail: "" });

  let briefIds: string[] = [];
  if (withSkill) {
    const m = result.match(/```motion-brief\s*\n([\s\S]*?)```/);
    let brief: { system?: string; effects?: { id: string }[] } | undefined;
    try { brief = m ? parse(m[1]) : undefined; } catch { /* brief hỏng */ }
    checks.push({ name: "có motion-brief hợp lệ", pass: !!brief, detail: m ? (brief ? "ok" : "YAML lỗi") : "không thấy" });
    briefIds = (brief?.effects ?? []).map((e) => e.id);
    checks.push({ name: `system = ${s.brief_system}`, pass: brief?.system === s.brief_system, detail: String(brief?.system) });
    if (s.expect_any?.length) checks.push({ name: "chọn ≥1 hiệu ứng mong đợi", pass: s.expect_any.some((x) => briefIds.includes(x)), detail: briefIds.join(", ") });
    for (const x of s.expect_all ?? []) checks.push({ name: `chọn ${x}`, pass: briefIds.includes(x), detail: "" });
    const bad = (s.forbid ?? []).filter((x) => briefIds.includes(x));
    checks.push({ name: "không chọn hiệu ứng cấm", pass: bad.length === 0, detail: bad.join(", ") || "ok" });
  }
  return { checks, lintErrors, lintWarns, briefIds };
}

async function pool<T>(items: (() => Promise<T>)[], n: number) {
  const out: T[] = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await items[k](); } }));
  return out;
}

const modes = mode === "both" ? ["with", "without"] : [mode];
const jobs = scenarios.flatMap((s) => modes.map((m) => async () => {
  const dir = join(RUN, s.id, m);
  mkdirSync(join(dir, "src"), { recursive: true });
  writeFileSync(join(dir, "package.json"), JSON.stringify({ name: s.id, private: true, dependencies: { motion: "^14", react: "^19" } }, null, 2));
  if (m === "with") execFileSync("cp", ["-R", SKILL_BUILD, join(dir, ".claude/skills/dm-web")].slice(0), { stdio: "ignore" }) ;
  const prompt = `${s.prompt}\n\n${spec.common_prompt_suffix}`;
  console.log(`▶ ${s.id} [${m}]`);
  const r = await runClaude(dir, prompt);
  writeFileSync(join(dir, "output.md"), r.result);
  const g: Grade = r.error
    ? { checks: [{ name: "phiên claude chạy được", pass: false, detail: r.error }], lintErrors: 0, lintWarns: 0, briefIds: [] }
    : grade(s, dir, r.result, m === "with");
  g.cost = r.cost; g.ms = r.ms; g.error = r.error;
  console.log(`✓ ${s.id} [${m}] ${g.checks.filter((c) => c.pass).length}/${g.checks.length}`);
  return { s, m, g };
}));

// cp -R cần thư mục cha .claude/skills
for (const s of scenarios) if (modes.includes("with")) mkdirSync(join(RUN, s.id, "with/.claude/skills"), { recursive: true });

const results = await pool(jobs, concurrency);

// Báo cáo
const score = (g: Grade) => `${g.checks.filter((c) => c.pass).length}/${g.checks.length}`;
let md = `# Eval dm-web (chuyển động) — ${stamp}\n\nModel: ${model ?? "mặc định"} · Skill: ${drafts ? "approved + draft" : "chỉ approved"} · Thư mục: \`evals/runs/${stamp}\`\n\n`;
md += `| Kịch bản | ${modes.map((m) => `${m === "with" ? "Có skill" : "Không skill"} (đạt · lint E/W · $)`).join(" | ")} |\n|---|${modes.map(() => "---|").join("")}\n`;
for (const s of scenarios) {
  md += `| ${s.id} | ${modes.map((m) => { const r = results.find((x) => x.s.id === s.id && x.m === m)!; return `${score(r.g)} · ${r.g.lintErrors}/${r.g.lintWarns} · ${r.g.cost?.toFixed(2) ?? "?"}`; }).join(" | ")} |\n`;
}
for (const r of results) {
  md += `\n## ${r.s.id} — ${r.m === "with" ? "có skill" : "không skill"} (${score(r.g)})\n`;
  if (r.g.error) md += `> Lỗi chạy: ${r.g.error}\n`;
  if (r.g.briefIds.length) md += `Brief chọn: ${r.g.briefIds.map((x) => `\`${x}\``).join(", ")}\n\n`;
  md += r.g.checks.map((c) => `- ${c.pass ? "✅" : "❌"} ${c.name}${c.detail ? ` — ${c.detail}` : ""}`).join("\n") + "\n";
  md += `- Code + trả lời: \`evals/runs/${stamp}/${r.s.id}/${r.m}/\`\n`;
}
mkdirSync(join(ROOT, "evals/reports"), { recursive: true });
const reportPath = join(ROOT, "evals/reports", `${stamp}.md`);
writeFileSync(reportPath, md);
console.log(`\nBáo cáo: ${relative(ROOT, reportPath)}`);
