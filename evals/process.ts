/**
 * Eval QUY TRÌNH của skill dm-web (khác run.ts: không chấm chuyển động). Mỗi kịch bản trong evals/process.yaml
 * chạy `claude -p --output-format stream-json --verbose` một lần, CÓ skill, trong thư mục dự án tạm; sau đó
 * parse tool call từ stream, so file trước/sau, và chấm các check (xem đầu process.yaml để biết từng loại check).
 *
 *   npx tsx evals/process.ts [--only id1,id2] [--model sonnet] [--concurrency 3] [--drafts] [--dry]
 *   npx tsx evals/process.selftest.ts        # thử parser + check trên evals/fixtures/ (không tốn tiền)
 *
 * --dry: kiểm process.yaml, in kế hoạch + lệnh claude cho từng kịch bản, KHÔNG gọi claude, không build skill.
 * Biến môi trường DM_REPORTS_FILE trỏ vào file tạm ngoài dự án, nên góp ý ghi thử không chạm thư viện thật hay GitHub.
 * Skill được build vào thư mục tạm bằng scripts/build-skill.ts --out (giống run.ts) rồi chép vào <dự án>/.claude/skills/dm-web.
 * Đầu ra: evals/runs/<timestamp>-process/<id>/ (transcript.jsonl, reports.jsonl) và evals/reports/process-<timestamp>.md.
 * Chi phí: mỗi kịch bản = một phiên Claude Code đầy đủ; bắt đầu bằng --only.
 * Giới hạn: "có gọi skill" suy ra từ Skill tool hoặc việc đọc file trong thư mục skill; lệnh /dm-web ở đầu prompt luôn tính là đã gọi.
 */
import { spawn, execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { parse } from "yaml";
import { parseStream, runChecks, validateSpec, type CheckResult, type ProcessScenario } from "./process-lib.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const opt = (k: string, d?: string) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const only = opt("only")?.split(",");
const model = opt("model");
const drafts = args.includes("--drafts");
const dry = args.includes("--dry");
const concurrency = Number(opt("concurrency", "3"));

const raw = parse(readFileSync(join(ROOT, "evals/process.yaml"), "utf8")) as { common_prompt_suffix?: string; scenarios: ProcessScenario[] };
const errs = validateSpec(raw);
if (errs.length) { console.error("process.yaml lỗi:\n- " + errs.join("\n- ")); process.exit(1); }
const suffix = (raw.common_prompt_suffix ?? "").trim();
const scenarios = raw.scenarios.filter((s) => !only || only.includes(s.id));
const unknown = (only ?? []).filter((id) => !raw.scenarios.some((s) => s.id === id));
if (unknown.length) { console.error(`--only: không có kịch bản ${unknown.join(", ")}`); process.exit(1); }

const ALLOWED = "Read,Write,Edit,Glob,Grep,Skill,Bash(node:*),Bash(cp:*),Bash(ls:*),Bash(mkdir:*),Bash(cat:*)";
const fullPrompt = (s: ProcessScenario) => (suffix ? `${s.prompt}\n\n${suffix}` : s.prompt);
const claudeArgs = (s: ProcessScenario) => {
  const a = ["-p", fullPrompt(s), "--output-format", "stream-json", "--verbose", "--permission-mode", "acceptEdits", "--allowedTools", ALLOWED];
  if (model) a.push("--model", model);
  return a;
};
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);

if (dry) {
  console.log(`process.yaml hợp lệ: ${raw.scenarios.length} kịch bản, chạy ${scenarios.length}${model ? ` · model ${model}` : ""}\n`);
  for (const s of scenarios) {
    console.log(`▶ ${s.id}`);
    console.log(`  setup: ${Object.keys(s.setup).join(", ")}`);
    console.log(`  env:   DM_REPORTS_FILE=<tmp>/reports.jsonl`);
    console.log(`  cmd:   claude ${claudeArgs(s).map((x) => (/[\s"'$]/.test(x) ? JSON.stringify(x) : x)).join(" ")}`);
    for (const c of s.checks) console.log(`  check: ${JSON.stringify(c)}`);
    console.log();
  }
  process.exit(0);
}

const RUN = join(ROOT, "evals/runs", `${stamp}-process`);
const SKILL_BUILD = join(RUN, "_skill");
execFileSync("npx", ["tsx", join(ROOT, "scripts/build-skill.ts"), "--out", SKILL_BUILD, ...(drafts ? ["--include-drafts"] : [])], { stdio: "inherit", cwd: ROOT });

function snapshot(dir: string, base = dir): Record<string, string> {
  const out: Record<string, string> = {};
  for (const n of readdirSync(dir)) {
    if (n === "node_modules" || n === ".claude" || n === ".git") continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) Object.assign(out, snapshot(p, base));
    else out[relative(base, p)] = readFileSync(p, "utf8");
  }
  return out;
}

function runClaude(cwd: string, s: ProcessScenario, env: NodeJS.ProcessEnv): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const p = spawn("claude", claudeArgs(s), { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "", stderr = "";
    p.stdout.on("data", (d) => (stdout += d)); p.stderr.on("data", (d) => (stderr += d));
    p.on("error", (e) => resolve({ stdout, stderr: String(e) }));
    p.on("close", () => resolve({ stdout, stderr }));
  });
}

async function pool<T>(items: (() => Promise<T>)[], n: number) {
  const out: T[] = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await items[k](); } }));
  return out;
}

interface Row { s: ProcessScenario; checks: CheckResult[]; cost?: number; ms?: number; calls: number }

const jobs = scenarios.map((s) => async (): Promise<Row> => {
  const art = join(RUN, s.id); mkdirSync(art, { recursive: true });
  const base = mkdtempSync(join(tmpdir(), `dm-process-${s.id}-`));
  const proj = join(base, "project"); const reportsFile = join(base, "reports.jsonl");
  for (const [p, body] of Object.entries(s.setup)) { mkdirSync(dirname(join(proj, p)), { recursive: true }); writeFileSync(join(proj, p), body); }
  mkdirSync(join(proj, ".claude/skills"), { recursive: true });
  cpSync(SKILL_BUILD, join(proj, ".claude/skills/dm-web"), { recursive: true });
  const before = snapshot(proj);
  console.log(`▶ ${s.id}`);
  const r = await runClaude(proj, s, { ...process.env, DM_REPORTS_FILE: reportsFile });
  writeFileSync(join(art, "transcript.jsonl"), r.stdout);
  const t = parseStream(r.stdout);
  const reports = existsSync(reportsFile) ? readFileSync(reportsFile, "utf8") : null;
  if (reports) writeFileSync(join(art, "reports.jsonl"), reports);
  cpSync(proj, join(art, "project"), { recursive: true, filter: (p) => !p.includes(`${join(proj, ".claude")}`) });
  let checks: CheckResult[];
  if (!t.parsedLines || t.isError) checks = [{ name: "phiên claude chạy được", pass: false, detail: (t.isError ? t.result : r.stderr || "stream rỗng").slice(0, 300) }];
  else checks = runChecks(s.checks, { prompt: s.prompt, calls: t.calls, before, after: snapshot(proj), reports });
  console.log(`✓ ${s.id} ${checks.filter((c) => c.pass).length}/${checks.length}`);
  return { s, checks, cost: t.cost, ms: t.ms, calls: t.calls.length };
});

const rows = await pool(jobs, concurrency);

const score = (r: Row) => `${r.checks.filter((c) => c.pass).length}/${r.checks.length}`;
const pad = (x: string, n: number) => x + " ".repeat(Math.max(0, n - x.length));
console.log("\n" + pad("kịch bản", 26) + pad("đạt", 8) + pad("tool call", 11) + "chi phí");
for (const r of rows) console.log(pad(r.s.id, 26) + pad(score(r), 8) + pad(String(r.calls), 11) + (r.cost?.toFixed(2) ?? "?"));

let md = `# Eval quy trình dm-web — ${stamp}\n\nModel: ${model ?? "mặc định"} · Skill: ${drafts ? "approved + draft" : "chỉ approved"} · Thư mục: \`evals/runs/${stamp}-process\`\n\n| Kịch bản | Đạt | Tool call | $ |\n|---|---|---|---|\n`;
for (const r of rows) md += `| ${r.s.id} | ${score(r)} | ${r.calls} | ${r.cost?.toFixed(2) ?? "?"} |\n`;
for (const r of rows) {
  md += `\n## ${r.s.id} (${score(r)})\n\nPrompt: ${r.s.prompt}\n\n` + r.checks.map((c) => `- ${c.pass ? "✅" : "❌"} ${c.name}${c.detail ? ` — ${c.detail}` : ""}`).join("\n") + `\n- Transcript: \`evals/runs/${stamp}-process/${r.s.id}/transcript.jsonl\`\n`;
}
mkdirSync(join(ROOT, "evals/reports"), { recursive: true });
const reportPath = join(ROOT, "evals/reports", `process-${stamp}.md`);
writeFileSync(reportPath, md);
console.log(`\nBáo cáo: ${relative(ROOT, reportPath)}`);
process.exit(rows.every((r) => r.checks.every((c) => c.pass)) ? 0 : 1);
